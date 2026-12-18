export type Ats = 'greenhouse' | 'lever' | 'ashby';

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