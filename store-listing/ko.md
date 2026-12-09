# Store listing — 한국어

## Title

채용 공고 MCP 서버: Greenhouse, Lever & Ashby

## Short description (≤300 characters)

AI 에이전트가 Greenhouse, Lever, Ashby로 채용하는 모든 기업의 공개 채용 공고를 실시간으로 조회할 수 있는 MCP 서버입니다. 공고 검색과 ATS 감지, 두 가지 tool을 제공하며 일관된 형식의 깔끔한 데이터를 반환합니다. 결과당 과금, 구독 없음.

## SEO description (145–155 characters)

AI 에이전트에 Greenhouse, Lever, Ashby의 최신 공개 채용 공고를 제공하는 MCP 서버입니다. 회사 이름만 전달하면 ATS를 자동 감지하고, 일관된 형식의 채용 데이터를 반환합니다. 키워드, 근무지, 원격 근무 필터를 지원하며 결과 건수만큼만 과금됩니다.

## README

# 채용 공고 MCP 서버: Greenhouse, Lever & Ashby

AI 에이전트(Claude, ChatGPT, Cursor, n8n 등 모든 MCP 클라이언트)가 **Greenhouse, Lever 또는 Ashby**로 채용하는 **모든 기업의 공개 채용 공고**를 실시간으로 조회할 수 있도록 해 줍니다. 에이전트가 회사 이름을 전달하면 서버가 해당 기업의 ATS를 감지하고, 정제된 일관된 형식의 채용 데이터를 반환합니다.

## Tools

| Tool | 반환 내용 |
| --- | --- |
| `search_company_jobs` | 한 번의 호출로 최대 25개 기업의 공개 채용 공고를 반환합니다. 직무명, 근무지, 원격 근무 여부, 부서, 고용 형태, 급여(공개된 경우), 게시일, 지원 URL이 포함됩니다. 필터: 키워드, 근무지, 원격 근무만. |
| `detect_company_ats` | 각 기업이 사용하는 ATS(Greenhouse, Lever 또는 Ashby)와 현재 진행 중인 채용 공고 수를 반환합니다. |

## 프롬프트 예시

- "Stripe, Notion, Linear에서 원격으로 근무할 수 있는 엔지니어링 공고를 모두 보여 줘."
- "이 핀테크 스타트업 20곳 중 런던에서 프로덕트 디자이너를 채용 중인 곳은 어디야?"
- "Ramp에는 지금 채용 공고가 몇 개 있고, 어느 부서에서 뽑고 있어?"

## 연결 방법

MCP 클라이언트에 아래 URL을 추가하고, Apify API 토큰을 bearer token으로 설정하세요.

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

또는 Apify MCP 서버를 사용할 수도 있습니다: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`

## 호스팅형과 자체 호스팅

- **호스팅형(가장 간편):** [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server)에서 위 URL을 사용하세요. 설치할 필요가 없으며 결과당 과금됩니다.
- **자체 호스팅:** 이 저장소는 Apify Actor의 전체 소스 코드입니다(TypeScript, `/mcp`에서 Streamable HTTP 제공). `apify push`로 직접 소유한 Apify 계정에 배포할 수 있습니다.

### Claude Desktop / Cursor 설정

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

## 요금

결과당 과금이며 구독료는 없습니다.

- 반환된 채용 공고 1건당 $0.001
- 감지된 기업 1곳당 $0.002

기업 3곳을 검색해 조건에 맞는 공고 40건을 받는 경우 비용은 약 $0.04입니다.

## 데이터 출처

Greenhouse, Lever, Ashby가 공식적으로 제공하는 공개 채용 보드 API만 사용합니다. 로그인, 쿠키, 개인정보는 사용하지 않습니다.

에이전트용 tool이 아니라 일괄 내보내기가 필요하시다면 [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper)를 이용해 주세요.

관리자: Jules Imbert. 문의 사항이나 지원이 필요한 ATS가 있다면 이 저장소에 issue를 등록해 주세요.
