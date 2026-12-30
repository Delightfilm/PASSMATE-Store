import type {AnalyticsRequest,AnalyticsResponse,ReportData} from './analytics-contract.mjs';
export function createGoogleAnalyticsClient(config:{propertyId:string;serviceAccount:{client_email:string;private_key:string};fetch:typeof fetch;now:()=>Date}):{runReport(body:unknown):Promise<unknown>;runRealtimeReport(body:unknown):Promise<unknown>;getMetadata():Promise<unknown>;checkCompatibility(body:unknown):Promise<unknown>};
export function buildReportRequests(request:AnalyticsRequest):{kind:'standard'|'realtime';body:Record<string,unknown>}[];
export function normalizeReports(request:AnalyticsRequest,replies:unknown[],meta:AnalyticsResponse['meta']):ReportData;
export function assertReportCompatible(requested:{dimensions?:{name:string}[];metrics?:{name:string}[]},reply:{dimensionCompatibilities?:{dimensionMetadata?:{apiName:string};compatibility:string}[];metricCompatibilities?:{metricMetadata?:{apiName:string};compatibility:string}[]}):void;
export function createGoogleSearchClient(config:Parameters<typeof createGoogleAnalyticsClient>[0]):(body:unknown)=>Promise<unknown>;
