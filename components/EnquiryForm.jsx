'use client';

import { useId, useState } from 'react';
import Field from './Field';
import FormDone from './FormDone';
import TrapField from './TrapField';
import { RULES, submitForm } from '@/lib/forms';

const EMPTY = { name: '', mobile: '', city: '', email: '', cover: '', message: '', trap: '', consent: false };

export default function EnquiryForm({
  endpoint, hint, coverNames,
  id = 'enquiry', heading = 'Get a free quote',
  intro = 'Tell us what you need. A FulSecure advisor will call you within one working day.',
  product = '', oneCol = false,
}) {
  const uid = useId();
  const [v, setV] = useState({ ...EMPTY, cover: product });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | preview | error

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!v.name.trim()) er.name = 'Enter your name.';
    if (!RULES.mobile(v.mobile)) er.mobile = 'Enter a 10-digit mobile number.';
    if (!v.city.trim()) er.city = 'Enter your city.';
    if (v.email.trim() && !RULES.email(v.email.trim())) er.email = 'Enter a valid email address, or leave this blank.';
    if (!v.cover) er.cover = 'Choose a cover.';
    if (!v.consent) er.consent = 'Tick this box so an advisor can contact you.';
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    const data = { Form: 'Customer enquiry', Name: v.name.trim(), Mobile: v.mobile.trim(), City: v.city.trim(), Email: v.email.trim(), Cover: v.cover, Message: v.message.trim(), Page: window.location.pathname, Trap: v.trap };
    const result = await submitForm(endpoint, data);
    if (result !== 'error') setV({ ...EMPTY, cover: product });
    setStatus(result);
  };

  const f = (k) => ({ id: `${uid}-${k}`, value: v[k], onChange: set(k), 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <div className={`form-panel${oneCol ? ' one-col' : ''}`} id={id}>
      {status === 'sent' || status === 'preview' ? (
        <FormDone status={status} hint={hint} sentTitle="Request sent" sentText="Thank you. A FulSecure advisor will call you within one working day." onReset={() => setStatus('idle')} />
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <h2>{heading}</h2>
          <p className="intro">{intro}</p>
          <div className="fgrid">
            <Field id={`${uid}-name`} label="Full name" error={errors.name} full>
              <input {...f('name')} autoComplete="name" />
            </Field>
            <Field id={`${uid}-mobile`} label="Mobile number" error={errors.mobile}>
              <input {...f('mobile')} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" />
            </Field>
            <Field id={`${uid}-city`} label="City" error={errors.city}>
              <input {...f('city')} autoComplete="address-level2" />
            </Field>
            <Field id={`${uid}-email`} label="Email" optional error={errors.email} full>
              <input {...f('email')} type="email" autoComplete="email" />
            </Field>
            <Field id={`${uid}-cover`} label="What do you need?" error={errors.cover} full>
              <select {...f('cover')}>
                <option value="">Choose a cover</option>
                {Object.entries(coverNames).map(([group, names]) => (
                  <optgroup key={group} label={group}>
                    {names.map((n) => <option key={n}>{n}</option>)}
                  </optgroup>
                ))}
                <optgroup label="Other">
                  <option>Help with a claim</option>
                  <option>Review my existing policies</option>
                  <option>Something else</option>
                </optgroup>
              </select>
            </Field>
            <Field id={`${uid}-message`} label="Anything we should know?" optional full>
              <textarea {...f('message')} rows={3} />
            </Field>
          </div>
          <TrapField value={v.trap} onChange={set('trap')} />
          <label className={`consent${errors.consent ? ' invalid' : ''}`}>
            <input type="checkbox" id={`${uid}-consent`} checked={v.consent} onChange={set('consent')} />
            <span>I agree that FulSecure Insurance Brokers may contact me by call, SMS, WhatsApp or email about my enquiry, even if my number is on the DND registry.</span>
          </label>
          <button className="btn btn-primary btn-block" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Request a call back'}
          </button>
          <p className="form-status" role="status" aria-live="polite">
            {status === 'error'
              ? `This could not be sent. Check your connection and try again, or ${hint}.`
              : Object.keys(errors).some((k) => errors[k]) ? 'Some details need fixing before this can be sent.' : ''}
          </p>
        </form>
      )}
    </div>
  );
}
