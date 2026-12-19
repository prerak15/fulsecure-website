'use client';

import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Field from './Field';
import FormDone from './FormDone';
import TrapField from './TrapField';
import { RULES, submitForm } from '@/lib/forms';

const STATES = ['Punjab', 'Haryana', 'Himachal Pradesh', 'Chandigarh', 'Delhi', 'Jammu and Kashmir', 'Rajasthan', 'Uttar Pradesh', 'Uttarakhand',
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'West Bengal', 'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep'];
const QUALS = ['Class 10', 'Class 12', 'Graduate', 'Postgraduate', 'Professional degree'];
const OCCS = ['Shopkeeper or retailer', 'Homemaker', 'Salaried professional', 'Self-employed or business owner', 'Financial advisor or consultant', 'Retired', 'College student', 'Insurance agent', 'Other'];
const EXPS = ['None', 'Less than 1 year', '1 to 3 years', 'More than 3 years'];
const LINES = ['General insurance (motor, health, travel, home)', 'Life insurance', 'Both', 'Not sure yet'];
const APPTS = ['No', 'Yes, with an insurer', 'Yes, with a broker or other intermediary'];

const STEPS = ['About you', 'Your background', 'Review and confirm'];
const EMPTY = { name: '', mobile: '', email: '', city: '', state: '', pin: '', qual: '', occ: '', exp: '', line: '', appt: '', ref: '', message: '', trap: '', eligible: false, consent: false };

const LABELS = {
  name: 'Name', mobile: 'Mobile', email: 'Email', city: 'City', state: 'State', pin: 'PIN code', qual: 'Qualification', occ: 'Occupation',
  exp: 'Experience', line: 'Wants to sell', appt: 'Existing appointment', ref: 'Referred by', message: 'Message',
};

function check(step, v) {
  const er = {};
  if (step === 0) {
    if (!v.name.trim()) er.name = 'Enter your full name.';
    if (!RULES.mobile(v.mobile)) er.mobile = 'Enter a 10-digit mobile number.';
    if (!RULES.email(v.email.trim())) er.email = 'Enter a valid email address.';
    if (!v.city.trim()) er.city = 'Enter your city or town.';
    if (!v.state) er.state = 'Choose your state.';
    if (v.pin.trim() && !RULES.pin(v.pin.trim())) er.pin = 'Enter a 6-digit PIN code, or leave this blank.';
  }
  if (step === 1) {
    if (!v.qual) er.qual = 'Choose your highest qualification.';
    if (!v.occ) er.occ = 'Choose your occupation.';
    if (!v.exp) er.exp = 'Choose your experience.';
    if (!v.line) er.line = 'Choose what you want to sell.';
    if (!v.appt) er.appt = 'Choose one.';
  }
  if (step === 2) {
    if (!v.eligible) er.eligible = 'You must be 18 or older and have passed Class 10 to become a POSP.';
    if (!v.consent) er.consent = 'Tick this box so our partner team can contact you.';
  }
  return er;
}

