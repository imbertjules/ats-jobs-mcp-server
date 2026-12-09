# Store listing — Русский

## Title

Jobs MCP Server: Greenhouse, Lever & Ashby

## Short description (Apify Store, ≤300 characters)

MCP-сервер, который даёт ИИ-агентам открытые вакансии со страниц карьеры любой компании на Greenhouse, Lever или Ashby. Ищите по компании, ключевому слову, локации или удалённой работе и получайте данные в едином формате. Оплата за результат, без подписки.

## SEO description (Google, 145–155 characters)

MCP-сервер для ИИ-агентов: открытые вакансии любой компании на Greenhouse, Lever или Ashby с автоопределением ATS. Оплата только за полученный результат.

## README

# Jobs MCP Server: Greenhouse, Lever & Ashby

Дайте своему ИИ-агенту (Claude, ChatGPT, Cursor, n8n, любой MCP-клиент) доступ в реальном времени к **открытым вакансиям любой компании**, которая нанимает через **Greenhouse, Lever или Ashby**. Агент передаёт названия компаний, сервер определяет ATS и возвращает чистые данные о вакансиях в едином формате.

## Tools

| Tool | Что возвращает |
| --- | --- |
| `search_company_jobs` | Открытые вакансии до 25 компаний за один вызов: название, локация, признак удалённой работы, отдел, тип занятости, зарплата (если указана), дата публикации, URL для отклика. Фильтры: ключевое слово, локация, только удалённая работа. |
| `detect_company_ats` | Какой ATS использует каждая компания (Greenhouse, Lever или Ashby) и сколько у неё открытых вакансий. |

## Example prompts

- «Перечисли все открытые инженерные вакансии в Stripe, Notion и Linear, которые можно выполнять удалённо.»
- «Какие из этих 20 финтех-стартапов ищут продакт-дизайнера в Лондоне?»
- «Сколько открытых вакансий сейчас у Ramp и в каких отделах?»

## Connect

Добавьте этот URL в свой MCP-клиент, указав API-токен Apify в качестве Bearer-токена:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Или используйте MCP-сервер Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Hosted or self-hosted

- **Облачный вариант (проще всего):** используйте URL выше на [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Ничего устанавливать не нужно, оплата за результат.
- **Собственный хостинг:** этот репозиторий содержит полный исходный код Actor на Apify (TypeScript, Streamable HTTP на `/mcp`). Разверните его в своём аккаунте Apify командой `apify push`.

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

Оплата за результат, без подписки:

- $0.001 за каждую возвращённую вакансию
- $0.002 за каждую определённую компанию

Поиск по 3 компаниям с 40 подходящими вакансиями обойдётся примерно в $0.04.

## Data source

Только официальные публичные API job-досок Greenhouse, Lever и Ashby. Без входа в аккаунт, без cookie, без персональных данных.

Нужен пакетный экспорт, а не инструмент для агента? Используйте [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Проект поддерживает Jules Imbert. Есть вопросы или не хватает какого-то ATS? Создайте issue в этом репозитории.
