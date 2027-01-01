import { useState, type CSSProperties } from 'react';
import { Activity, Link2, Unlink2 } from 'lucide-react';

const samples = [[0,0],[9,0],[13,-4],[17,0],[22,0],[26,8],[30,-29],[34,14],[39,0],[48,0],[54,-7],[60,0],[72,0]];

export default function ProductLab() {
  const [connected, setConnected] = useState(false);
  const [tempo, setTempo] = useState(72);
  const interval = 60 / tempo;
  const cycleWidth = interval * 116;
  const trace = Array.from({ length: Math.ceil(600 / cycleWidth) + 1 }, (_, cycle) =>
    samples.map(([x, amplitude]) => `${(cycle * cycleWidth + x / 72 * cycleWidth).toFixed(1)},${72 + amplitude}`).join(' ')
  ).join(' ');

  return <main id="main" className="lab wrap">
    <div className="lab-intro">
      <p className="eyebrow">The Product Lab · CalmTrade study</p>
      <h1>Follow the<br />signal<span>.</span></h1>
      <p className="intro">Try a simulated wearable to see how a changing heartbeat becomes a live signal in an app.</p>
      <span className="simulation"><Activity size={15} aria-hidden="true" /> Simulation · No device or health data</span>
    </div>
    <section className="bench" aria-label="Simulated wearable workbench">
      <div className="bench-top">
        <div className="sensor" aria-hidden="true"><div className={connected ? 'sensor-core emitting' : 'sensor-core'} style={{ '--beat': `${interval}s` } as CSSProperties}><Activity size={32} /></div></div>
        <div className="device"><span className="eyebrow">Virtual wearable</span><strong role="status"><i data-connected={connected} />{connected ? 'Connected' : 'Disconnected'}</strong></div>
      </div>
      <div className="scope">
        <div className="scope-label"><span>Simulated pulse</span><output htmlFor="tempo" aria-label="Simulated beats per minute">{connected ? tempo : '—'} <small>BPM</small></output></div>
        <svg viewBox="0 0 520 144" preserveAspectRatio="none" aria-hidden="true">
          <defs><pattern id="scope-grid" width="26" height="24" patternUnits="userSpaceOnUse"><path d="M26 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".16" /></pattern></defs>
          <rect width="520" height="144" fill="url(#scope-grid)" />
          <polyline points={connected ? trace : '0,72 520,72'} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="bench-controls">
        <button type="button" onClick={() => setConnected(!connected)}>{connected ? <Unlink2 size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}{connected ? 'Disconnect' : 'Connect virtual wearable'}</button>
        {connected && <div className="tempo"><label htmlFor="tempo">Change heart rate <span>{tempo} BPM</span></label><input id="tempo" type="range" min="45" max="145" value={tempo} onChange={(event) => setTempo(event.currentTarget.valueAsNumber)} /></div>}
      </div>
    </section>
  </main>;
}