export default function PospForm({ endpoint, hint }) {
  const uid = useId();
  const top = useRef(null);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };
  const f = (k) => ({ id: `${uid}-${k}`, value: v[k], onChange: set(k), 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined });
  const opts = (placeholder, list) => [<option key="" value="">{placeholder}</option>, ...list.map((o) => <option key={o}>{o}</option>)];

  const go = (to) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    setErrors({});
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }));
  };

  const next = async (e) => {
    e.preventDefault();
    const er = check(step, v);
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) { document.getElementById(`${uid}-${first}`)?.focus(); return; }
    if (step < 2) { go(step + 1); return; }
    setStatus('sending');
    const data = { Form: 'POSP registration', Page: window.location.pathname, Trap: v.trap };
    for (const k of Object.keys(LABELS)) if (v[k].trim()) data[LABELS[k]] = v[k].trim();
    data.Eligibility = 'Confirmed';
    const result = await submitForm(endpoint, data);
    if (result !== 'error') setV(EMPTY);
    setStatus(result);
  };

  if (status === 'sent' || status === 'preview') {
    return (
      <div className="form-panel" id="register">
        <FormDone status={status} hint={hint} sentTitle="Registration submitted" sentText="Thank you. Our partner team will call you within 2 working days. Keep your PAN, Aadhaar and qualification certificate ready." onReset={() => { setStatus('idle'); go(0); }} />
      </div>
    );
  }

  const slide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, x: 24 * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 * dir } };

  return (
    <div className="form-panel" id="register" ref={top}>
      <h2>POSP registration</h2>
      <p className="intro">Three short steps. Fields marked optional can be skipped.</p>
      <div className="progress" aria-label={`Step ${step + 1} of 3: ${STEPS[step]}`}>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s} className={i === step ? 'now' : undefined} aria-current={i === step ? 'step' : undefined}>
              <span className="bar"><motion.i initial={false} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: reduce ? 0 : 0.35 }} /></span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={next} noValidate>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} transition={{ duration: 0.2 }} {...slide}>
            {step === 0 && (
              <div className="fgrid">
                <Field id={`${uid}-name`} label="Full name, as on PAN card" error={errors.name} full><input {...f('name')} autoComplete="name" /></Field>
                <Field id={`${uid}-mobile`} label="Mobile number" error={errors.mobile}><input {...f('mobile')} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" /></Field>
                <Field id={`${uid}-email`} label="Email" error={errors.email}><input {...f('email')} type="email" autoComplete="email" /></Field>
                <Field id={`${uid}-city`} label="City or town" error={errors.city}><input {...f('city')} autoComplete="address-level2" /></Field>
                <Field id={`${uid}-state`} label="State" error={errors.state}><select {...f('state')}>{opts('Choose your state', STATES)}</select></Field>
                <Field id={`${uid}-pin`} label="PIN code" optional error={errors.pin}><input {...f('pin')} inputMode="numeric" maxLength={6} autoComplete="postal-code" /></Field>
              </div>
            )}
            {step === 1 && (
              <div className="fgrid">
                <Field id={`${uid}-qual`} label="Highest qualification" error={errors.qual}><select {...f('qual')}>{opts('Choose qualification', QUALS)}</select></Field>
                <Field id={`${uid}-occ`} label="Current occupation" error={errors.occ}><select {...f('occ')}>{opts('Choose occupation', OCCS)}</select></Field>
                <Field id={`${uid}-exp`} label="Insurance sales experience" error={errors.exp}><select {...f('exp')}>{opts('Choose experience', EXPS)}</select></Field>
                <Field id={`${uid}-line`} label="I want to sell" error={errors.line}><select {...f('line')}>{opts('Choose a category', LINES)}</select></Field>
                <Field id={`${uid}-appt`} label="Are you currently a POSP or agent with any insurer or intermediary?" error={errors.appt} full><select {...f('appt')}>{opts('Choose one', APPTS)}</select></Field>
                <Field id={`${uid}-ref`} label="Referred by" optional full><input {...f('ref')} /></Field>
                <Field id={`${uid}-message`} label="Anything you want us to know?" optional full><textarea {...f('message')} rows={3} /></Field>
              </div>
            )}
            {step === 2 && (
              <div>
                <dl className="review">
                  {Object.keys(LABELS).filter((k) => v[k].trim()).map((k) => (
                    <div key={k} style={{ display: 'contents' }}><dt>{LABELS[k]}</dt><dd>{v[k]}</dd></div>
                  ))}
                </dl>
                <label className={`consent${errors.eligible ? ' invalid' : ''}`}>
                  <input type="checkbox" id={`${uid}-eligible`} checked={v.eligible} onChange={set('eligible')} />
                  <span>I am at least 18 years old and have passed Class 10.</span>
                </label>
                <label className={`consent${errors.consent ? ' invalid' : ''}`} style={{ marginTop: -4 }}>
                  <input type="checkbox" id={`${uid}-consent`} checked={v.consent} onChange={set('consent')} />
                  <span>I agree that FulSecure Insurance Brokers may contact me by call, SMS, WhatsApp or email about the POSP programme. I understand appointment depends on eligibility, training, examination, insurer empanelment and IRDAI rules.</span>
                </label>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <TrapField value={v.trap} onChange={set('trap')} />
        <div className="step-actions">
          {step > 0 && <button type="button" className="btn btn-line" onClick={() => go(step - 1)}>Back</button>}
          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {step < 2 ? 'Continue' : status === 'sending' ? 'Submitting…' : 'Submit registration'}
          </button>
        </div>
        <p className="form-status" role="status" aria-live="polite">
          {status === 'error'
            ? `This could not be sent. Check your connection and try again, or ${hint}.`
            : Object.values(errors).some(Boolean) ? (errors.eligible || errors.consent || 'Some details need fixing before you continue.') : ''}
        </p>
      </form>
    </div>
  );
}
