# Store listing — Čeština

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

MCP server, který dává AI agentům otevřené pozice z kariérních stránek jakékoli firmy na Greenhouse, Lever nebo Ashby. Hledejte podle firmy, klíčového slova, lokality nebo práce na dálku a získejte jednotná data. Platíte za výsledek, bez předplatného.

## SEO description (Google, 145–155 characters)

MCP server pro AI agenty: otevřené pozice libovolné firmy na Greenhouse, Lever nebo Ashby s automatickým rozpoznáním ATS. Platíte jen za výsledky.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Dejte svému AI agentovi (Claude, ChatGPT, Cursor, n8n, libovolný klient MCP) přístup v reálném čase k **otevřeným pozicím v jakékoli firmě**, která nabírá přes **Greenhouse, Lever nebo Ashby**. Agent zadá názvy firem, server rozpozná ATS a vrátí přehledná, jednotně strukturovaná data o pozicích.

## Nástroje

| Nástroj | Co vrací |
| --- | --- |
| `search_company_jobs` | Otevřené pozice až pro 25 firem jedním voláním: název, lokalita, příznak práce na dálku, oddělení, typ úvazku, mzda (pokud je zveřejněna), datum zveřejnění, URL pro podání přihlášky. Filtry: klíčové slovo, lokalita, pouze práce na dálku. |
| `detect_company_ats` | Jaký ATS firma používá (Greenhouse, Lever nebo Ashby) a kolik má otevřených pozic. |

## Ukázkové dotazy

- „Vypiš všechny otevřené inženýrské pozice ve Stripe, Notion a Linear, které jsou na dálku.“
- „Která z těchto 20 fintech startupů hledá produktového designéra v Londýně?“
- „Kolik otevřených pozic má Ramp právě teď a v jakých odděleních?“

## Připojení

Přidejte tuto URL do svého klienta MCP a jako Bearer token použijte svůj API token Apify:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Nebo použijte MCP server Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hostované nebo vlastní provoz

- **Hostované (nejjednodušší):** použijte výše uvedenou URL na [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nic neinstalujete, platíte za výsledek.
- **Vlastní hosting:** tento repozitář je kompletní zdrojový kód Actoru na Apify (TypeScript, Streamable HTTP na `/mcp`). Nasadíte ho do vlastního účtu Apify příkazem `apify push`.

### Konfigurace Claude Desktop / Cursor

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

## Ceny

Platba za výsledek, bez předplatného:

- $0.001 za každou vrácenou pozici
- $0.002 za každou rozpoznanou firmu

Vyhledání u 3 firem s 40 odpovídajícími pozicemi stojí zhruba $0.04.

## Zdroj dat

Pouze oficiální veřejná API kariérních stránek Greenhouse, Lever a Ashby. Bez přihlášení, bez cookies, bez osobních údajů.

Potřebujete hromadný export místo nástroje pro agenty? Použijte [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Provozuje Jules Imbert. Dotazy, nebo vám chybí nějaký ATS? Otevřete issue v tomto repozitáři.
