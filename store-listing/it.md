# Store listing — Italiano

## Title
Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)
Server MCP che offre agli agenti AI le posizioni aperte di qualsiasi azienda dalla sua pagina carriere su Greenhouse, Lever o Ashby.

## SEO description (Google, 145–155 characters)
Server MCP per agenti AI: accedi alle posizioni aperte di qualsiasi azienda che usa Greenhouse, Lever o Ashby. Rileva l'ATS e restituisce dati uniformi.

## README
# Jobs MCP Server: Greenhouse, Lever & Ashby

Dai al tuo agente AI (Claude, ChatGPT, Cursor, n8n, qualsiasi client MCP) accesso in tempo reale alle **posizioni aperte di qualsiasi azienda** che assume tramite **Greenhouse, Lever o Ashby**. L'agente passa i nomi delle aziende, il server rileva l'ATS e restituisce dati sulle offerte di lavoro puliti e uniformi.

## Strumenti

| Strumento | Cosa restituisce |
| --- | --- |
| `search_company_jobs` | Le posizioni aperte di un massimo di 25 aziende in una sola chiamata: titolo, sede, indicatore di lavoro da remoto, reparto, tipo di contratto, stipendio (quando pubblicato), data di pubblicazione, URL per candidarsi. Filtri: parola chiave, sede, solo remoto. |
| `detect_company_ats` | Quale ATS usa ciascuna azienda (Greenhouse, Lever o Ashby) e quante posizioni ha aperte. |

## Esempi di prompt

- «Elenca tutte le posizioni aperte di ingegneria in Stripe, Notion e Linear che sono da remoto.»
- «Quali di queste 20 startup fintech stanno cercando un product designer a Londra?»
- «Quante posizioni aperte ha Ramp in questo momento e in quali reparti?»

## Collegamento

Aggiungi questo URL al tuo client MCP, usando il tuo token API di Apify come token Bearer:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Oppure usa il server MCP di Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hosted o self-hosted

- **Hosted (la soluzione più semplice):** usa l'URL qui sopra su [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nulla da installare, paghi per risultato.
- **Self-hosted:** questo repository contiene l'intero codice sorgente dell'Actor Apify (TypeScript, Streamable HTTP su `/mcp`). Distribuiscilo sul tuo account Apify con `apify push`.

### Configurazione per Claude Desktop / Cursor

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

## Prezzi

Paghi per risultato, senza abbonamento:

- $0.001 per ogni offerta restituita
- $0.002 per ogni azienda rilevata

Cercare in 3 aziende con 40 offerte corrispondenti costa circa $0.04.

## Fonte dei dati

Solo le API pubbliche ufficiali delle pagine di offerte di lavoro di Greenhouse, Lever e Ashby. Nessun login, nessun cookie, nessun dato personale.

Ti serve un'esportazione in blocco anziché uno strumento per agenti? Usa [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Manutenzione a cura di Jules Imbert. Domande o un ATS mancante? Apri una issue in questo repository.
