# mcp.so

Prepared copy only. Nothing on this page has been submitted to mcp.so.

mcp.so builds the public page from the GitHub repository. The README is written for that: the first paragraph is the summary, the first image is `icon.png`, the first `bash` block is `claude mcp add`, and the tools sit under a `## Tools` heading.

Submit as a remote MCP server, not as a local stdio package. This process does not speak stdio.

## English

| Field | Value |
| --- | --- |
| Type | Remote MCP server |
| Name | Jobs MCP Server: Greenhouse, Lever & Ashby |
| Repository | https://github.com/imbertjules/ats-jobs-mcp-server |
| URL | https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp |
| Icon | `icon.png` (512×512), already the first image in the README |
| Tags | jobs, recruiting, greenhouse, lever, ashby, ats, careers |
| Category, if asked | Jobs or recruiting |

Description:

Live open jobs from companies that hire through Greenhouse, Lever or Ashby. The MCP client passes slugs or career-page URLs. The server detects the ATS and returns one shape of job: title, location, remote flag, department, employment type, salary when published, posted date and apply URL.

Config:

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

## Français

| Champ | Valeur |
| --- | --- |
| Type | Serveur MCP distant |
| Nom | Serveur MCP d'offres : Greenhouse, Lever et Ashby |
| Dépôt | https://github.com/imbertjules/ats-jobs-mcp-server |
| URL | https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp |
| Icône | `icon.png` (512×512), déjà la première image du README |
| Tags | emploi, recrutement, greenhouse, lever, ashby, ats, carrieres |
| Catégorie, si demandée | Emploi ou recrutement |

Description :

Offres d'emploi en direct pour les entreprises qui recrutent via Greenhouse, Lever ou Ashby. Le client MCP envoie des slugs ou des URL de pages carrières. Le serveur détecte l'ATS et renvoie les offres dans un format unique : titre, lieu, télétravail, service, type de contrat, salaire s'il est publié, date et lien pour postuler.

Configuration :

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
