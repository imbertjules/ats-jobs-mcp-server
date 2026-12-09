# Store listing — Norsk bokmål

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (≤300 chars)

MCP-server som gir AI-agenten din live tilgang til ledige stillinger hos alle selskaper som bruker Greenhouse, Lever eller Ashby. Søk i opptil 25 selskaper om gangen, finn ATS-et automatisk og få ensartede jobbdata. Betal per resultat, uten abonnement.

## SEO description (145-155 chars)

MCP-server for AI-agenter: ledige stillinger fra Greenhouse, Lever og Ashby. Finner ATS-et automatisk og gir ryddige jobbdata. Betal kun per resultat.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Gi AI-agenten din (Claude, ChatGPT, Cursor, n8n eller en annen MCP-klient) live tilgang til **ledige stillinger hos alle selskaper** som rekrutterer via **Greenhouse, Lever eller Ashby**. Agenten sender inn selskapsnavn, serveren finner ut hvilket ATS-system de bruker, og du får tilbake ryddige, ensartede jobbdata.

## Verktøy

| Verktøy | Hva det returnerer |
| --- | --- |
| `search_company_jobs` | Ledige stillinger for opptil 25 selskaper i ett kall: tittel, sted, remote-markering, avdeling, ansettelsesform, lønn (når den er publisert), publiseringsdato og søknadslenke. Filtre: nøkkelord, sted, kun remote. |
| `detect_company_ats` | Hvilket ATS hvert selskap bruker (Greenhouse, Lever eller Ashby), og hvor mange stillinger som er ledige. |

## Eksempler på prompter

- "List opp alle ledige engineering-stillinger hos Stripe, Notion og Linear som er remote."
- "Hvilke av disse 20 fintech-oppstartene ansetter en product designer i London?"
- "Hvor mange ledige stillinger har Ramp akkurat nå, og i hvilke avdelinger?"

## Koble til

Legg til denne URL-en i MCP-klienten din, med Apify API-tokenet ditt som Bearer-token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Eller bruk Apify MCP-serveren: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Driftet for deg eller selvhostet

- **Driftet (enklest):** bruk URL-en ovenfor på [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Ingenting å installere, du betaler per resultat.
- **Selvhostet:** dette repoet er hele kildekoden til Apify-Actoren (TypeScript, Streamable HTTP på `/mcp`). Distribuer den til din egen Apify-konto med `apify push`.

### Oppsett for Claude Desktop / Cursor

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

Betaling per resultat, uten abonnement:

- $0.001 per returnerte stilling
- $0.002 per oppdaget selskap

Et søk i 3 selskaper med 40 treff koster omtrent $0.04.

## Datakilde

Kun de offisielle, offentlige jobbtavle-API-ene til Greenhouse, Lever og Ashby. Ingen innlogging, ingen informasjonskapsler, ingen personopplysninger.

Trenger du en batch-eksport i stedet for et agentverktøy? Bruk [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Vedlikeholdt av Jules Imbert. Spørsmål, eller mangler det et ATS? Opprett en issue i dette repoet.
