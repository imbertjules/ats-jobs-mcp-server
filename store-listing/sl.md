# Store listing — Slovenščina

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

Strežnik MCP, ki AI agentom omogoča dostop do odprtih delovnih mest s kariernih strani katerega koli podjetja na Greenhouse, Lever ali Ashby. Iščite po podjetju, ključni besedi, lokaciji ali delu na daljavo in prejmite enotne podatke. Plačilo po rezultatu, brez naročnine.

## SEO description (Google, 145–155 characters)

Strežnik MCP za AI agente: odprta delovna mesta katerega koli podjetja na Greenhouse, Lever ali Ashby, s samodejnim zaznavanjem ATS. Plačate le rezultate.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Svojemu AI agentu (Claude, ChatGPT, Cursor, n8n, katerikoli odjemalec MCP) omogočite dostop v živo do **odprtih delovnih mest v katerem koli podjetju**, ki zaposluje prek **Greenhouse, Lever ali Ashby**. Agent poda imena podjetij, strežnik zazna ATS in vrne čiste, enotno strukturirane podatke o delovnih mestih.

## Orodja

| Orodje | Kaj vrne |
| --- | --- |
| `search_company_jobs` | Odprta delovna mesta za do 25 podjetij z enim klicem: naziv, lokacija, oznaka dela na daljavo, oddelek, vrsta zaposlitve, plača (če je objavljena), datum objave, URL za prijavo. Filtri: ključna beseda, lokacija, samo delo na daljavo. |
| `detect_company_ats` | Kateri ATS uporablja posamezno podjetje (Greenhouse, Lever ali Ashby) in koliko odprtih delovnih mest ima. |

## Primeri pozivov

- „Naštej vsa odprta inženirska delovna mesta pri Stripe, Notion in Linear, ki so na daljavo.“
- „Katera od teh 20 fintech startupov išče produktnega oblikovalca v Londonu?“
- „Koliko odprtih delovnih mest ima Ramp trenutno in v katerih oddelkih?“

## Povezava

Ta URL dodajte svojemu odjemalcu MCP in kot Bearer-žeton uporabite svoj API-žeton Apify:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Ali uporabite strežnik MCP Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Gostovanje ali lasten strežnik

- **Gostovano (najlažje):** uporabite zgornji URL na [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nič ni treba namestiti, plačate po rezultatu.
- **Lastno gostovanje:** ta repozitorij je celotna izvorna koda Actorja na Apify (TypeScript, Streamable HTTP na `/mcp`). Objavite ga v svoj račun Apify z ukazom `apify push`.

### Nastavitev za Claude Desktop / Cursor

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

## Cene

Plačilo po rezultatu, brez naročnine:

- $0.001 za vsako vrnjeno delovno mesto
- $0.002 za vsako zaznano podjetje

Iskanje pri 3 podjetjih s 40 ustreznimi delovnimi mesti stane približno $0.04.

## Vir podatkov

Samo uradni javni API-ji kariernih strani Greenhouse, Lever in Ashby. Brez prijave, brez piškotkov, brez osebnih podatkov.

Potrebujete množični izvoz namesto orodja za agente? Uporabite [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Vzdržuje Jules Imbert. Imate vprašanja ali vam manjka kakšen ATS? Odprite issue v tem repozitoriju.
