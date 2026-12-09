import { AsyncLocalStorage } from 'node:async_hooks';

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { Actor, log } from 'apify';
import cors from 'cors';
import express, { type Request, type Response } from 'express';
import { z } from 'zod';

const SERVER_VERSION = '1.0.1';

/** Apify sets this on each standby request. Multi-tenant charging requires it. */
const requestIds = new AsyncLocalStorage<string | undefined>();

await Actor.init();

function singleHeader(value: string | string[] | undefined): string | undefined {
    const raw = Array.isArray(value) ? value[0] : value;
    const trimmed = raw?.trim();
    return trimmed || undefined;
}

async function charge(eventName: string, count: number): Promise<void> {
    const requestId = requestIds.getStore();
    await Actor.charge({ eventName, count, ...(requestId ? { requestId } : {}) });
}

// ---------- ATS helpers ----------

type Ats = 'greenhouse' | 'lever' | 'ashby';

interface Job {
    company: string;
    ats: Ats;
    title: string;
    location: string | null;
    remote: boolean;
    department: string | null;
    employmentType: string | null;
    salary: string | null;
    postedAt: string | null;
    applyUrl: string;
    jobId: string;
}

const UA = 'Mozilla/5.0 (compatible; ats-jobs-mcp/1.0; +https://apify.com/capable_coach)';

