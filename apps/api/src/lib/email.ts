import { env } from "../env.ts";
import { logger } from "../logger.ts";

/**
 * §4.2/§4.3: inquiry notification to Chirag + auto-reply to the client.
 * Uses Resend's plain HTTP API when RESEND_API_KEY + NOTIFY_EMAIL are set
 * (no SDK dep needed); otherwise logs a structured stub so the pipeline is
 * testable before credentials exist. Auto-reply copy is PLACEHOLDER until
 * Chirag supplies §5 wording.
 */
type Email = { to: string; subject: string; text: string };

async function send(email: Email): Promise<void> {
  if (!env.RESEND_API_KEY || !env.NOTIFY_EMAIL) {
    logger.info({ to: email.to, subject: email.subject }, "email stub (no RESEND_API_KEY)");
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Chirag Dawra <onboarding@resend.dev>`, // swap for verified domain sender at deploy
      to: email.to,
      subject: email.subject,
      text: email.text,
    }),
  });
  if (!res.ok) {
    logger.error({ status: res.status, to: email.to }, "email send failed");
  }
}

export async function sendInquiryEmails(inquiry: {
  name: string;
  email: string;
  company?: string | null;
  budget?: string | null;
  message: string;
}): Promise<void> {
  const tasks: Promise<void>[] = [];

  if (env.NOTIFY_EMAIL) {
    tasks.push(
      send({
        to: env.NOTIFY_EMAIL,
        subject: `New inquiry — ${inquiry.name}`,
        text: [
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          inquiry.company ? `Company: ${inquiry.company}` : null,
          inquiry.budget ? `Budget: ${inquiry.budget}` : null,
          "",
          inquiry.message,
        ]
          .filter((line): line is string => line !== null)
          .join("\n"),
      })
    );
  } else {
    logger.info({ from: inquiry.email }, "inquiry notification stub (no NOTIFY_EMAIL)");
  }

  tasks.push(
    send({
      to: inquiry.email,
      subject: "Thanks — I got your message",
      text: "[PLACEHOLDER: auto-reply copy + response-time promise — §5, Chirag's words]",
    })
  );

  // Email failures must never fail the inquiry itself.
  await Promise.allSettled(tasks);
}
