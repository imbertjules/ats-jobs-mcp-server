# Store listing — Español

## Title
Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)
Servidor MCP que ofrece a los agentes de IA las ofertas de empleo abiertas de cualquier empresa que publique en Greenhouse, Lever o Ashby.

## SEO description (Google, 145–155 characters)
Servidor MCP para agentes de IA: consulta las ofertas de empleo abiertas de cualquier empresa con Greenhouse, Lever o Ashby. Detecta el ATS y unifica datos

## README
# Jobs MCP Server: Greenhouse, Lever & Ashby

Da a tu agente de IA (Claude, ChatGPT, Cursor, n8n o cualquier cliente MCP) acceso en tiempo real a las **ofertas de empleo abiertas de cualquier empresa** que contrate a través de **Greenhouse, Lever o Ashby**. El agente envía nombres de empresas, el servidor detecta el ATS y devuelve datos de empleo limpios y uniformes.

## Herramientas

| Herramienta | Qué devuelve |
| --- | --- |
| `search_company_jobs` | Ofertas abiertas de hasta 25 empresas en una sola llamada: título, ubicación, indicador de trabajo remoto, departamento, tipo de contrato, salario (cuando se publica), fecha de publicación, URL de solicitud. Filtros: palabra clave, ubicación, solo remoto. |
| `detect_company_ats` | Qué ATS usa cada empresa (Greenhouse, Lever o Ashby) y cuántas ofertas tiene abiertas. |

## Ejemplos de prompts

- «Lista todas las ofertas abiertas de ingeniería en Stripe, Notion y Linear que sean remotas».
- «¿Cuáles de estas 20 startups fintech están contratando a un diseñador de producto en Londres?».
- «¿Cuántas ofertas abiertas tiene Ramp ahora mismo y en qué departamentos?».

## Conexión

Añade esta URL a tu cliente MCP, con tu token de API de Apify como token Bearer:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

O utiliza el servidor MCP de Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Alojado o autoalojado

- **Alojado (lo más fácil):** usa la URL anterior en [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). No hay nada que instalar y pagas por resultado.
- **Autoalojado:** este repositorio contiene todo el código fuente del Actor de Apify (TypeScript, Streamable HTTP en `/mcp`). Despliégalo en tu propia cuenta de Apify con `apify push`.

### Configuración para Claude Desktop / Cursor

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

## Precios

Pago por resultado, sin suscripción:

- $0.001 por oferta devuelta
- $0.002 por empresa detectada

Buscar en 3 empresas con 40 ofertas coincidentes cuesta aproximadamente $0.04.

## Fuente de los datos

Solo las API públicas oficiales de los portales de empleo de Greenhouse, Lever y Ashby. Sin inicio de sesión, sin cookies, sin datos personales.

¿Necesitas una exportación por lotes en lugar de una herramienta para agentes? Usa [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Mantenido por Jules Imbert. ¿Tienes preguntas o echas en falta algún ATS? Abre una issue en este repositorio.
