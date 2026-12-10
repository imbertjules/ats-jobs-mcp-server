# Jobs MCP Server: Greenhouse, Lever & Ashby

[![ats-jobs-mcp-server MCP server](https://glama.ai/mcp/servers/imbertjules/ats-jobs-mcp-server/badge)](https://glama.ai/mcp/servers/imbertjules/ats-jobs-mcp-server)

Live open jobs from any company that hires through Greenhouse, Lever or Ashby. Pass company slugs or career-page URLs to an MCP client. The server detects the ATS and returns the same job fields for every board.

<img src="icon.png" alt="ATS Jobs icon: three job cards, the first marked open" width="128" height="128" />

Public Greenhouse, Lever and Ashby job-board APIs only. No login, no cookies, no personal data.

## Install

Create an Apify API token at [console.apify.com/account/integrations](https://console.apify.com/account/integrations). The standby URL rejects calls that omit it.

```bash
claude mcp add --transport http ats-jobs-mcp-server \
  https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp \
  --header "Authorization: Bearer YOUR_APIFY_TOKEN"
```

Claude Desktop, Cursor and any other client that speaks Streamable HTTP:

```json
{
  "mcpServers": {
    "ats-jobs-mcp-server": {
      "url": "https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "ats-jobs-mcp-server": {
      "type": "http",
      "url": "https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer ${input:apify-token}"
      }
    }
  },
  "inputs": [
    {
      "id": "apify-token",
      "type": "promptString",
      "description": "Apify API token, without the Bearer prefix",
      "password": true
    }
  ]
}
```

The endpoint is `POST /mcp` (stateless Streamable HTTP). A `GET /mcp` returns 405 because the server does not keep a standalone SSE stream. Clients must send `Accept: application/json, text/event-stream`.

The same actor is also reachable through Apify's MCP gateway: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Tools

| Tool | What it returns |
| --- | --- |
| `search_company_jobs` | Open jobs for up to 25 companies in one call: title, location, remote flag, department, employment type, salary when the board publishes it, posted date, apply URL. Filters: keyword, location, remote only. |
| `detect_company_ats` | Which of Greenhouse, Lever or Ashby each company uses, and how many jobs are open. |

Both tools are read-only against the job boards. They call the public internet, so `openWorldHint` is true.

Company values can be a board slug (`stripe`, `plaid`, `linear`) or a career URL (`https://boards.greenhouse.io/stripe`, `https://jobs.lever.co/spotify`, `https://jobs.ashbyhq.com/notion`).

### Example prompts

- "List open engineering roles at Stripe, Notion and Linear that are remote."
- "Which of these fintech companies are hiring a product designer in London?"
- "How many open jobs does Ramp have right now, and in which departments?"

## Pricing

Pay per result on Apify, no subscription:

- $0.001 per job returned by `search_company_jobs`
- $0.002 per company found by `detect_company_ats`

Searching 3 companies with 40 matching jobs costs about $0.04.

## Run from source

This repository is the Apify Actor (TypeScript, standby mode, Streamable HTTP on `/mcp`).

```bash
npm install
npm run build
npm run start:prod
```

With `ACTOR_WEB_SERVER_PORT` unset, the process listens on port 3000. Leave the Actor input empty. A non-empty `selfTest` array is a one-shot dataset check and exits before the server listens, except in Apify standby mode, where that field is ignored so `/mcp` still comes up.

A static capability card is served at `/.well-known/mcp/server-card.json` for directory scanners that cannot complete a live handshake.

## Data source

Only the official public job-board APIs:

- `https://boards-api.greenhouse.io/v1/boards/{slug}/jobs`
- `https://api.lever.co/v0/postings/{slug}?mode=json`
- `https://api.ashbyhq.com/posting-api/job-board/{slug}?includeCompensation=true`

Need a batch export instead of an agent tool? Use [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

## License

MIT. Maintained by Jules Imbert. Questions or a missing ATS: open an issue in this repository.

## Translations

Apify Store shows this English README by default. Localized **README** copies and **short descriptions** for Console / SEO are in the repository: see [i18n/INDEX.md](i18n/INDEX.md) and [store-listing/](store-listing/).

## Try it on Glama

This server is listed on [Glama](https://glama.ai/mcp/servers/imbertjules/ats-jobs-mcp-server). There you can browse its tools, check its quality score, and test it online with MCP Inspector before installing it.
