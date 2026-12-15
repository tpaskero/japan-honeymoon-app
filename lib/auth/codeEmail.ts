/** The sign-in email the app sends itself, so it doesn't depend on Supabase's templates. */
export function codeEmail(code: string): { subject: string; text: string; html: string } {
  const half = Math.ceil(code.length / 2);
  const spaced = `${code.slice(0, half)} ${code.slice(half)}`;
  return {
    subject: `${spaced} is your Honeymoon code`,
    text: `Your Honeymoon sign-in code is ${spaced}.\n\nIt works for one hour. If you didn't ask for it, you can ignore this email.`,
    html: `<div style="font-family:-apple-system,Segoe UI,sans-serif;max-width:420px;margin:0 auto;padding:24px;text-align:center">
<div style="display:inline-block;writing-mode:vertical-rl;padding:10px 6px;background:#f8f0e2;color:#16213a;border:1.5px solid #c8361d;font-family:serif;font-size:18px;font-weight:700">日本</div>
<h1 style="font-size:20px;margin:8px 0">Your Honeymoon code</h1>
<p style="font-size:34px;font-weight:700;letter-spacing:.15em;white-space:nowrap;margin:16px 0;font-variant-numeric:tabular-nums">${spaced}</p>
<p style="color:#6e6e73;font-size:14px">It works for one hour. If you didn't ask for it, you can ignore this email.</p></div>`,
  };
}
