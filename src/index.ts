/**
 * Public entry point that re-exports the exporter, its parsers, emitters and types.
 * @file
 */

export type { CauseParser } from './cause.parser.js';
export { DefaultCauseParser } from './cause.parser.js';
export {
  XSEMATTRS_AWS_OPERATION,
  XSEMATTRS_AWS_ACCOUNT,
  XSEMATTRS_AWS_REGION,
  XSEMATTRS_AWS_REQUEST_ID,
  XSEMATTRS_AWS_REQUEST_ID_2,
  XSEMATTRS_AWS_XREQUEST_ID,
  XSEMATTRS_AWS_QUEUE_URL,
  XSEMATTRS_AWS_QUEUE_URL_2,
  XSEMATTRS_AWS_SERVICE,
  XSEMATTRS_AWS_TABLE_NAME,
  XSEMATTRS_AWS_TABLE_NAME_2,
  XSEMATTRS_AWS_XRAY_ANNOTATIONS,
  XSEMATTRS_AWS_XRAY_METADATA_PREFIX,
  XSEMATTRS_AWS_BUCKET_NAME,
  XSEMATTRS_AWS_BUCKET_KEY,
} from './constants.js';
export { SDKBasedSegmentEmitter } from './emitter/sdk.emitter.js';
export { UDPDaemonSegmentEmitter } from './emitter/udp.emitter.js';
export type { SegmentEmitter } from './emitter/segment.emitter.js';
export { ConsoleEmitter as ConsoleSegmentEmitter } from './emitter/console.emitter.js';
export type { HttpParser } from './http.parser.js';
export { DefaultHttpParser } from './http.parser.js';
export type { IdParser } from './id.parser.js';
export { DefaultIdParser } from './id.parser.js';
export type { NameParser } from './name.parser.js';
export { DefaultNameParser } from './name.parser.js';
export type { OriginParser } from './origin.parser.js';
export { DefaultOriginParser } from './origin.parser.js';
export { EnhancedReadableSpan } from './super.span.js';
export { hrt, toText as str, ip, toNumber as num } from './utility.js';
export type {
  AWS,
  Request,
  Response,
  Log,
  Link,
  Service,
  HTTP,
  Cause,
  Exception,
  Stack,
  SQL,
  XrayTraceDataSegmentDocument,
} from './xray.document.js';
export { default as XraySpanExporter } from './xray.exporter.js';

export type Scalar = string | number | boolean;

export interface Options {
  name?: string;
  retries: number | string;
}

export type Level = "mid" | "high";

export function label(level: "mid" | "high"): string {
  return level;
}

export function scale(value: number, unit: string, factor?: number): number | undefined {
  return value * 2;
}

export function wrap<T extends object, U = string>(value: T): { value: T } {
  return { value };
}

export class Greeter implements Named {
  protected greet(name: string): string {
    return name;
  }
}

export interface Named {
  greet(name: string): string;
}

export class Base0 {
  ping(): string {
    return "pong";
  }
}

export abstract class Derived {
  abstract run(): string;
}

export interface Runnable {
  run(): string;
}

export enum Mode {
  Slow = 5,
  Medium,
}
