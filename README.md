# Jobs MCP Server: Greenhouse, Lever & Ashby

Give your AI agent (Claude, ChatGPT, Cursor, n8n, any MCP client) live access to **open jobs at any company** that hires through **Greenhouse, Lever or Ashby**. The agent passes company names, the server detects the ATS, and returns clean, uniform job data.

## Tools

| Tool | What it returns |
| --- | --- |
| `search_company_jobs` | Open jobs for up to 25 companies in one call: title, location, remote flag, department, employment type, salary (when published), posted date, apply URL. Filters: keyword, location, remote only. |
| `detect_company_ats` | Which ATS each company uses (Greenhouse, Lever or Ashby) and how many jobs are open. |

## Example prompts

- "List all open engineering roles at Stripe, Notion and Linear that are remote."
- "Which of these 20 fintech startups are hiring a product designer in London?"
- "How many open jobs does Ramp have right now, and in which departments?"

## Connect

Add this URL to your MCP client, with your Apify API token as a Bearer token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Or use the Apify MCP server: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hosted or self-hosted

- **Hosted (easiest):** use the URL above on [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nothing to install, pay per result.
- **Self-hosted:** this repository is the full source of the Apify Actor (TypeScript, Streamable HTTP on `/mcp`). Deploy it to your own Apify account with `apify push`.

### Claude Desktop / Cursor config

```json
{
  "mcpServers": {
    "ats-jobs-mcp-server": {
      "url": "https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

## Pricing

Pay per result, no subscription:

- $0.001 per job returned
- $0.002 per company detected

Searching 3 companies with 40 matching jobs costs about $0.04.

## Data source

Only the official public job-board APIs of Greenhouse, Lever and Ashby. No login, no cookies, no personal data.

Need a batch export instead of an agent tool? Use [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Maintained by Jules Imbert. Questions or a missing ATS? Open an issue in this repository.

## Translations

Apify Store shows this English README by default. Localized **README** copies and **short descriptions** for Console / SEO are in the repository: see [i18n/INDEX.md](i18n/INDEX.md) and [store-listing/](store-listing/).
