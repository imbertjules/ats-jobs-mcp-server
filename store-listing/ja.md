# Store listing — 日本語

## Title

求人 MCP サーバー: Greenhouse・Lever・Ashby

## Short description (≤300 characters)

AI エージェントから、Greenhouse・Lever・Ashby で採用中のあらゆる企業の公開求人にリアルタイムでアクセスできる MCP サーバーです。求人検索と ATS 判別の 2 つのツールを提供し、統一形式のクリーンなデータを返します。従量課金で、サブスクリプションは不要です。

## SEO description (145–155 characters)

AI エージェントに Greenhouse・Lever・Ashby の最新の公開求人を提供する MCP サーバーです。企業名を渡すだけで利用中の ATS を自動判別し、統一形式のクリーンな求人データを取得できます。キーワード・勤務地・リモートでの絞り込みに対応し、料金は結果ごとの従量課金です。

## README

# 求人 MCP サーバー: Greenhouse・Lever・Ashby

お使いの AI エージェント(Claude、ChatGPT、Cursor、n8n など、あらゆる MCP クライアント)から、**Greenhouse、Lever、Ashby** を通じて採用を行っている**あらゆる企業の公開求人**にリアルタイムでアクセスできます。エージェントが企業名を渡すと、サーバーが利用中の ATS を判別し、整形済みで統一された形式の求人データを返します。

## ツール

| ツール | 返される内容 |
| --- | --- |
| `search_company_jobs` | 最大 25 社分の公開求人を 1 回の呼び出しで取得します。職種名、勤務地、リモート可否フラグ、部門、雇用形態、給与(公開されている場合)、掲載日、応募 URL を含みます。フィルター: キーワード、勤務地、リモートのみ。 |
| `detect_company_ats` | 各企業が利用している ATS(Greenhouse、Lever、Ashby のいずれか)と、現在公開中の求人数を返します。 |

## プロンプト例

- 「Stripe、Notion、Linear の公開中のエンジニア職のうち、リモートで働けるものをすべて一覧にして。」
- 「このフィンテック系スタートアップ 20 社のうち、ロンドンでプロダクトデザイナーを募集している会社はどこ?」
- 「Ramp には今、何件の求人があり、どの部門で募集していますか?」

## 接続方法

MCP クライアントに次の URL を追加し、お持ちの Apify API トークンを bearer token として指定してください。

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

または、Apify の MCP サーバーを利用することもできます: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`

## ホスト型とセルフホスト型

- **ホスト型(最も簡単):** [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server) 上の上記 URL を利用します。インストールは不要で、結果ごとの従量課金です。
- **セルフホスト型:** このリポジトリは Apify Actor の完全なソースコードです(TypeScript、`/mcp` で Streamable HTTP を提供)。`apify push` でご自身の Apify アカウントにデプロイできます。

### Claude Desktop / Cursor の設定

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

## 料金

結果ごとの従量課金で、サブスクリプションはありません。

- 返された求人 1 件あたり $0.001
- 判別された企業 1 社あたり $0.002

たとえば、3 社を検索して一致する求人が 40 件だった場合、費用は約 $0.04 です。

## データソース

Greenhouse、Lever、Ashby が公式に提供している公開求人ボード API のみを使用します。ログイン、Cookie、個人情報は一切使用しません。

エージェント用ツールではなく、一括エクスポートが必要な場合は [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper) をご利用ください。

メンテナー: Jules Imbert。ご質問や、対応してほしい ATS がある場合は、このリポジトリで issue を作成してください。
