"use server";

import { FIRST_SALE_CERTIFICATE, ukDay } from "./certificate-defs";
import { issueCertificate, verificationEnabled } from "./certificate-token";
import { canIssueCertificates } from "./certificate-issuers";
import { requestOrigin } from "./request-origin";
import { validatePersonName } from "./person-name";

export type IssueResult =
  | { ok: true; name: string; day: string; certId: string; url: string; imageUrl: string; phone: string | null; firstName: string }
  | { ok: false; error: string; field?: "name" | "day" | "phone" };

/** UK mobile or international number -> digits with country code (for wa.me), or null if not a phone number. */
function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "");
  if (!digits) return null;
  let d = digits.startsWith("+") ? digits.slice(1) : digits.startsWith("00") ? digits.slice(2) : digits;
  if (d.startsWith("0")) d = "44" + d.slice(1); // UK number typed the local way: 07700 900123
  return /^\d{10,15}$/.test(d) ? d : null;
}

/** Jakub issues a First Sale certificate and gets a link to send to the member's phone. */
export async function issueFirstSaleCertificate(_prev: IssueResult | null, form: FormData): Promise<IssueResult> {
  if (!(await canIssueCertificates())) return { ok: false, error: "Only Jakub can issue certificates." };
  if (!verificationEnabled()) return { ok: false, error: "Certificates can't be signed yet: CERTIFICATE_SECRET isn't set on this server." };

  const name = validatePersonName(form.get("name"));
  if (!name.ok) return { ok: false, error: name.error.replace(/^Your name/, "The name").replace("Enter your name.", "Enter the member's full name."), field: "name" };

  const day = String(form.get("day") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return { ok: false, error: "Choose the date of their first sale.", field: "day" };
  if (day > ukDay(new Date())) return { ok: false, error: "The date can't be in the future.", field: "day" };
  if (day < "2024-01-01") return { ok: false, error: "That date is too far back.", field: "day" };

  const rawPhone = String(form.get("phone") ?? "").trim();
  const phone = rawPhone ? normalisePhone(rawPhone) : null;
  if (rawPhone && !phone) return { ok: false, error: "That doesn't look like a mobile number. Leave it blank to just copy the link.", field: "phone" };

  // No member account behind it: the reference is derived from who and when, so re-issuing gives the same certificate.
  const issued = issueCertificate(FIRST_SALE_CERTIFICATE, name.name, day, `first-sale|${name.name.toLowerCase()}|${day}`);
  if (!issued.token) return { ok: false, error: "This certificate couldn't be signed." };
  const origin = await requestOrigin();
  return {
    ok: true,
    name: name.name,
    firstName: name.name.split(" ")[0],
    day,
    certId: issued.certId,
    url: `${origin}/verify/${issued.token}`,
    imageUrl: `${origin}/verify/${issued.token}/image`,
    phone,
  };
}
