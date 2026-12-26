import { useState } from 'react';
import ArabicVoiceNote from './ArabicVoiceNote';
import { Choices, Exhibit } from './ExhibitControls';

const session = [
  { label: 'Before order', time: '09:31', pulse: 71, price: 99.7, journal: 'Started a session and checked the plan.' },
  { label: 'Order entered', time: '09:32', pulse: 77, price: 100.3, journal: 'Placed a sample order and marked the moment.' },
  { label: 'Price moved', time: '09:33', pulse: 88, price: 99.9, journal: 'Noted a change in price and how it felt.' },
  { label: 'Journal review', time: '09:34', pulse: 75, price: 100.1, journal: 'Reviewed the signals alongside the order.' },
];

const x = (index: number) => 13 + index * 98;
const priceY = (price: number) => 48 - (price - 99.5) * 43;
const pulseY = (pulse: number) => 106 - (pulse - 65) * 1.68;

export function CalmTradeExhibit() {
  const [position, setPosition] = useState(1);
  const moment = session[position];

  return (
    <Exhibit title="Read the trading session" note="Concept simulation · Fictional biometric and trading data">
      <div className="session-legend"><span>Sample price</span><span>Sample heart rate</span></div>
      <svg className="session-traces" viewBox="0 0 320 116" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="trace-rule" d="M13 50H307 M13 109H307" />
        <polyline className="price-trace" points={session.map((item, i) => `${x(i)},${priceY(item.price)}`).join(' ')} />
        <polyline className="pulse-trace" points={session.map((item, i) => `${x(i)},${pulseY(item.pulse)}`).join(' ')} />
        <line className="trace-cursor" x1={x(position)} x2={x(position)} y1="3" y2="111" />
        <circle className="price-trace trace-point" cx={x(position)} cy={priceY(moment.price)} r="3.5" />
        <circle className="pulse-trace trace-point" cx={x(position)} cy={pulseY(moment.pulse)} r="3.5" />
      </svg>
      <label className="session-scrub">
        <span>Scrub the sample session</span>
        <input type="range" min="0" max={session.length - 1} value={position}
          aria-valuetext={`${moment.time}, ${moment.label}`} onChange={event => setPosition(Number(event.target.value))} />
      </label>
      <div className="session-reading" aria-live="polite">
        <p><strong>{moment.time} · {moment.label}</strong><span>{moment.price.toFixed(2)} sample price · {moment.pulse} bpm</span></p>
        <p>{moment.journal}</p>
      </div>
    </Exhibit>
  );
}

const stages = ['Casting', 'Fittings', 'Look order', 'Show Control'] as const;

const show = {
  Casting: { time: '10:00', title: 'Model selected', cue: 'Mark the model “Yes” to carry that record into fittings.' },
  Fittings: { time: '13:30', title: 'Look assigned', cue: 'Attach the fitting note to the same model and look. In this sample the coat sleeve needs an adjustment.' },
  'Look order': { time: '17:00', title: 'Look 04 queued', cue: 'Move the fitted look into the running order and check time for the next change.' },
  'Show Control': { time: '18:10', title: 'Look 04 called', cue: 'Follow the running order as the crew cues the model’s exit.' },
};

export function FirstFaceExhibit() {
  const [stage, setStage] = useState<(typeof stages)[number]>('Casting');
  const item = show[stage];

  return (
    <Exhibit title="Follow one look" note="Concept simulation · Fictional runway production">
      <Choices label="Fashion production stages" values={stages} selected={stage} onSelect={setStage} />
      <div className="runway-sheet" aria-live="polite">
        <div className="runway-time"><span>{item.time}</span><span>LOOK 04</span></div>
        <div><h3>{item.title}</h3><p>{item.cue}</p></div>
      </div>
      <ol className="runway-track" aria-label="Production progression">
        {stages.map(label => <li key={label} className={stages.indexOf(label) <= stages.indexOf(stage) ? 'runway-reached' : undefined} aria-current={label === stage ? 'step' : undefined}>{label}</li>)}
      </ol>
    </Exhibit>
  );
}

const modes = ['Arabic chat', 'Voice note', 'Translation'] as const;
const arabicVoice = 'مرحبًا، هل يمكنك مساعدتي في كتابة رسالة قصيرة؟';
const arabicTranslation = 'هل يناسبك أن نلتقي غدًا؟';
const englishTranslation = 'Would it suit you to meet tomorrow?';

export function ChatAlifExhibit() {
  const [mode, setMode] = useState<(typeof modes)[number]>('Arabic chat');
  const [arabicFirst, setArabicFirst] = useState(false);

  return (
    <Exhibit title="Try a language sample" note="Concept simulation · Scripted conversation and synthetic voice">
      <Choices label="Language examples" values={modes} selected={mode} onSelect={setMode} />
      {mode === 'Arabic chat' && (
        <dl className="arabic-dialogue" lang="ar" dir="rtl">
          <div><dt>أنت</dt><dd>{arabicVoice}</dd></div>
          <div><dt>المساعد</dt><dd>بالتأكيد. لمن تريد إرسال الرسالة؟</dd></div>
        </dl>
      )}
      {mode === 'Voice note' && <ArabicVoiceNote transcript={arabicVoice} />}
      {mode === 'Translation' && (
        <>
          <div className="translation-pair" aria-live="polite">
            <p lang={arabicFirst ? 'ar' : 'en'} dir={arabicFirst ? 'rtl' : 'ltr'}>{arabicFirst ? arabicTranslation : englishTranslation}</p>
            <p lang={arabicFirst ? 'en' : 'ar'} dir={arabicFirst ? 'ltr' : 'rtl'}>{arabicFirst ? englishTranslation : arabicTranslation}</p>
          </div>
          <button type="button" className="exhibit-action" onClick={() => setArabicFirst(first => !first)}>
            Swap direction <span aria-hidden="true">⇄</span>
          </button>
        </>
      )}
    </Exhibit>
  );
}
