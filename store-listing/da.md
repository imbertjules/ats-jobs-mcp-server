# Store listing — Dansk

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (≤300 chars)

MCP-server, der giver din AI-agent live adgang til åbne stillinger hos enhver virksomhed på Greenhouse, Lever eller Ashby. Søg i op til 25 virksomheder ad gangen, find automatisk ATS-systemet og få ensartede jobdata. Betal pr. resultat, intet abonnement.

## SEO description (145-155 chars)

MCP-server til AI-agenter: åbne stillinger fra Greenhouse, Lever og Ashby. Find ATS automatisk, få rene jobdata og betal kun pr. resultat. Uden abonnement.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Giv din AI-agent (Claude, ChatGPT, Cursor, n8n eller en anden MCP-klient) live adgang til **åbne stillinger hos enhver virksomhed**, der rekrutterer via **Greenhouse, Lever eller Ashby**. Agenten sender virksomhedsnavne, serveren finder ud af, hvilket ATS-system de bruger, og du får rene, ensartede jobdata tilbage.

## Værktøjer

| Værktøj | Hvad det returnerer |
| --- | --- |
| `search_company_jobs` | Åbne stillinger for op til 25 virksomheder i ét kald: titel, sted, remote-markering, afdeling, ansættelsestype, løn (når den er offentliggjort), opslagsdato og ansøgningslink. Filtre: nøgleord, sted, kun remote. |
| `detect_company_ats` | Hvilket ATS hver virksomhed bruger (Greenhouse, Lever eller Ashby), og hvor mange stillinger der er åbne. |

## Eksempler på prompts

- "Vis alle åbne engineering-stillinger hos Stripe, Notion og Linear, som er remote."
- "Hvilke af disse 20 fintech-startups søger en product designer i London?"
- "Hvor mange åbne stillinger har Ramp lige nu, og i hvilke afdelinger?"

## Forbind

Tilføj denne URL til din MCP-klient, med dit Apify API-token som Bearer-token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Eller brug Apify MCP-serveren: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hostet eller selvhostet

- **Hostet (nemmest):** brug URL'en ovenfor på [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Intet at installere, du betaler pr. resultat.
- **Selvhostet:** dette repository er den fulde kildekode til Apify-Actoren (TypeScript, Streamable HTTP på `/mcp`). Udrul den på din egen Apify-konto med `apify push`.

### Konfiguration til Claude Desktop / Cursor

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

Betaling pr. resultat, intet abonnement:

- $0.001 pr. returneret job
- $0.002 pr. fundet virksomhed

En søgning på 3 virksomheder med 40 matchende stillinger koster ca. $0.04.

## Datakilde

Kun de officielle, offentlige jobtavle-API'er fra Greenhouse, Lever og Ashby. Ingen login, ingen cookies, ingen persondata.

Har du brug for en batch-eksport frem for et agentværktøj? Brug [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Vedligeholdt af Jules Imbert. Spørgsmål, eller mangler der et ATS? Opret et issue i dette repository.
