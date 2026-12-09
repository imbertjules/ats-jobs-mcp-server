# Store listing — 繁體中文

## Title

職缺 MCP 伺服器：Greenhouse、Lever 與 Ashby

## Short description (≤300 characters)

讓 AI 代理即時取得任何使用 Greenhouse、Lever 或 Ashby 徵才的公司的開放職缺。這是一個 MCP 伺服器，提供搜尋職缺與偵測 ATS 兩個 tool，回傳格式統一、乾淨的資料。依結果計費，無需訂閱。

## SEO description (145–155 characters)

專為 AI 代理打造的 MCP 伺服器：即時取得 Greenhouse、Lever 與 Ashby 上的開放職缺。只要提供公司名稱即可自動偵測 ATS，並回傳格式統一、乾淨的職缺資料。支援關鍵字、地點與遠端篩選，依結果計費，無需訂閱，可搭配 Claude、ChatGPT、Cursor 與 n8n。

## README

# 職缺 MCP 伺服器：Greenhouse、Lever 與 Ashby

讓您的 AI 代理（Claude、ChatGPT、Cursor、n8n 等任何 MCP 用戶端）即時取得**任何公司的開放職缺**，只要該公司透過 **Greenhouse、Lever 或 Ashby** 徵才。代理只需傳入公司名稱，伺服器就會偵測其使用的 ATS，並回傳乾淨、格式統一的職缺資料。

## Tools

| Tool | 回傳內容 |
| --- | --- |
| `search_company_jobs` | 單次呼叫即可取得最多 25 家公司的開放職缺：職稱、工作地點、是否遠端、部門、僱用類型、薪資（若有公開）、刊登日期與應徵 URL。可用篩選條件：關鍵字、地點、僅限遠端。 |
| `detect_company_ats` | 每家公司使用的 ATS（Greenhouse、Lever 或 Ashby），以及目前開放的職缺數量。 |

## 範例提示詞

- 「列出 Stripe、Notion 與 Linear 目前所有可遠端工作的工程類職缺。」
- 「這 20 家金融科技新創公司中，有哪些正在倫敦徵求產品設計師？」
- 「Ramp 現在有多少個開放職缺？分別屬於哪些部門？」

## 連線方式

將下方 URL 加入您的 MCP 用戶端，並使用您的 Apify API 權杖作為 bearer token：

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

也可以使用 Apify MCP 伺服器：`https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`。

## 託管或自行託管

- **託管（最簡單）：** 在 [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server) 上使用上方的 URL。無需安裝任何東西，依結果付費。
- **自行託管：** 本儲存庫是此 Apify Actor 的完整原始碼（TypeScript，在 `/mcp` 提供 Streamable HTTP）。使用 `apify push` 即可部署到您自己的 Apify 帳號。

### Claude Desktop / Cursor 設定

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

## 定價

依結果付費，無需訂閱：

- 每回傳一個職缺 $0.001
- 每偵測一家公司 $0.002

搜尋 3 家公司並回傳 40 個符合條件的職缺，費用約為 $0.04。

## 資料來源

僅使用 Greenhouse、Lever 與 Ashby 官方提供的公開徵才看板 API。無需登入，不使用 Cookie，也不涉及個人資料。

如果您需要的是批次匯出，而不是供代理呼叫的 tool，請使用 [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper)。

由 Jules Imbert 維護。有問題或希望支援其他 ATS？歡迎在本儲存庫中提交 issue。
