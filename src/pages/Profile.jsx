import { useEffect, useState } from 'react';
import { ArrowRight, LogOut, MapPin, ShieldCheck, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user.name, phone: user.phone, address: user.address });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setForm({ name: user.name, phone: user.phone, address: user.address });
  }, [user]);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setMessage('');
    setError('');
  };

  const save = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    setSaving(true);
    try {
      await updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
      setMessage('Your profile is up to date.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => {
    setError('');
    setSigningOut(true);
    try {
      await signOut();
      navigate('/', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
      setSigningOut(false);
    }
  };

  return (
    <main className="profile-page page-container">
      <div className="profile-heading"><span className="section-kicker">YOUR DASHORA</span><h1>Your <span>account.</span></h1><p>A few details make every visit feel a little more like yours.</p></div>
      <div className="profile-layout">
        <aside className="profile-summary">
          <div className="profile-avatar">{user.name.trim().charAt(0).toUpperCase()}</div>
          <span className="profile-summary-label">DASHORA CUSTOMER</span>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <div className="profile-security"><ShieldCheck size={17} /><span>Your account is signed in securely.</span></div>
          <button className="profile-logout" type="button" onClick={logout} disabled={signingOut}><LogOut size={16} />{signingOut ? 'Signing out…' : 'Sign out'}</button>
        </aside>
        <section className="profile-details">
          <div className="profile-section-title"><span><UserRound size={17} /></span><div><h2>Personal details</h2><p>Keep your contact and delivery details current.</p></div></div>
          <form className="auth-form profile-form" onSubmit={save}>
            <label htmlFor="profile-name">Full name</label>
            <input id="profile-name" name="name" autoComplete="name" minLength={2} maxLength={60} required value={form.name} onChange={updateField} />
            <label htmlFor="profile-email">Email address</label>
            <input id="profile-email" name="email" type="email" autoComplete="email" value={user.email} readOnly />
            <label htmlFor="profile-phone">Mobile number <span className="optional-label">Optional</span></label>
            <input id="profile-phone" name="phone" type="tel" autoComplete="tel" maxLength={24} placeholder="+91 98765 43210" value={form.phone} onChange={updateField} />
            <label htmlFor="profile-address">Delivery address <span className="optional-label">Optional</span></label>
            <textarea id="profile-address" name="address" autoComplete="street-address" rows="3" maxLength={240} placeholder="Flat / house, street, landmark, area..." value={form.address} onChange={updateField} />
            {error && <p className="auth-alert" role="alert">{error}</p>}
            {message && <p className="auth-success" role="status">{message}</p>}
            <button className="button button-lime auth-submit" type="submit" disabled={saving}>{saving ? 'Saving changes…' : 'Save changes'} {!saving && <ArrowRight size={17} />}</button>
          </form>
          <div className="profile-address-note"><MapPin size={16} /><span>Your saved address is for your convenience. The storefront checkout remains a demo.</span></div>
        </section>
      </div>
    </main>
  );
}
