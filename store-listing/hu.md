# Store listing — Magyar

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (≤300 chars)

MCP-szerver, amellyel az AI-ügynököd valós időben látja bármely Greenhouse-t, Levert vagy Ashbyt használó cég nyitott állásait. Egyszerre akár 25 cégben keres, automatikusan felismeri az ATS-t, és egységes adatokat ad vissza. Eredményenként fizetsz, előfizetés nélkül.

## SEO description (145-155 chars)

MCP-szerver AI-ügynököknek: nyitott állások a Greenhouse, Lever és Ashby rendszerekből. Automatikus ATS-felismerés, tiszta adatok, fizetés eredményenként.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Adj az AI-ügynöködnek (Claude, ChatGPT, Cursor, n8n vagy bármely MCP-kliens) valós idejű hozzáférést **bármely cég nyitott állásaihoz**, amely **Greenhouse-on, Leveren vagy Ashbyn** keresztül toboroz. Az ügynök megadja a cégek nevét, a szerver felismeri, melyik ATS-t használják, és tiszta, egységes álláskínálati adatokat ad vissza.

## Eszközök

| Eszköz | Mit ad vissza |
| --- | --- |
| `search_company_jobs` | Akár 25 cég nyitott állásai egyetlen hívásban: cím, helyszín, távmunka-jelölés, részleg, foglalkoztatás típusa, fizetés (ha közzé van téve), feladás dátuma és jelentkezési link. Szűrők: kulcsszó, helyszín, csak távmunka. |
| `detect_company_ats` | Melyik ATS-t használja az adott cég (Greenhouse, Lever vagy Ashby), és hány állás van nyitva. |

## Példa promptok

- "Sorold fel a Stripe, a Notion és a Linear összes nyitott, távmunkában végezhető fejlesztői (engineering) pozícióját."
- "A 20 fintech startup közül melyik keres product designert Londonba?"
- "Hány nyitott állása van most a Rampnek, és melyik részlegeken?"

## Csatlakozás

Add hozzá ezt az URL-t az MCP-klienshez, az Apify API-tokenedet pedig Bearer tokenként használd:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Vagy használd az Apify MCP-szerverét: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Felhőben vagy saját üzemeltetésben

- **Felhőben (a legegyszerűbb):** használd a fenti URL-t az [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server) platformon. Nincs mit telepíteni, eredményenként fizetsz.
- **Saját üzemeltetésben:** ez a repozitórium az Apify Actor teljes forráskódját tartalmazza (TypeScript, Streamable HTTP a `/mcp` útvonalon). Tedd közzé a saját Apify-fiókodban az `apify push` paranccsal.

### Claude Desktop / Cursor konfiguráció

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

## Árazás

Eredményenkénti fizetés, előfizetés nélkül:

- $0.001 visszaadott állásonként
- $0.002 felismert cégenként

Egy 3 cégre irányuló keresés 40 találattal nagyjából $0.04-ba kerül.

## Adatforrás

Kizárólag a Greenhouse, a Lever és az Ashby hivatalos, nyilvános állásportál-API-jai. Nincs bejelentkezés, nincsenek sütik, nincsenek személyes adatok.

Köteges exportra van szükséged ügynökeszköz helyett? Használd a [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper) Actort.

Karbantartó: Jules Imbert. Kérdésed van, vagy hiányzik egy ATS? Nyiss egy issue-t ebben a repozitóriumban.
