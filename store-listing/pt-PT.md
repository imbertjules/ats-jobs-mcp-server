# Store listing — Português (Portugal)

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

Servidor MCP que dá aos agentes de IA acesso às vagas abertas nas páginas de carreiras Greenhouse, Lever ou Ashby de qualquer empresa. Pesquise por empresa, palavra-chave, localização ou remoto e receba dados uniformes. Pague por resultado, sem subscrição.

## SEO description (Google, 145–155 characters)

Servidor MCP para agentes de IA: vagas abertas de qualquer empresa em Greenhouse, Lever ou Ashby, com deteção automática do ATS. Pague só por resultado.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Dê ao seu agente de IA (Claude, ChatGPT, Cursor, n8n, qualquer cliente MCP) acesso em tempo real às **vagas abertas em qualquer empresa** que recrute através do **Greenhouse, Lever ou Ashby**. O agente indica os nomes das empresas, o servidor deteta o ATS e devolve dados de vagas limpos e uniformes.

## Tools

| Tool | O que devolve |
| --- | --- |
| `search_company_jobs` | Vagas abertas de até 25 empresas numa só chamada: título, localização, indicador de trabalho remoto, departamento, tipo de contrato, salário (quando publicado), data de publicação, URL de candidatura. Filtros: palavra-chave, localização, apenas remoto. |
| `detect_company_ats` | Que ATS cada empresa utiliza (Greenhouse, Lever ou Ashby) e quantas vagas tem abertas. |

## Example prompts

- "Lista todas as vagas de engenharia abertas na Stripe, na Notion e na Linear que sejam remotas."
- "Qual destas 20 startups de fintech está a recrutar um product designer em Londres?"
- "Quantas vagas tem a Ramp abertas neste momento e em que departamentos?"

## Connect

Adicione este URL ao seu cliente MCP, com o seu token de API da Apify como Bearer token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Ou utilize o servidor MCP da Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hosted or self-hosted

- **Alojado (o mais simples):** utilize o URL acima na [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nada para instalar, paga por resultado.
- **Auto-alojado:** este repositório é o código-fonte completo do Actor da Apify (TypeScript, Streamable HTTP em `/mcp`). Implemente-o na sua própria conta Apify com `apify push`.

### Claude Desktop / Cursor config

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

## Pricing

Pagamento por resultado, sem subscrição:

- $0.001 por vaga devolvida
- $0.002 por empresa detetada

Pesquisar 3 empresas com 40 vagas correspondentes custa cerca de $0.04.

## Data source

Apenas as APIs públicas oficiais das páginas de vagas do Greenhouse, Lever e Ashby. Sem início de sessão, sem cookies, sem dados pessoais.

Precisa de uma exportação em lote em vez de uma ferramenta para agentes? Utilize a [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Mantido por Jules Imbert. Dúvidas ou falta algum ATS? Abra uma issue neste repositório.
