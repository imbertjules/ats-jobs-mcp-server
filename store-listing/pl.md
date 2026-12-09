# Store listing — Polski

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

Serwer MCP, który daje agentom AI otwarte oferty pracy ze stron kariery dowolnej firmy na Greenhouse, Lever lub Ashby. Szukaj według firmy, słowa kluczowego, lokalizacji lub pracy zdalnej i otrzymuj ujednolicone dane. Płacisz za wynik, bez abonamentu.

## SEO description (Google, 145–155 characters)

Serwer MCP dla agentów AI: otwarte oferty pracy dowolnej firmy z Greenhouse, Lever lub Ashby, z automatycznym wykrywaniem ATS. Płacisz tylko za wyniki.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Daj swojemu agentowi AI (Claude, ChatGPT, Cursor, n8n, dowolny klient MCP) dostęp na żywo do **otwartych ofert pracy w dowolnej firmie**, która rekrutuje przez **Greenhouse, Lever lub Ashby**. Agent podaje nazwy firm, serwer wykrywa ATS i zwraca czyste, ujednolicone dane o ofertach.

## Narzędzia

| Narzędzie | Co zwraca |
| --- | --- |
| `search_company_jobs` | Otwarte oferty dla maksymalnie 25 firm w jednym wywołaniu: tytuł, lokalizacja, znacznik pracy zdalnej, dział, rodzaj zatrudnienia, wynagrodzenie (jeśli opublikowano), data publikacji, adres URL do aplikowania. Filtry: słowo kluczowe, lokalizacja, tylko praca zdalna. |
| `detect_company_ats` | Z jakiego ATS korzysta każda firma (Greenhouse, Lever lub Ashby) i ile ma otwartych ofert. |

## Przykładowe polecenia

- „Wypisz wszystkie otwarte oferty inżynierskie w Stripe, Notion i Linear, które są zdalne.”
- „Które z tych 20 fintechowych startupów szukają product designera w Londynie?”
- „Ile otwartych ofert ma teraz Ramp i w jakich działach?”

## Połączenie

Dodaj ten adres URL do swojego klienta MCP, używając tokena API Apify jako tokena Bearer:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Możesz też użyć serwera MCP Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hostowane lub na własnym serwerze

- **Hostowane (najprościej):** użyj powyższego adresu URL na [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nic nie instalujesz, płacisz za wynik.
- **Na własnym serwerze:** to repozytorium zawiera pełny kod źródłowy Actora Apify (TypeScript, Streamable HTTP pod `/mcp`). Wdróż go na własnym koncie Apify poleceniem `apify push`.

### Konfiguracja Claude Desktop / Cursor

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

## Cennik

Płatność za wynik, bez abonamentu:

- $0.001 za każdą zwróconą ofertę
- $0.002 za każdą wykrytą firmę

Wyszukanie ofert w 3 firmach, z 40 pasującymi wynikami, kosztuje około $0.04.

## Źródło danych

Wyłącznie oficjalne publiczne API stron z ofertami pracy Greenhouse, Lever i Ashby. Bez logowania, bez plików cookie, bez danych osobowych.

Potrzebujesz zbiorczego eksportu zamiast narzędzia dla agenta? Skorzystaj z [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Projekt utrzymuje Jules Imbert. Masz pytania lub brakuje Ci jakiegoś ATS? Otwórz issue w tym repozytorium.
