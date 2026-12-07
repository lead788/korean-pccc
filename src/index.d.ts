export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestPcccInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 휴대폰 번호 */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** provider 가 pass 일 때 통신사 */
	telco?: string;
}
/** 개인통관고유부호 조회 요청 */
export function requestPccc(input: RequestPcccInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPcccInput {
	/** 접수 응답의 tx_id 입니다. */
	tx_id: string;
}
/** 개인통관고유부호 결과 조회 */
export function getPccc(input: GetPcccInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForPccc(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestPccc(input: RequestPcccInput, options?: ApickOptions): Promise<ApickResponse>;
	getPccc(input: GetPcccInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForPccc(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestPccc;
export default main;