async function getJson(url: string): Promise<unknown | null> {
    const res = await fetch(url, {
        headers: { 'user-agent': UA, accept: 'application/json' },
        signal: AbortSignal.timeout(20_000),
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res.json();
}

/** Turns "stripe", "https://boards.greenhouse.io/stripe", "jobs.lever.co/plaid"... into { slug, ats? } */
export function parseCompany(input: string): { slug: string; ats?: Ats } {
    const raw = input.trim();
    const m = raw.match(/^(?:https?:\/\/)?([^/]+)\/([^/?#]+)/i);
    if (m) {
        const host = m[1].toLowerCase();
        const slug = m[2];
        if (host.includes('greenhouse.io')) return { slug, ats: 'greenhouse' };
        if (host.includes('lever.co')) return { slug, ats: 'lever' };
        if (host.includes('ashbyhq.com')) return { slug, ats: 'ashby' };
    }
    return { slug: raw.toLowerCase().replace(/[^a-z0-9-]/g, '') };
}

const isRemote = (s: string | null | undefined) => !!s && /remote|anywhere|distributed/i.test(s);

async function fromGreenhouse(slug: string): Promise<Job[] | null> {
    const data = (await getJson(`https://boards-api.greenhouse.io/v1/boards/${slug}/jobs`)) as
        | { jobs: { id: number; title: string; absolute_url: string; updated_at?: string; location?: { name?: string }; departments?: { name: string }[] }[] }
        | null;
    if (!data?.jobs) return null;
    return data.jobs.map((j) => ({
        company: slug,
        ats: 'greenhouse',
        title: j.title,
        location: j.location?.name ?? null,
        remote: isRemote(j.location?.name),
        department: j.departments?.[0]?.name ?? null,
        employmentType: null,
        salary: null,
        postedAt: j.updated_at ?? null,
        applyUrl: j.absolute_url,
        jobId: String(j.id),
    }));
}

async function fromLever(slug: string): Promise<Job[] | null> {
    const data = (await getJson(`https://api.lever.co/v0/postings/${slug}?mode=json`)) as
        | { id: string; text: string; hostedUrl: string; createdAt?: number; workplaceType?: string; categories?: { location?: string; team?: string; commitment?: string }; salaryRange?: { min?: number; max?: number; currency?: string; interval?: string } }[]
        | null;
    if (!Array.isArray(data)) return null;
    return data.map((j) => ({
        company: slug,
        ats: 'lever',
        title: j.text,
        location: j.categories?.location ?? null,
        remote: j.workplaceType === 'remote' || isRemote(j.categories?.location),
        department: j.categories?.team ?? null,
        employmentType: j.categories?.commitment ?? null,
        salary: j.salaryRange?.min ? `${j.salaryRange.min}-${j.salaryRange.max ?? ''} ${j.salaryRange.currency ?? ''} ${j.salaryRange.interval ?? ''}`.trim() : null,
        postedAt: j.createdAt ? new Date(j.createdAt).toISOString() : null,
        applyUrl: j.hostedUrl,
        jobId: j.id,
    }));
}

async function fromAshby(slug: string): Promise<Job[] | null> {
    const data = (await getJson(`https://api.ashbyhq.com/posting-api/job-board/${slug}?includeCompensation=true`)) as
        | { jobs: { id: string; title: string; jobUrl: string; location?: string; isRemote?: boolean; department?: string; employmentType?: string; publishedAt?: string; compensation?: { compensationTierSummary?: string } }[] }
        | null;
    if (!data?.jobs) return null;
    return data.jobs.map((j) => ({
        company: slug,
        ats: 'ashby',
        title: j.title,
        location: j.location ?? null,
        remote: !!j.isRemote || isRemote(j.location),
        department: j.department ?? null,
        employmentType: j.employmentType ?? null,
        salary: j.compensation?.compensationTierSummary ?? null,
        postedAt: j.publishedAt ?? null,
        applyUrl: j.jobUrl,
        jobId: j.id,
    }));
}

const FETCHERS: Record<Ats, (slug: string) => Promise<Job[] | null>> = {
    greenhouse: fromGreenhouse,
    lever: fromLever,
    ashby: fromAshby,
};

async function fetchCompany(input: string): Promise<{ company: string; ats: Ats | null; jobs: Job[]; error?: string }> {
    const { slug, ats } = parseCompany(input);
    const order: Ats[] = ats ? [ats] : ['greenhouse', 'lever', 'ashby'];
    for (const a of order) {
        try {
            const jobs = await FETCHERS[a](slug);
            if (jobs) return { company: slug, ats: a, jobs };
        } catch (e) {
            log.warning(`Fetch failed for ${slug} on ${a}: ${(e as Error).message}`);
        }
    }
    return { company: slug, ats: null, jobs: [], error: 'No public Greenhouse, Lever or Ashby job board found for this company slug.' };
}

// ---------- Self-test (normal run with input {"selfTest": ["stripe", ...]}) ----------

const selfTestInput = await Actor.getInput<{ selfTest?: string[] }>();
const standby = Actor.getEnv().metaOrigin === 'STANDBY';
if (standby && selfTestInput?.selfTest?.length) {
    log.info('Ignoring selfTest input in standby mode so the MCP server can listen.');
} else if (selfTestInput?.selfTest?.length) {
    for (const c of selfTestInput.selfTest) {
        const r = await fetchCompany(c);
        await Actor.pushData({ company: r.company, ats: r.ats, openJobs: r.jobs.length, error: r.error ?? null, sample: r.jobs.slice(0, 2) });
    }
    await Actor.exit();
}

// ---------- MCP server ----------

const JOB_EVENT = 'job';
const LOOKUP_EVENT = 'company-lookup';

function getServer() {
    const server = new McpServer({ name: 'ats-jobs-mcp', version: SERVER_VERSION });

    server.registerTool(
        'search_company_jobs',
        {
            title: 'Search open jobs at companies',
            description:
                'Returns open jobs (title, location, remote flag, department, employment type, salary when published, posted date, apply URL) ' +
                'from the public career boards of the given companies on Greenhouse, Lever or Ashby. ' +
                'The ATS is detected automatically from a company slug (e.g. "stripe", "plaid", "linear") or a career-page URL. ' +
                'Optional filters: keyword in title, location text, remote only. Billing: one "job" event per job returned.',
            inputSchema: {
                companies: z
                    .array(z.string())
                    .min(1)
                    .max(25)
                    .describe('Company slugs as used in their job board URL (e.g. "stripe", "notion", "linear") or career-page URLs such as https://boards.greenhouse.io/stripe.'),
                keyword: z.string().optional().describe('Only keep jobs whose title contains this text (case-insensitive), e.g. "engineer".'),
                location: z.string().optional().describe('Only keep jobs whose location contains this text, e.g. "London" or "Remote".'),
                remoteOnly: z.boolean().optional().describe('Only keep remote jobs.'),
                maxJobsPerCompany: z.number().int().min(1).max(200).optional().describe('Maximum jobs returned per company (default 50).'),
            },
            annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
        },
        async ({ companies, keyword, location, remoteOnly, maxJobsPerCompany }) => {
            const max = maxJobsPerCompany ?? 50;
            const results = await Promise.all(companies.map(fetchCompany));
            const out: Job[] = [];
            const notFound: string[] = [];
            for (const r of results) {
                if (!r.ats) notFound.push(r.company);
                let jobs = r.jobs;
                if (keyword) jobs = jobs.filter((j) => j.title.toLowerCase().includes(keyword.toLowerCase()));
                if (location) jobs = jobs.filter((j) => (j.location ?? '').toLowerCase().includes(location.toLowerCase()));
                if (remoteOnly) jobs = jobs.filter((j) => j.remote);
                out.push(...jobs.slice(0, max));
            }
            if (out.length > 0) await charge(JOB_EVENT, out.length);
            const summary = { totalJobs: out.length, companiesNotFound: notFound, jobs: out };
            return {
                content: [{ type: 'text', text: JSON.stringify(summary) }],
                structuredContent: summary,
            };
        },
    );

    server.registerTool(
        'detect_company_ats',
        {
            title: 'Detect which ATS a company uses',
            description:
                'For each company slug or career-page URL, tells whether it has a public job board on Greenhouse, Lever or Ashby and how many jobs are open. ' +
                'Use it before search_company_jobs when unsure of the slug. Billing: one "company-lookup" event per company found.',
            inputSchema: {
                companies: z.array(z.string()).min(1).max(25).describe('Company slugs or career-page URLs.'),
            },
            annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
        },
        async ({ companies }) => {
            const results = await Promise.all(companies.map(fetchCompany));
            const rows = results.map((r) => ({ company: r.company, ats: r.ats, openJobs: r.jobs.length, error: r.error ?? null }));
            const found = rows.filter((r) => r.ats).length;
            if (found > 0) await charge(LOOKUP_EVENT, found);
            const summary = { companies: rows };
            return { content: [{ type: 'text', text: JSON.stringify(summary) }], structuredContent: summary };
        },
    );

    return server;
}

// ---------- HTTP (Apify Standby) ----------

const app = express();
app.use(express.json());
app.use(cors({ origin: '*', exposedHeaders: ['Mcp-Session-Id'] }));

app.post('/mcp', async (req: Request, res: Response) => {
    const requestId = singleHeader(req.headers['x-actor-request-id']);
    await requestIds.run(requestId, async () => {
        const server = getServer();
        try {
            const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
            res.on('close', () => {
                void transport.close();
                void server.close();
            });
            await server.connect(transport);
            await transport.handleRequest(req, res, req.body);
        } catch (error) {
            log.error('Error handling MCP request', { error: String(error) });
            if (!res.headersSent) {
                res.status(500).json({ jsonrpc: '2.0', error: { code: -32603, message: 'Internal server error' }, id: null });
            }
        }
    });
});

const notAllowed = (_req: Request, res: Response) => {
    res.status(405).json({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed.' }, id: null });
};
app.get('/mcp', notAllowed);
app.delete('/mcp', notAllowed);

app.get('/.well-known/mcp/server-card.json', (_req: Request, res: Response) => {
    res.json({
        serverInfo: { name: 'ats-jobs-mcp', version: SERVER_VERSION },
        authentication: { required: true, schemes: ['bearer'] },
        tools: [
            {
                name: 'search_company_jobs',
                description:
                    'Open jobs from public Greenhouse, Lever or Ashby boards for the given companies. Filters: keyword, location, remote only.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        companies: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 25 },
                        keyword: { type: 'string' },
                        location: { type: 'string' },
                        remoteOnly: { type: 'boolean' },
                        maxJobsPerCompany: { type: 'integer', minimum: 1, maximum: 200 },
                    },
                    required: ['companies'],
                },
            },
            {
                name: 'detect_company_ats',
                description: 'Which of Greenhouse, Lever or Ashby each company uses, and how many jobs are open.',
                inputSchema: {
                    type: 'object',
                    properties: {
                        companies: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 25 },
                    },
                    required: ['companies'],
                },
            },
        ],
        resources: [],
        prompts: [],
    });
});

app.get('/', (req: Request, res: Response) => {
    if (req.headers['x-apify-container-server-readiness-probe']) {
        res.end('ok\n');
        return;
    }
    res.type('text/plain').send(
        'ATS Jobs MCP server (Greenhouse, Lever, Ashby). Connect your MCP client to the /mcp endpoint with your Apify token.\n',
    );
});

const PORT = Number(process.env.APIFY_CONTAINER_PORT ?? process.env.ACTOR_WEB_SERVER_PORT ?? 3000);
app.listen(PORT, () => log.info(`ATS Jobs MCP server listening on port ${PORT}`));

process.on('SIGINT', async () => {
    await Actor.exit();
});
