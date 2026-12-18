'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Info } from 'lucide-react';

export default function FormDone({ status, sentTitle, sentText, hint, onReset }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => { ref.current?.focus(); }, []);
  const sent = status === 'sent';
  return (
    <motion.div ref={ref} tabIndex={-1} className="form-done" initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }}>
      <div className={`mark${sent ? ' ok' : ''}`}>{sent ? <Check aria-hidden="true" /> : <Info aria-hidden="true" />}</div>
      <h3>{sent ? sentTitle : 'Not sent'}</h3>
      <p>{sent ? sentText : `Online forms are not switched on yet, so your details were not sent anywhere. To reach FulSecure now, ${hint}.`}</p>
      <button type="button" className="btn btn-line" onClick={onReset}>Start again</button>
    </motion.div>
  );
}
