# Glama

Prepared copy only. Nothing on this page has been submitted to Glama.

Repo file that Glama reads for ownership: `glama.json` (`maintainers`: `imbertjules`). Schema: `https://glama.ai/mcp/schemas/server.json`. Glama also indexes this README. The icon to upload, if the form asks for one, is `icon.png` (512×512 PNG) at the repository root.

Do not point Glama's Docker scanner at a publish step. The Dockerfile is the Apify standby image. The listing transport is remote Streamable HTTP.

## English

| Field | Value |
| --- | --- |
| Name | Jobs MCP Server: Greenhouse, Lever & Ashby |
| Repository | https://github.com/imbertjules/ats-jobs-mcp-server |
| Maintainer | imbertjules |
| Transport | Streamable HTTP (remote) |
| URL | https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp |
| License | MIT |
| Icon | `icon.png`, 512×512 |
| Category, if asked | Jobs or recruiting. Otherwise the general MCP server category. |

Description (keep it at or under 400 characters):

Live open jobs from Greenhouse, Lever and Ashby. Give an MCP client company slugs or career-page URLs. The server detects the ATS and returns title, location, remote, department, employment type, published salary, posted date and apply URL. Filters: keyword, location, remote only. Tools: search_company_jobs and detect_company_ats. Streamable HTTP on Apify. Public job-board APIs only.

Install: see the README. Header `Authorization: Bearer <APIFY_TOKEN>`.

## Français

| Champ | Valeur |
| --- | --- |
| Nom | Serveur MCP d'offres : Greenhouse, Lever et Ashby |
| Dépôt | https://github.com/imbertjules/ats-jobs-mcp-server |
| Mainteneur | imbertjules |
| Transport | Streamable HTTP (distant) |
| URL | https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp |
| Licence | MIT |
| Icône | `icon.png`, 512×512 |
| Catégorie, si demandée | Emploi ou recrutement. Sinon la catégorie générale des serveurs MCP. |

Description (400 caractères maximum) :

Offres d'emploi en direct depuis Greenhouse, Lever et Ashby. Slugs ou URL de pages carrières. Le serveur détecte l'ATS et renvoie titre, lieu, télétravail, service, contrat, salaire publié, date et lien pour postuler. Filtres : mot-clé, lieu, télétravail. Outils : search_company_jobs et detect_company_ats. Streamable HTTP sur Apify. API publiques uniquement.

Installation : voir le README. En-tête `Authorization: Bearer <APIFY_TOKEN>`.
