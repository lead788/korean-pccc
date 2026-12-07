# korean-pccc — 개인통관고유부호 조회 (Korean personal customs clearance code lookup)

[![npm](https://img.shields.io/npm/v/korean-pccc.svg)](https://www.npmjs.com/package/korean-pccc) [![license](https://img.shields.io/npm/l/korean-pccc.svg)](LICENSE)

**본인 승인 후 개인통관고유부호를 조회하는 Node.js 라이브러리.** Look up a Korean personal customs clearance code after phone approval.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-pccc
```

```js
const { requestPccc } = require('korean-pccc');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestPccc({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', telco: 'sample-telco' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pccc)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestPccc({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', telco: 'sample-telco' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestPccc()` | 개인통관고유부호 조회 요청 | 30P |
| `getPccc()` | 개인통관고유부호 결과 조회 | 개발가이드 참고 |
| `waitForPccc(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestPccc(input, options?)` — 개인통관고유부호 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthday` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 휴대폰 번호 |
| `provider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | provider 가 pass 일 때 통신사 |

### `getPccc(input, options?)` — 개인통관고유부호 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `tx_id` | string | 필수 | 접수 응답의 tx_id 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForPccc`

```js
const { requestPccc, waitForPccc } = require('korean-pccc');
const accepted = await requestPccc({ name: 'sample-name', birthday: 'sample-birthday', phone: 'sample-phone', provider: 'sample-provider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPccc(accepted.data.tx_id);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**어떻게 동작하나요?**

접수하면 tx_id 가 오고 사용자가 휴대폰에서 승인합니다. waitForPccc 가 승인과 결과 준비를 기다립니다. 5분 안에 승인하지 않으면 만료됩니다.

**발급된 부호가 없으면요?**

조회된 부호가 없다는 응답이 오고 요금은 차감되지 않습니다.

**재조회도 과금되나요?**

이 상품은 재조회할 때마다 과금됩니다. 개발가이드를 확인하세요.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-parcel-tracking | [npm](https://www.npmjs.com/package/korean-parcel-tracking) | [GitHub](https://github.com/lead788/korean-parcel-tracking) |

## 링크

- [개발가이드](https://apick.app/dev_guide/req_pccc?utm_source=github&utm_medium=lib&utm_campaign=korean-pccc)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pccc)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
