# Store listing — Hrvatski

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (≤300 chars)

MCP poslužitelj koji vašem AI agentu daje pristup otvorenim radnim mjestima u bilo kojoj tvrtki koja koristi Greenhouse, Lever ili Ashby. Pretražite do 25 tvrtki odjednom, ATS se prepoznaje automatski, a podaci su ujednačeni. Plaćate po rezultatu, bez pretplate.

## SEO description (145-155 chars)

MCP poslužitelj za AI agente: otvorena radna mjesta s platformi Greenhouse, Lever i Ashby. Automatski prepoznaje ATS, čisti podaci. Plaćanje po rezultatu.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Omogućite svom AI agentu (Claude, ChatGPT, Cursor, n8n ili bilo kojem MCP klijentu) pristup u stvarnom vremenu **otvorenim radnim mjestima u bilo kojoj tvrtki** koja zapošljava putem **Greenhousea, Levera ili Ashbyja**. Agent šalje nazive tvrtki, poslužitelj prepoznaje koji ATS koriste i vraća čiste, ujednačene podatke o poslovima.

## Alati

| Alat | Što vraća |
| --- | --- |
| `search_company_jobs` | Otvorena radna mjesta za do 25 tvrtki u jednom pozivu: naziv, lokaciju, oznaku rada na daljinu, odjel, vrstu zaposlenja, plaću (kada je objavljena), datum objave i poveznicu za prijavu. Filtri: ključna riječ, lokacija, samo rad na daljinu. |
| `detect_company_ats` | Koji ATS koristi svaka tvrtka (Greenhouse, Lever ili Ashby) i koliko je radnih mjesta otvoreno. |

## Primjeri upita

- "Navedi sva otvorena inženjerska radna mjesta u tvrtkama Stripe, Notion i Linear koja se mogu raditi na daljinu."
- "Koji od ovih 20 fintech startupa traži product designera u Londonu?"
- "Koliko otvorenih radnih mjesta Ramp trenutačno ima i u kojim odjelima?"

## Povezivanje

Dodajte ovaj URL u svoj MCP klijent, s Apify API tokenom kao Bearer tokenom:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Ili upotrijebite Apify MCP poslužitelj: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hostirano ili samostalno hostiranje

- **Hostirano (najjednostavnije):** upotrijebite gornji URL na platformi [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Ništa se ne instalira, plaćate po rezultatu.
- **Samostalno hostiranje:** ovaj repozitorij sadrži cjelokupni izvorni kod Apify Actora (TypeScript, Streamable HTTP na `/mcp`). Postavite ga na vlastiti Apify račun naredbom `apify push`.

### Konfiguracija za Claude Desktop / Cursor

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

## Cijene

Plaćanje po rezultatu, bez pretplate:

- $0.001 po vraćenom radnom mjestu
- $0.002 po prepoznatoj tvrtki

Pretraga 3 tvrtke s 40 odgovarajućih oglasa košta oko $0.04.

## Izvor podataka

Samo službeni javni API-ji oglasnih ploča platformi Greenhouse, Lever i Ashby. Bez prijave, bez kolačića, bez osobnih podataka.

Trebate skupni izvoz umjesto alata za agenta? Upotrijebite [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Održava Jules Imbert. Imate pitanje ili nedostaje neki ATS? Otvorite issue u ovom repozitoriju.
