# Store listing — Suomi

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (≤300 chars)

MCP-palvelin, jolla tekoälyagenttisi hakee reaaliaikaisesti avoimet työpaikat mistä tahansa yrityksestä, joka käyttää Greenhousea, Leveriä tai Ashbyä. Hae jopa 25 yrityksestä kerralla, tunnista ATS automaattisesti ja saat yhtenäistä dataa. Maksat vain tuloksista, ei kuukausimaksua.

## SEO description (145-155 chars)

MCP-palvelin tekoälyagenteille: avoimet työpaikat Greenhousesta, Leveristä ja Ashbystä. Tunnistaa ATS:n itse, palauttaa siistiä dataa. Maksu per tulos.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Anna tekoälyagentillesi (Claude, ChatGPT, Cursor, n8n tai mikä tahansa MCP-asiakas) reaaliaikainen pääsy **minkä tahansa yrityksen avoimiin työpaikkoihin**, kun yritys rekrytoi **Greenhousen, Leverin tai Ashbyn** kautta. Agentti antaa yritysten nimet, palvelin tunnistaa käytössä olevan ATS-järjestelmän ja palauttaa siistiä, yhtenäistä työpaikkadataa.

## Työkalut

| Työkalu | Mitä se palauttaa |
| --- | --- |
| `search_company_jobs` | Avoimet työpaikat jopa 25 yrityksestä yhdellä kutsulla: otsikko, sijainti, etätyömerkintä, osasto, työsuhteen tyyppi, palkka (kun se on julkaistu), julkaisupäivä ja hakulinkki. Suodattimet: hakusana, sijainti, vain etätyö. |
| `detect_company_ats` | Mitä ATS-järjestelmää kukin yritys käyttää (Greenhouse, Lever vai Ashby) ja kuinka monta työpaikkaa on auki. |

## Esimerkkikehotteet

- "Listaa kaikki Stripen, Notionin ja Linearin avoimet engineering-roolit, jotka voi tehdä etänä."
- "Mitkä näistä 20 fintech-startupista hakevat product designeria Lontooseen?"
- "Kuinka monta avointa työpaikkaa Rampilla on juuri nyt, ja missä osastoissa?"

## Yhdistä

Lisää tämä URL MCP-asiakkaaseesi ja käytä Apify API -tunnistettasi Bearer-tokenina:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Voit myös käyttää Apifyn MCP-palvelinta: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Palveluna tai omalla palvelimella

- **Palveluna (helpoin):** käytä yllä olevaa URL-osoitetta [Apifyssa](https://apify.com/capable_coach/ats-jobs-mcp-server). Mitään ei tarvitse asentaa, maksat tuloksista.
- **Omalla palvelimella:** tämä repositorio sisältää Apify Actorin koko lähdekoodin (TypeScript, Streamable HTTP polussa `/mcp`). Julkaise se omalle Apify-tilillesi komennolla `apify push`.

### Claude Desktopin / Cursorin asetukset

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

## Hinnoittelu

Maksu per tulos, ei kuukausimaksua:

- $0.001 jokaisesta palautetusta työpaikasta
- $0.002 jokaisesta tunnistetusta yrityksestä

Haku 3 yrityksestä ja 40 osuvasta työpaikasta maksaa noin $0.04.

## Tietolähde

Vain Greenhousen, Leverin ja Ashbyn viralliset julkiset työpaikkailmoitusten rajapinnat. Ei kirjautumista, ei evästeitä, ei henkilötietoja.

Tarvitsetko eräviemmin agenttityökalun sijaan? Käytä [Greenhouse, Lever & Ashby Jobs API:a](https://apify.com/capable_coach/ats-jobs-scraper).

Ylläpitäjä: Jules Imbert. Kysyttävää tai puuttuuko jokin ATS? Avaa issue tässä repositoriossa.
