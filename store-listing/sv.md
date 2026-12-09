# Store listing — Svenska

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (≤300 chars)

MCP-server som ger din AI-agent live-åtkomst till lediga jobb hos alla företag som använder Greenhouse, Lever eller Ashby. Sök i upp till 25 företag åt gången, identifiera ATS automatiskt och få enhetlig jobbdata. Du betalar per resultat, utan abonnemang.

## SEO description (145-155 chars)

MCP-server för AI-agenter: lediga jobb från Greenhouse, Lever och Ashby. Identifierar ATS automatiskt och ger rena jobbdata. Betala bara per resultat.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Ge din AI-agent (Claude, ChatGPT, Cursor, n8n eller valfri MCP-klient) live-åtkomst till **lediga jobb hos alla företag** som rekryterar via **Greenhouse, Lever eller Ashby**. Agenten skickar in företagsnamn, servern identifierar vilket ATS som används och returnerar rena, enhetliga jobbdata.

## Verktyg

| Verktyg | Vad det returnerar |
| --- | --- |
| `search_company_jobs` | Lediga jobb för upp till 25 företag i ett enda anrop: titel, plats, distansmarkering, avdelning, anställningsform, lön (när den är publicerad), publiceringsdatum och ansökningslänk. Filter: sökord, plats, endast distans. |
| `detect_company_ats` | Vilket ATS varje företag använder (Greenhouse, Lever eller Ashby) och hur många jobb som är lediga. |

## Exempel på prompter

- "Lista alla lediga engineering-tjänster hos Stripe, Notion och Linear som går att göra på distans."
- "Vilka av dessa 20 fintech-startups rekryterar en product designer i London?"
- "Hur många lediga jobb har Ramp just nu, och på vilka avdelningar?"

## Anslut

Lägg till den här URL:en i din MCP-klient, med din Apify API-token som Bearer-token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Du kan också använda Apifys MCP-server: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hostad eller egen drift

- **Hostad (enklast):** använd URL:en ovan på [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Inget att installera, du betalar per resultat.
- **Egen drift:** det här repot innehåller hela källkoden till Apify-Actorn (TypeScript, Streamable HTTP på `/mcp`). Driftsätt den på ditt eget Apify-konto med `apify push`.

### Konfiguration för Claude Desktop / Cursor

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

## Priser

Betalning per resultat, inget abonnemang:

- $0.001 per returnerat jobb
- $0.002 per identifierat företag

En sökning i 3 företag med 40 matchande jobb kostar ungefär $0.04.

## Datakälla

Endast de officiella, offentliga jobbtavlornas API:er från Greenhouse, Lever och Ashby. Ingen inloggning, inga cookies, inga personuppgifter.

Behöver du en batch-export i stället för ett agentverktyg? Använd [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Underhålls av Jules Imbert. Frågor, eller saknas ett ATS? Skapa ett issue i det här repot.
