import 'server-only';
import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';
import { codeEmail } from './codeEmail';
import type { SendFn } from './code';

/** True when the app can mail codes itself (SMTP_USER and SMTP_PASS set in Vercel). */
export function canSendOwnCode(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS && (process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY));
}

/** Gets a one-time code from Supabase without Supabase emailing anything, then mails it through Gmail. */
export const sendOwnCode: SendFn = async ({ email }) => {
  const url = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL)!;
  const secret = (process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY)!;
  const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  if (error || !data.properties?.email_otp) return { error: error ?? new Error('no code') };

  const mail = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  const m = codeEmail(data.properties.email_otp);
  await mail.sendMail({ from: `Honeymoon <${process.env.SMTP_USER}>`, to: email, ...m });
  return { error: null };
};
