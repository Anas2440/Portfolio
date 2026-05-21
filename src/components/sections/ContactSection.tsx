import React, { useId, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileDown, Globe, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import Reveal from '../Reveal';
import { profile } from '../../data/resumeData';
import resumePdf from '../../../AnasParekh.pdf';

const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', href: `tel:${profile.phone.replace(/\s+/g, '')}`, icon: Phone },
  { label: 'Website', href: profile.website, icon: Globe },
];

type FormState = 'idle' | 'loading' | 'success';

const ContactSection = () => {
  const id = useId();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState<FormState>('idle');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormState('loading');
    window.setTimeout(() => {
      setFormState('success');
      setForm({ name: '', email: '', message: '' });
    }, 700);
  };

  return (
    <section className="scene content-section contact-scene relative overflow-hidden py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <Reveal>
            <div className="scene-kicker">SCENE_07 / SIGNAL TRANSMISSION</div>
            <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] text-[#f7f1e4] md:text-6xl">
              Bring me a product problem.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/62">
              Realtime behavior, native interface feel, AI-assisted iteration, or release pressure.
              Open a channel with context.
            </p>

            <div className="mt-9 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08]">
              <div className="flex items-center gap-3 bg-[#05080e]/86 px-4 py-4 text-sm text-white/66">
                <MapPin className="h-4 w-4 text-[#8fd3ff]/80" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-3 bg-[#05080e]/86 px-4 py-4 text-sm text-white/66">
                <Mail className="h-4 w-4 text-[#8fd3ff]/80" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-3 bg-[#05080e]/86 px-4 py-4 text-sm text-white/66">
                <Phone className="h-4 w-4 text-[#8fd3ff]/80" />
                <span>{profile.phone}</span>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={resumePdf} download="AnasParekh.pdf" className="btn-primary justify-center" data-cameo-signal>
                <FileDown className="h-4 w-4" />
                Download dossier
              </a>
              <a href={`mailto:${profile.email}`} className="btn-secondary justify-center" data-cameo-signal>
                <Mail className="h-4 w-4" />
                Email directly
              </a>
            </div>

            <div className="mt-8 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex min-h-[44px] items-center justify-between bg-[#05080e]/82 px-4 py-3 transition-colors duration-200 hover:bg-white/[0.055]"
                  data-cameo-signal
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-white/58" />
                    <span className="text-sm font-medium text-white/70">{label}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/34" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="transmission-panel relative overflow-hidden border border-white/[0.1] bg-[#05080e]/88 p-5 sm:p-8">
              <div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-[#8fd3ff]/42 to-transparent" />

              {formState === 'success' ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center py-16 text-center">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/15">
                    <CheckCircle2 className="h-7 w-7 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold">Signal accepted.</h3>
                  <p className="mt-2 text-sm text-white/48">The channel is open. I’ll respond within 24 hours.</p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="mt-8 min-h-[44px] text-xs text-white/44 underline underline-offset-4 transition-colors duration-200 hover:text-white"
                  >
                    Send another signal
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-2 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <span className="text-xs font-semibold uppercase text-white/44">System channel</span>
                    <span className="text-xs font-semibold uppercase text-[#9de7b0]/76">secure context</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {(['name', 'email'] as const).map((field) => (
                      <div key={field} className="space-y-1.5">
                        <label htmlFor={`${id}-${field}`} className="text-xs font-semibold uppercase text-white/42">
                          {field === 'name' ? 'Operator' : 'Return channel'}
                        </label>
                        <input
                          id={`${id}-${field}`}
                          name={field}
                          type={field === 'email' ? 'email' : 'text'}
                          required
                          value={form[field]}
                          onChange={handleChange}
                          placeholder={field === 'name' ? 'Your name' : 'you@company.com'}
                          className="contact-input w-full px-4 py-3 text-sm text-white outline-none placeholder:text-white/25"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor={`${id}-message`} className="text-xs font-semibold uppercase text-white/42">
                      Product problem
                    </label>
                    <textarea
                      id={`${id}-message`}
                      name="message"
                      required
                      rows={7}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What is the system, where is it hard, and what needs to become operationally calm?"
                      className="contact-input w-full resize-none px-4 py-3 text-sm text-white outline-none placeholder:text-white/25"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#f7f1e4] py-3.5 text-[15px] font-semibold text-[#05080e] transition-all duration-200 hover:bg-white disabled:opacity-60"
                    data-cameo-signal
                  >
                    {formState === 'loading' ? (
                      <>
                        <span className="loading-spinner h-4 w-4 rounded-full border-2 border-black/30 border-t-black" />
                        Transmitting
                      </>
                    ) : (
                      <>
                        Send signal
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
