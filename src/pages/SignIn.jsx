import { useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthFrame from '../components/AuthFrame.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function SignIn() {
  const { signIn, serviceError } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signIn(form.email.trim(), form.password);
      navigate(location.state?.from?.pathname || '/profile', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthFrame
      eyebrow="WELCOME BACK"
      title={<>Good to have <span>you back.</span></>}
      description="Sign in to pick up where you left off."
    >
      {serviceError && <p className="auth-alert" role="alert">{serviceError}</p>}
      <form className="auth-form" onSubmit={submit}>
        <label htmlFor="sign-in-email">Email address</label>
        <input id="sign-in-email" name="email" type="email" autoComplete="email" maxLength={254} required autoFocus placeholder="you@example.com" value={form.email} onChange={updateField} />
        <label htmlFor="sign-in-password">Password</label>
        <div className="password-field">
          <input id="sign-in-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" maxLength={128} required placeholder="Your password" value={form.password} onChange={updateField} />
          <button type="button" className="password-toggle" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
        </div>
        {error && <p className="auth-alert" role="alert">{error}</p>}
        <button className="button button-lime auth-submit" type="submit" disabled={submitting}>{submitting ? 'Signing you in…' : 'Sign in'} {!submitting && <ArrowRight size={17} />}</button>
      </form>
      <p className="auth-switch">New to Dashora? <Link to="/register">Create an account</Link></p>
    </AuthFrame>
  );
}
