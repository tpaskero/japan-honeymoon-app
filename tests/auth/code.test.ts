import { requestCodeFor, verifyCodeFor } from '@/lib/auth/code';

const LIST = 'trent@example.com, lindsey@example.com';

test('stranger gets the same answer but no code is sent', async () => {
  const send = vi.fn();
  expect(await requestCodeFor('stranger@example.com', { send, allowList: LIST })).toEqual({ ok: true });
  expect(send).not.toHaveBeenCalled();
});

test('member gets a code with shouldCreateUser false', async () => {
  const send = vi.fn().mockResolvedValue({ error: null });
  await requestCodeFor(' Trent@Example.com', { send, allowList: LIST });
  expect(send).toHaveBeenCalledWith({ email: 'trent@example.com', options: { shouldCreateUser: false } });
});

test('a send error still gives the same answer', async () => {
  const send = vi.fn().mockResolvedValue({ error: { message: 'rate limited' } });
  expect(await requestCodeFor('trent@example.com', { send, allowList: LIST })).toEqual({ ok: true });
});

test('verify rejects strangers and malformed codes without calling Supabase', async () => {
  const verify = vi.fn();
  expect(await verifyCodeFor('stranger@example.com', '123456', { verify, allowList: LIST })).toEqual({ ok: false });
  expect(await verifyCodeFor('trent@example.com', '12ab', { verify, allowList: LIST })).toEqual({ ok: false });
  expect(verify).not.toHaveBeenCalled();
});

test('verify passes a trimmed 6-digit code as an email OTP', async () => {
  const verify = vi.fn().mockResolvedValue({ error: null });
  expect(await verifyCodeFor('trent@example.com', ' 123 456 ', { verify, allowList: LIST })).toEqual({ ok: true });
  expect(verify).toHaveBeenCalledWith({ email: 'trent@example.com', token: '123456', type: 'email' });
});

test('verify reports a wrong code', async () => {
  const verify = vi.fn().mockResolvedValue({ error: { message: 'Token has expired or is invalid' } });
  expect(await verifyCodeFor('trent@example.com', '000000', { verify, allowList: LIST })).toEqual({ ok: false });
});

test('verify accepts the 8-digit codes Supabase sends', async () => {
  const verify = vi.fn().mockResolvedValue({ error: null });
  expect(await verifyCodeFor('trent@example.com', '1234 5678', { verify, allowList: LIST })).toEqual({ ok: true });
  expect(verify).toHaveBeenCalledWith({ email: 'trent@example.com', token: '12345678', type: 'email' });
});
