# Store listing — Português (Brasil)

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

Servidor MCP que dá aos agentes de IA acesso às vagas abertas nas páginas de carreiras Greenhouse, Lever ou Ashby de qualquer empresa. Busque por empresa, palavra-chave, localização ou remoto e receba dados padronizados. Pague por resultado, sem assinatura.

## SEO description (Google, 145–155 characters)

Servidor MCP para agentes de IA: vagas abertas de qualquer empresa no Greenhouse, Lever ou Ashby, com detecção automática do ATS. Pague só por resultado.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Dê ao seu agente de IA (Claude, ChatGPT, Cursor, n8n, qualquer cliente MCP) acesso em tempo real às **vagas abertas em qualquer empresa** que contrata pelo **Greenhouse, Lever ou Ashby**. O agente informa os nomes das empresas, o servidor detecta o ATS e retorna dados de vagas limpos e padronizados.

## Ferramentas

| Ferramenta | O que retorna |
| --- | --- |
| `search_company_jobs` | Vagas abertas de até 25 empresas em uma única chamada: título, localização, indicador de trabalho remoto, departamento, tipo de contratação, salário (quando divulgado), data de publicação, URL de candidatura. Filtros: palavra-chave, localização, somente remoto. |
| `detect_company_ats` | Qual ATS cada empresa usa (Greenhouse, Lever ou Ashby) e quantas vagas estão abertas. |

## Exemplos de pedidos

- "Liste todas as vagas abertas de engenharia na Stripe, na Notion e na Linear que sejam remotas."
- "Quais dessas 20 startups de fintech estão contratando um product designer em Londres?"
- "Quantas vagas a Ramp tem abertas agora e em quais departamentos?"

## Conexão

Adicione esta URL ao seu cliente MCP, com o seu token de API da Apify como Bearer token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Ou use o servidor MCP da Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hospedado ou auto-hospedado

- **Hospedado (o mais fácil):** use a URL acima na [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Nada para instalar, você paga por resultado.
- **Auto-hospedado:** este repositório é o código-fonte completo do Actor da Apify (TypeScript, Streamable HTTP em `/mcp`). Faça o deploy na sua própria conta Apify com `apify push`.

### Configuração do Claude Desktop / Cursor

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

## Preços

Pagamento por resultado, sem assinatura:

- $0.001 por vaga retornada
- $0.002 por empresa detectada

Buscar 3 empresas com 40 vagas correspondentes custa cerca de $0.04.

## Fonte dos dados

Somente as APIs públicas oficiais das páginas de vagas do Greenhouse, Lever e Ashby. Sem login, sem cookies, sem dados pessoais.

Precisa de uma exportação em lote em vez de uma ferramenta para agentes? Use a [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Mantido por Jules Imbert. Dúvidas ou falta algum ATS? Abra uma issue neste repositório.
