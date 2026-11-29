import { FormEvent, useState } from 'react';
import { post, setCsrf } from '../lib/api';
import { Field } from '../components/ui';

export function Login({ onDone }: { onDone: () => void }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr('');
    try {
      const d = await post('auth/login', { username: u.trim().toLowerCase(), password: p });
      setCsrf(d.csrf);
      onDone();
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  };
  return (
    <div className="login">
      <form className="card" onSubmit={submit}>
        <div className="logo"><img src="logo.png" alt="ZAHH" /><h2>Management Portal</h2><div className="muted">Sign in to continue</div></div>
        <div className="form">
          {err && <div className="alert err">{err}</div>}
          <Field label="Username"><input className="input" autoComplete="username" autoCapitalize="none" value={u} onChange={(e) => setU(e.target.value)} required autoFocus /></Field>
          <Field label="Password"><input className="input" type="password" autoComplete="current-password" value={p} onChange={(e) => setP(e.target.value)} required /></Field>
          <button className="btn block lg" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </div>
      </form>
    </div>
  );
}
