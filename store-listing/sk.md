# Store listing — Slovenčina

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

MCP server, ktorý dáva AI agentom otvorené pozície z kariérnych stránok akejkoľvek firmy na Greenhouse, Lever alebo Ashby. Hľadajte podľa firmy, kľúčového slova, lokality alebo práce na diaľku a získajte jednotné dáta. Platíte za výsledok, bez predplatného.

## SEO description (Google, 145–155 characters)

MCP server pre AI agentov: otvorené pozície akejkoľvek firmy na Greenhouse, Lever alebo Ashby s automatickým rozpoznaním ATS. Platíte len za výsledky.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Dajte svojmu AI agentovi (Claude, ChatGPT, Cursor, n8n, ľubovoľný klient MCP) prístup v reálnom čase k **otvoreným pozíciám v akejkoľvek firme**, ktorá prijíma ľudí cez **Greenhouse, Lever alebo Ashby**. Agent zadá názvy firiem, server rozpozná ATS a vráti prehľadné, jednotne štruktúrované dáta o pozíciách.

## Nástroje

| Nástroj | Čo vracia |
| --- | --- |
| `search_company_jobs` | Otvorené pozície až pre 25 firiem jedným volaním: názov, lokalita, príznak práce na diaľku, oddelenie, typ úväzku, mzda (ak je zverejnená), dátum zverejnenia, URL na podanie prihlášky. Filtre: kľúčové slovo, lokalita, iba práca na diaľku. |
| `detect_company_ats` | Aký ATS firma používa (Greenhouse, Lever alebo Ashby) a koľko má otvorených pozícií. |

## Ukážkové dopyty

- „Vypíš všetky otvorené inžinierske pozície v Stripe, Notion a Linear, ktoré sú na diaľku.“
- „Ktoré z týchto 20 fintech startupov hľadajú produktového dizajnéra v Londýne?“
- „Koľko otvorených pozícií má Ramp práve teraz a v akých oddeleniach?“

## Pripojenie

Pridajte túto URL do svojho klienta MCP a ako Bearer token použite svoj API token Apify:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Alebo použite MCP server Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hostované alebo vlastná prevádzka

- **Hostované (najjednoduchšie):** použite vyššie uvedenú URL na [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nič neinštalujete, platíte za výsledok.
- **Vlastný hosting:** tento repozitár je kompletný zdrojový kód Actora na Apify (TypeScript, Streamable HTTP na `/mcp`). Nasadíte ho do vlastného účtu Apify príkazom `apify push`.

### Konfigurácia Claude Desktop / Cursor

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

Platba za výsledok, bez predplatného:

- $0.001 za každú vrátenú pozíciu
- $0.002 za každú rozpoznanú firmu

Vyhľadanie u 3 firiem so 40 zodpovedajúcimi pozíciami stojí približne $0.04.

## Zdroj údajov

Iba oficiálne verejné API kariérnych stránok Greenhouse, Lever a Ashby. Bez prihlásenia, bez cookies, bez osobných údajov.

Potrebujete hromadný export namiesto nástroja pre agentov? Použite [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Prevádzkuje Jules Imbert. Otázky, alebo vám chýba nejaký ATS? Otvorte issue v tomto repozitári.
