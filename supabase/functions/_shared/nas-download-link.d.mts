export declare const NOTE_COMPONENTS: Readonly<
  Record<"core" | "sheet" | "check", { order: string; code: string; label: string }>
>;
export declare function isNoteComponent(code: string): code is "core" | "sheet" | "check";
export declare function componentFilename(productTitle: string | null | undefined, artifactCode: string): string;
export declare function encodeFilename(filename: string): string;
export declare function md5InputFor(input: {
  expires: number;
  uri: string;
  encodedName: string;
  secret: string;
}): string;
export declare function toBase64Url(bytes: ArrayBuffer | Uint8Array): string;
export declare function buildNasDownloadUrl(options: {
  baseUrl: string;
  secret: string;
  storageKey: string;
  filename: string;
  nowSeconds: number;
  ttlSeconds: number;
  md5: (input: string) => Promise<ArrayBuffer | Uint8Array>;
}): Promise<{ url: string; expires: number }>;
