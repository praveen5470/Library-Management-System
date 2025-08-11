import { useState } from 'react';
import Button from './Button.jsx';
import { api } from '../services/api.js';

export default function Form() {
  const [values, setValues] = useState({ name: '', email: '', company: '', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.name || values.name.trim().length < 2) nextErrors.name = 'Please enter your name';
    const emailRegex = /[^@\s]+@[^@\s]+\.[^@\s]+/;
    if (!values.email || !emailRegex.test(values.email)) nextErrors.email = 'Please enter a valid email';
    if (!values.consent) nextErrors.consent = 'Please accept the privacy policy';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    try {
      await api.post('/api/submit', {
        name: values.name,
        email: values.email,
        company: values.company,
        message: values.message,
        consent: true,
      });
      setStatus('success');
      setValues({ name: '', email: '', company: '', message: '', consent: false });
      setErrors({});
    } catch (err) {
      setStatus('error');
      if (err?.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    }
  };

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-secondary">Name</label>
        <input id="name" name="name" type="text" value={values.name} onChange={onChange} className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 ${errors.name ? 'border-red-400' : 'border-border'}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
        {errors.name && <p id="name-error" className="mt-1 text-xs text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-secondary">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={onChange} className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 ${errors.email ? 'border-red-400' : 'border-border'}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
        {errors.email && <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-secondary">Company (optional)</label>
        <input id="company" name="company" type="text" value={values.company} onChange={onChange} className="mt-1 block w-full rounded-md border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-secondary">Message (optional)</label>
        <textarea id="message" name="message" value={values.message} onChange={onChange} rows="4" className="mt-1 block w-full rounded-md border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" />
      </div>

      <div className="flex items-start gap-3">
        <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={onChange} className={`mt-1 h-4 w-4 rounded border ${errors.consent ? 'border-red-400' : 'border-border'} text-primary-600 focus:ring-primary-400`} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined} />
        <label htmlFor="consent" className="text-sm text-secondary">I agree to the privacy policy</label>
      </div>
      {errors.consent && <p id="consent-error" className="-mt-2 text-xs text-red-600">{errors.consent}</p>}

      <div className="pt-2 flex items-center gap-3">
        <Button type="submit" variant="primary">Submit</Button>
        <div id="form-status" className="text-sm text-muted" aria-live="polite">
          {status === 'submitting' && 'Submitting...'}
          {status === 'success' && 'Thanks! Your submission has been received.'}
          {status === 'error' && 'There was a problem submitting the form.'}
        </div>
      </div>
    </form>
  );
}