# Store listing — Deutsch

## Title
Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)
MCP-Server, der KI-Agenten offene Stellen aus den Karriereseiten beliebiger Unternehmen auf Greenhouse, Lever oder Ashby liefert.

## SEO description (Google, 145–155 characters)
MCP-Server für KI-Agenten: offene Stellen jedes Unternehmens mit Greenhouse, Lever oder Ashby abrufen. ATS-Erkennung und einheitliche Jobdaten inklusive.

## README
# Jobs MCP Server: Greenhouse, Lever & Ashby

Geben Sie Ihrem KI-Agenten (Claude, ChatGPT, Cursor, n8n, jedem MCP-Client) Live-Zugriff auf **offene Stellen bei jedem Unternehmen**, das über **Greenhouse, Lever oder Ashby** einstellt. Der Agent übergibt Firmennamen, der Server erkennt das ATS und liefert saubere, einheitliche Jobdaten zurück.

## Tools

| Tool | Was es zurückgibt |
| --- | --- |
| `search_company_jobs` | Offene Stellen von bis zu 25 Unternehmen in einem Aufruf: Titel, Standort, Remote-Kennzeichen, Abteilung, Beschäftigungsart, Gehalt (sofern veröffentlicht), Veröffentlichungsdatum, Bewerbungs-URL. Filter: Stichwort, Standort, nur Remote. |
| `detect_company_ats` | Welches ATS jedes Unternehmen nutzt (Greenhouse, Lever oder Ashby) und wie viele Stellen offen sind. |

## Beispiel-Prompts

- „Liste alle offenen Engineering-Stellen bei Stripe, Notion und Linear auf, die remote sind."
- „Welche dieser 20 Fintech-Startups suchen einen Product Designer in London?"
- „Wie viele offene Stellen hat Ramp aktuell, und in welchen Abteilungen?"

## Verbinden

Fügen Sie diese URL in Ihrem MCP-Client hinzu und verwenden Sie Ihren Apify-API-Token als Bearer-Token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Oder nutzen Sie den Apify-MCP-Server: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Gehostet oder selbst gehostet

- **Gehostet (am einfachsten):** Nutzen Sie die obige URL auf [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nichts zu installieren, Abrechnung pro Ergebnis.
- **Selbst gehostet:** Dieses Repository enthält den vollständigen Quellcode des Apify Actors (TypeScript, Streamable HTTP unter `/mcp`). Deployen Sie ihn mit `apify push` in Ihr eigenes Apify-Konto.

### Konfiguration für Claude Desktop / Cursor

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

## Preise

Abrechnung pro Ergebnis, kein Abonnement:

- $0.001 pro zurückgegebener Stelle
- $0.002 pro erkanntem Unternehmen

Die Suche in 3 Unternehmen mit 40 passenden Stellen kostet etwa $0.04.

## Datenquelle

Ausschließlich die offiziellen öffentlichen Jobboard-APIs von Greenhouse, Lever und Ashby. Kein Login, keine Cookies, keine personenbezogenen Daten.

Sie brauchen einen Batch-Export statt eines Agenten-Tools? Nutzen Sie die [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Gepflegt von Jules Imbert. Fragen oder ein fehlendes ATS? Eröffnen Sie ein Issue in diesem Repository.
