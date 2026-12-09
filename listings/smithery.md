# Smithery

Prepared copy only. Nothing on this page has been published to Smithery. Do not run `smithery mcp publish`.

Connection file: `smithery.yaml` (`target: remote`, `startCommand.type: streamableHttp`). Smithery does not take the icon from that file. Upload `icon.png` (512×512 PNG) in the server settings panel.

The standby URL is behind Apify's token check. An unauthenticated scan should fail until the session config supplies `Authorization`. After the token is accepted, a static card is at `https://capable-coach--ats-jobs-mcp-server.apify.actor/.well-known/mcp/server-card.json`.

The config value must be the full header: `Bearer`, a space, then the Apify token. The placeholder in `exampleConfig` is not a real token.

## English

| Field | Value |
| --- | --- |
| Name | ats-jobs-mcp-server |
| Display name | Jobs MCP Server: Greenhouse, Lever & Ashby |
| URL | https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp |
| Transport | Streamable HTTP |
| Icon | `icon.png`, 512×512 |
| Config field | `apifyToken` (string, required), forwarded as the `Authorization` header |
| Example | `Bearer <APIFY_TOKEN>` |

Description:

Live open jobs from public Greenhouse, Lever and Ashby career boards. Tools: search_company_jobs (title, location, remote, department, employment type, published salary, posted date, apply URL; filters for keyword, location and remote) and detect_company_ats (which ATS, and how many jobs are open). Company slugs or career-page URLs. Read-only. Pay per result on Apify.

## Français

| Champ | Valeur |
| --- | --- |
| Nom | ats-jobs-mcp-server |
| Nom affiché | Serveur MCP d'offres : Greenhouse, Lever et Ashby |
| URL | https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp |
| Transport | Streamable HTTP |
| Icône | `icon.png`, 512×512 |
| Champ de config | `apifyToken` (chaîne, obligatoire), transmis dans l'en-tête `Authorization` |
| Exemple | `Bearer <APIFY_TOKEN>` |

Description :

Offres d'emploi en direct depuis les pages carrières publiques Greenhouse, Lever et Ashby. Outils : search_company_jobs (titre, lieu, télétravail, service, type de contrat, salaire publié, date, lien pour postuler ; filtres mot-clé, lieu et télétravail) et detect_company_ats (quel ATS, et combien d'offres). Slugs ou URL de pages carrières. Lecture seule. Facturation à l'usage sur Apify.
