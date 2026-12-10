import { useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthFrame from '../components/AuthFrame.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register, serviceError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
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
    if (form.password !== form.confirmPassword) {
      setError('Those passwords don’t match yet.');
      return;
    }
    if (
      form.password.length < 8
      || !/[a-z]/.test(form.password)
      || !/[A-Z]/.test(form.password)
      || !/\d/.test(form.password)
    ) {
      setError('Use at least 8 characters with an uppercase letter, a lowercase letter, and a number.');
      return;
    }

    setSubmitting(true);
    try {
      await register({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      navigate('/profile', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthFrame
      eyebrow="A LITTLE CLOSER"
      title={<>Good things start <span>here.</span></>}
      description="Create an account for a quicker, more personal Dashora."
    >
      {serviceError && <p className="auth-alert" role="alert">{serviceError}</p>}
      <form className="auth-form" onSubmit={submit}>
        <label htmlFor="register-name">Full name</label>
        <input id="register-name" name="name" autoComplete="name" minLength={2} maxLength={60} required placeholder="e.g. Aanya Sharma" value={form.name} onChange={updateField} />
        <label htmlFor="register-email">Email address</label>
        <input id="register-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" value={form.email} onChange={updateField} />
        <label htmlFor="register-password">Create a password</label>
        <div className="password-field">
          <input id="register-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" minLength={8} maxLength={128} required aria-describedby="password-hint" placeholder="At least 8 characters" value={form.password} onChange={updateField} />
          <button type="button" className="password-toggle" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
        </div>
        <p className="password-hint" id="password-hint">Include an uppercase letter, a lowercase letter, and a number.</p>
        <label htmlFor="register-confirm">Confirm password</label>
        <input id="register-confirm" name="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" maxLength={128} required placeholder="Type it once more" value={form.confirmPassword} onChange={updateField} />
        {error && <p className="auth-alert" role="alert">{error}</p>}
        <button className="button button-lime auth-submit" type="submit" disabled={submitting}>{submitting ? 'Creating your account…' : 'Create account'} {!submitting && <ArrowRight size={17} />}</button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/sign-in">Sign in</Link></p>
    </AuthFrame>
  );
}
