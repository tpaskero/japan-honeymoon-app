'use client';
import { useState, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { requestCode, verifyCode } from './actions';
import s from './login.module.css';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const linkFailed = useSearchParams().get('link') === 'expired';
  const [error, setError] = useState(linkFailed ? 'That sign-in link didn’t work here. Links only work in the browser where you asked for them, so request a code instead.' : '');
  const [pending, start] = useTransition();

  return step === 'email' ? (
    <form
      className={s.form}
      onSubmit={(e) => {
        e.preventDefault();
        setError('');
        start(async () => {
          await requestCode(email);
          setStep('code');
        });
      }}
    >
      {error && <p role="alert" className={s.error}>{error}</p>}
      <label className={s.label} htmlFor="email">Email</label>
      <input id="email" className={s.input} type="email" autoComplete="email" inputMode="email" required
        value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
      <button className={s.button} disabled={pending || !email}>{pending ? 'Sending…' : 'Email me a code'}</button>
    </form>
  ) : (
    <form
      className={s.form}
      onSubmit={(e) => {
        e.preventDefault();
        setError('');
        start(async () => {
          const r = await verifyCode(email, code);
          if (r && !r.ok) setError('That code didn’t work. Check it, or send a new one.');
        });
      }}
    >
      <p className={s.note}>If {email} is on the trip, a sign-in code is on its way. Codes last an hour.</p>
      <label className={s.label} htmlFor="code">Code</label>
      <input id="code" className={`${s.input} ${s.code}`} inputMode="numeric" autoComplete="one-time-code"
        pattern="[0-9 ]*" maxLength={12} required autoFocus value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code from the email" />
      {error && <p role="alert" className={s.error}>{error}</p>}
      <button className={s.button} disabled={pending || code.replace(/\s/g, '').length < 6}>{pending ? 'Checking…' : 'Sign in'}</button>
      <button type="button" className={s.link} onClick={() => { setStep('email'); setCode(''); setError(''); }}>Use a different email</button>
    </form>
  );
}
