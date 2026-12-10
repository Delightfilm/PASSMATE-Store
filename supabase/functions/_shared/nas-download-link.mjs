// NAS 다운로드 서버(nginx secure_link)용 서명 링크.
// nginx: secure_link $arg_md5,$arg_expires;
//        secure_link_md5 "$secure_link_expires$uri$arg_name <secret>";
// $arg_name 은 URL에 실린 그대로(퍼센트 인코딩 상태)로 서명에 들어간다.

export const NOTE_COMPONENTS = Object.freeze({
  core: { order: "01", code: "CORE", label: "핵심개념_요약노트" },
  sheet: { order: "02", code: "SHEET", label: "공식수치_한눈표" },
  check: { order: "03", code: "CHECK", label: "시험직전_체크리스트" },
});

const STORAGE_KEY_RE = /^issued\/[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+){2,4}\.pdf$/;

export function isNoteComponent(code) {
  return Object.prototype.hasOwnProperty.call(NOTE_COMPONENTS, code);
}

export function componentFilename(productTitle, artifactCode) {
  const component = NOTE_COMPONENTS[artifactCode];
  const subject = String(productTitle || "PASSMATE")
    .replace(/\s*핵심노트\s*$/u, "")
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/gu, "")
    .trim()
    .replace(/\s+/gu, "_")
    .slice(0, 60) || "PASSMATE";
  if (!component) return `PASSMATE_${subject}.pdf`;
  return `${component.order}_${component.code}_${subject}_${component.label}.pdf`;
}

// encodeURIComponent 가 남기는 !'()* 도 인코딩해 헤더 값에 안전하게 쓴다.
export function encodeFilename(filename) {
  return encodeURIComponent(filename).replace(
    /[!'()*]/g,
    (ch) => "%" + ch.charCodeAt(0).toString(16).toUpperCase()
  );
}

export function md5InputFor({ expires, uri, encodedName, secret }) {
  return `${expires}${uri}${encodedName} ${secret}`;
}

export function toBase64Url(bytes) {
  let binary = "";
  for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

/**
 * @param {{ baseUrl: string, secret: string, storageKey: string, filename: string,
 *           nowSeconds: number, ttlSeconds: number,
 *           md5: (input: string) => Promise<ArrayBuffer | Uint8Array> }} options
 */
export async function buildNasDownloadUrl(options) {
  const { baseUrl, secret, storageKey, filename, nowSeconds, ttlSeconds, md5 } = options;
  if (!/^https:\/\/[A-Za-z0-9.-]+$/.test(baseUrl)) {
    throw new Error("invalid NAS download base URL");
  }
  if (!secret || secret.length < 32) {
    throw new Error("NAS download secret is too short");
  }
  if (!STORAGE_KEY_RE.test(storageKey) || storageKey.includes("..")) {
    throw new Error("invalid storage key");
  }
  const expires = Math.floor(nowSeconds) + ttlSeconds;
  const uri = "/" + storageKey;
  const encodedName = encodeFilename(filename);
  const digest = await md5(md5InputFor({ expires, uri, encodedName, secret }));
  const signature = toBase64Url(digest);
  return {
    url: `${baseUrl}${uri}?md5=${signature}&expires=${expires}&name=${encodedName}`,
    expires,
  };
}
