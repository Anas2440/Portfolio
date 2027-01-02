import { useState } from 'react';
import type { FormEvent } from 'react';

export default function InquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'local'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
      setStatus('local');
      return;
    }

    const fields = new URLSearchParams();
    new FormData(form).forEach((value, key) => fields.set(key, String(value)));
    setStatus('sending');

    try {
      const response = await fetch('/inquiry-received.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: fields,
      });
      if (!response.ok || !(await response.text()).includes('data-inquiry-received')) {
        throw new Error('Submission was not confirmed');
      }
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form name="inquiry" method="post" action="/inquiry-received.html" onSubmit={submit}>
      <input type="hidden" name="form-name" value="inquiry" />
      <p hidden><label>Leave this blank <input name="bot-field" /></label></p>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" required maxLength={120} />
      <label htmlFor="email">Your email</label>
      <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
      <label htmlFor="message">What are you working on?</label>
      <textarea id="message" name="message" required maxLength={5000} />
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send inquiry ↗'}</button>
      <small role="status">
        {status === 'sent' && 'Your inquiry was sent.'}
        {status === 'error' && 'Could not confirm delivery. Try again or use the email link.'}
        {status === 'local' && 'This local preview cannot send inquiries. You can use the email link.'}
      </small>
    </form>
  );
}
