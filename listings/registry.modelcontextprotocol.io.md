# Official MCP Registry

Prepared copy only. `server.json` has not been published to the registry. Do not run a registry publish command.

The registry listing is the repository file `server.json`. It uses the `2025-12-11` schema. The description field is 79 characters (the limit is 100). The icon URL points at `icon.png` on the `main` branch and only resolves after that file is on `main`. The namespace `io.github.imbertjules` matches `github.com/imbertjules/ats-jobs-mcp-server`.

There is no `packages` entry. This server is remote Streamable HTTP only. It does not speak stdio.

## English

| Field | Value |
| --- | --- |
| name | `io.github.imbertjules/ats-jobs-mcp-server` |
| title | Jobs MCP Server: Greenhouse, Lever & Ashby |
| description | MCP server giving AI agents live job postings from Greenhouse, Lever and Ashby. |
| version | 1.0.1 |
| repository | https://github.com/imbertjules/ats-jobs-mcp-server (`source`: `github`) |
| websiteUrl | https://apify.com/capable_coach/ats-jobs-mcp-server |
| remote | `streamable-http` at `https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp` |
| header | `Authorization`, required, secret. Value: `Bearer <APIFY_TOKEN>` |
| icon | `https://raw.githubusercontent.com/imbertjules/ats-jobs-mcp-server/main/icon.png` (`image/png`, `512x512`) |

Install: the README config block. Clients send `POST` with `Accept: application/json, text/event-stream`.

## Français

Le registre officiel stocke la description en anglais dans `server.json`. Le texte ci-dessous sert si un sous-registre demande une fiche en français. La limite de 100 caractères s'applique au champ `description`.

| Champ | Valeur |
| --- | --- |
| name | `io.github.imbertjules/ats-jobs-mcp-server` |
| title | Serveur MCP d'offres : Greenhouse, Lever et Ashby |
| description | Offres d'emploi en direct depuis Greenhouse, Lever et Ashby. |
| version | 1.0.1 |
| dépôt | https://github.com/imbertjules/ats-jobs-mcp-server |
| site | https://apify.com/capable_coach/ats-jobs-mcp-server |
| accès distant | `streamable-http` sur `https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp` |
| en-tête | `Authorization`, obligatoire, secret. Valeur : `Bearer <APIFY_TOKEN>` |
| icône | `icon.png`, 512×512, URL HTTPS dans `server.json` |

Description longue, si le formulaire la demande :

Serveur MCP qui donne à un agent les offres ouvertes des pages carrières Greenhouse, Lever et Ashby. Deux outils en lecture seule : search_company_jobs et detect_company_ats. Jeton Apify dans l'en-tête Authorization.
