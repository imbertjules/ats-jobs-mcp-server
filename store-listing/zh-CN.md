# Store listing — 简体中文

## Title

职位 MCP 服务器：Greenhouse、Lever 和 Ashby

## Short description (≤300 characters)

让 AI 智能体实时获取任何使用 Greenhouse、Lever 或 Ashby 招聘的公司的在招职位。这是一个 MCP 服务器，提供搜索职位和识别 ATS 两个 tool，返回格式统一、干净的数据。按结果计费，无需订阅。

## SEO description (145–155 characters)

面向 AI 智能体的 MCP 服务器：实时获取 Greenhouse、Lever 和 Ashby 上的在招职位。只需传入公司名称即可自动识别 ATS，并返回格式统一、干净的职位数据。支持按关键词、地点和远程筛选，按结果计费，无需订阅，可用于 Claude、ChatGPT、Cursor 和 n8n。

## README

# 职位 MCP 服务器：Greenhouse、Lever 和 Ashby

让你的 AI 智能体（Claude、ChatGPT、Cursor、n8n 等任意 MCP 客户端）实时获取**任何公司的在招职位**，只要这些公司通过 **Greenhouse、Lever 或 Ashby** 招聘。智能体只需传入公司名称，服务器就会识别其使用的 ATS，并返回干净、格式统一的职位数据。

## Tools

| Tool | 返回内容 |
| --- | --- |
| `search_company_jobs` | 单次调用即可获取最多 25 家公司的在招职位：职位名称、工作地点、是否远程、部门、雇佣类型、薪资（若已公开）、发布日期和申请 URL。可用筛选条件：关键词、地点、仅限远程。 |
| `detect_company_ats` | 每家公司使用的 ATS（Greenhouse、Lever 或 Ashby），以及当前在招职位数量。 |

## 示例提示词

- “列出 Stripe、Notion 和 Linear 目前所有可远程办公的工程类职位。”
- “这 20 家金融科技初创公司中，哪些正在伦敦招聘产品设计师？”
- “Ramp 现在有多少个在招职位？分别属于哪些部门？”

## 连接方式

将下面的 URL 添加到你的 MCP 客户端，并使用你的 Apify API 令牌作为 bearer token：

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

也可以使用 Apify MCP 服务器：`https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`。

## 托管或自托管

- **托管（最简单）：** 在 [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server) 上使用上面的 URL。无需安装任何东西，按结果付费。
- **自托管：** 本仓库是该 Apify Actor 的完整源代码（TypeScript，在 `/mcp` 上提供 Streamable HTTP）。使用 `apify push` 即可部署到你自己的 Apify 账号。

### Claude Desktop / Cursor 配置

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

## 定价

按结果付费，无需订阅：

- 每返回一个职位 $0.001
- 每识别一家公司 $0.002

搜索 3 家公司并返回 40 个匹配职位，费用约为 $0.04。

## 数据来源

仅使用 Greenhouse、Lever 和 Ashby 官方提供的公开招聘看板 API。无需登录，不使用 Cookie，不涉及个人数据。

如果你需要的是批量导出，而不是供智能体调用的 tool，请使用 [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper)。

由 Jules Imbert 维护。有问题或希望支持其他 ATS？欢迎在本仓库中提交 issue。
