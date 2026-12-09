# Store listing — Nederlands

## Title
Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)
MCP-server die AI-agents openstaande vacatures geeft van elk bedrijf met een Greenhouse-, Lever- of Ashby-carrièrepagina.

## SEO description (Google, 145–155 characters)
MCP-server voor AI-agents: haal openstaande vacatures op van elk bedrijf dat Greenhouse, Lever of Ashby gebruikt. Detecteert het ATS, uniforme data.

## README
# Jobs MCP Server: Greenhouse, Lever & Ashby

Geef je AI-agent (Claude, ChatGPT, Cursor, n8n, elke MCP-client) live toegang tot de **openstaande vacatures van elk bedrijf** dat werft via **Greenhouse, Lever of Ashby**. De agent geeft bedrijfsnamen door, de server detecteert het ATS en levert nette, uniforme vacaturedata terug.

## Tools

| Tool | Wat het teruggeeft |
| --- | --- |
| `search_company_jobs` | Openstaande vacatures van maximaal 25 bedrijven in één aanroep: functietitel, locatie, remote-aanduiding, afdeling, soort dienstverband, salaris (indien gepubliceerd), publicatiedatum, sollicitatie-URL. Filters: trefwoord, locatie, alleen remote. |
| `detect_company_ats` | Welk ATS elk bedrijf gebruikt (Greenhouse, Lever of Ashby) en hoeveel vacatures er openstaan. |

## Voorbeeldprompts

- "Geef alle openstaande engineeringvacatures bij Stripe, Notion en Linear die remote zijn."
- "Welke van deze 20 fintech-startups zoeken een productdesigner in Londen?"
- "Hoeveel openstaande vacatures heeft Ramp op dit moment, en in welke afdelingen?"

## Verbinden

Voeg deze URL toe aan je MCP-client, met je Apify API-token als Bearer-token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Of gebruik de Apify MCP-server: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Gehost of zelf hosten

- **Gehost (het makkelijkst):** gebruik de URL hierboven op [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Niets te installeren, je betaalt per resultaat.
- **Zelf hosten:** deze repository bevat de volledige broncode van de Apify-actor (TypeScript, Streamable HTTP op `/mcp`). Deploy hem naar je eigen Apify-account met `apify push`.

### Configuratie voor Claude Desktop / Cursor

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

## Prijzen

Betaal per resultaat, zonder abonnement:

- $0.001 per teruggegeven vacature
- $0.002 per gedetecteerd bedrijf

Zoeken bij 3 bedrijven met 40 passende vacatures kost ongeveer $0.04.

## Gegevensbron

Uitsluitend de officiële openbare vacature-API's van Greenhouse, Lever en Ashby. Geen login, geen cookies, geen persoonsgegevens.

Heb je een batch-export nodig in plaats van een agent-tool? Gebruik dan de [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Onderhouden door Jules Imbert. Vragen of mis je een ATS? Open een issue in deze repository.
