# Store listing — Français

## Title
Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)
Serveur MCP qui donne à vos agents IA accès aux offres d'emploi ouvertes de n'importe quelle entreprise via ses pages carrières Greenhouse, Lever ou Ashby.

## SEO description (Google, 145–155 characters)
Serveur MCP pour agents IA : offres d'emploi ouvertes de toute entreprise utilisant Greenhouse, Lever ou Ashby. Détection de l'ATS, données uniformisées.

## README
# Jobs MCP Server: Greenhouse, Lever & Ashby

Donnez à votre agent IA (Claude, ChatGPT, Cursor, n8n, tout client MCP) un accès en direct aux **offres d'emploi ouvertes de toute entreprise** qui recrute via **Greenhouse, Lever ou Ashby**. L'agent transmet des noms d'entreprises, le serveur détecte l'ATS et renvoie des données d'offres claires et uniformes.

## Outils

| Outil | Ce qu'il renvoie |
| --- | --- |
| `search_company_jobs` | Les offres ouvertes de 25 entreprises maximum en un seul appel : intitulé, lieu, indicateur de télétravail, département, type de contrat, salaire (lorsqu'il est publié), date de publication, URL de candidature. Filtres : mot-clé, lieu, télétravail uniquement. |
| `detect_company_ats` | L'ATS utilisé par chaque entreprise (Greenhouse, Lever ou Ashby) et le nombre d'offres ouvertes. |

## Exemples de requêtes

- « Liste toutes les offres ouvertes en ingénierie chez Stripe, Notion et Linear qui sont en télétravail. »
- « Parmi ces 20 startups fintech, lesquelles recrutent un product designer à Londres ? »
- « Combien d'offres ouvertes Ramp a-t-elle en ce moment, et dans quels départements ? »

## Connexion

Ajoutez cette URL à votre client MCP, avec votre jeton d'API Apify comme Bearer token :

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Vous pouvez aussi passer par le serveur MCP d'Apify : `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hébergé ou auto-hébergé

- **Hébergé (le plus simple) :** utilisez l'URL ci-dessus sur [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Rien à installer, paiement au résultat.
- **Auto-hébergé :** ce dépôt contient l'intégralité du code source de l'Actor Apify (TypeScript, Streamable HTTP sur `/mcp`). Déployez-le sur votre propre compte Apify avec `apify push`.

### Configuration pour Claude Desktop / Cursor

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

## Tarifs

Paiement au résultat, sans abonnement :

- $0.001 par offre renvoyée
- $0.002 par entreprise détectée

Rechercher 3 entreprises avec 40 offres correspondantes coûte environ $0.04.

## Source des données

Uniquement les API publiques officielles des pages d'offres de Greenhouse, Lever et Ashby. Aucune authentification, aucun cookie, aucune donnée personnelle.

Vous avez besoin d'un export en lot plutôt que d'un outil pour agent ? Utilisez [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Maintenu par Jules Imbert. Une question, ou un ATS manquant ? Ouvrez une issue dans ce dépôt.
