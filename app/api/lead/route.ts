import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const TELEGRAM_API = "https://api.telegram.org";

type LeadBody = {
  name?: string;
  phone?: string;
  comment?: string;
  source?: string;
  pageUrl?: string;
  honeypot?: string;
  utm?: Record<string, string> | null;
  [key: string]: unknown;
};

import { telegramCurl } from "../../../lib/telegram-curl";

async function sendTelegram(text: string): Promise<{ ok: boolean; error?: string; analyticsDelivered?: boolean }> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { ok: false, error: "MISSING_ENV" };
  const payload = { chat_id: chatId, text, disable_web_page_preview: true };

  if (process.env.TELEGRAM_TRANSPORT === "socks") {
    try {
      const result = await telegramCurl({ token, method: "sendMessage", payload });
      if (result.ok) return { ok: true, analyticsDelivered: true };
      return { ok: false, error: `TELEGRAM_HTTP_${result.error_code || 500}` };
    } catch {
      return { ok: false, error: "NETWORK_ERROR" };
    }
  }

  try {
    const res = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok) {
      console.error("[lead] telegram http", res.status);
      return { ok: false, error: `TELEGRAM_HTTP_${res.status}` };
    }
    if (data?.ok !== true) return { ok: false, error: "TELEGRAM_API_ERROR" };
    return { ok: true, analyticsDelivered: true };
  } catch {
    return { ok: false, error: "NETWORK_ERROR" };
  }
}

function buildMessage(body: LeadBody, pageUrl: string): string {
  const name = String(body.name ?? "").trim() || "—";
  const phone = String(body.phone ?? "").trim() || "—";
  const source = String(body.source ?? "").trim();
  const comment = String(body.comment ?? "").trim();
  const utm = body.utm && typeof body.utm === "object" ? body.utm : {};
  const dateTime = new Date().toLocaleString("ru-RU", {
    timeZone: "Europe/Moscow",
    dateStyle: "short",
    timeStyle: "short",
  });

  const lines = [
    "🔥 Новая заявка с сайта Амадея",
    "",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
  ];
  if (source) lines.push(`Форма: ${source}`);
  if (pageUrl) lines.push(`Страница: ${pageUrl}`);
  if (comment) lines.push(`Комментарий: ${comment}`);
  const utmStr = Object.entries(utm)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .join(", ");
  if (utmStr) lines.push(`UTM: ${utmStr}`);
  lines.push(`Дата: ${dateTime}`);
  return lines.join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadBody;

    // honeypot — молча принимаем, ничего не шлём
    if (body.honeypot && String(body.honeypot).trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    const phone = String(body.phone ?? "").trim();
    const digits = phone.replace(/\D/g, "");
    if (typeof body.phone !== "string" || !/^\+?[\d\s()\-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, error: "PHONE_REQUIRED" },
        { status: 400 },
      );
    }

    if (body.privacy_agreement !== true) {
      return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
    }

    const pageUrl =
      String(body.pageUrl ?? "").trim() ||
      req.headers.get("referer") ||
      "";

    const result = await sendTelegram(buildMessage(body, pageUrl));
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error },
        { status: 500 },
      );
    }
    return NextResponse.json({ ok: true, analyticsAccepted: result.analyticsDelivered === true });
  } catch (error) {
    console.error("[lead] error", error);
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 },
    );
  }
}
