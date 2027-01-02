const toolkit = [
  {
    tools: 'CoreBluetooth, Polar SDK, HealthKit, Socket.IO, StoreKit',
    challenge: 'Keeping live sensor data, wellness context and trading state separate when a connection drops.',
    label: 'CalmTrade engineering',
    href: '#project/calmtrade/engineering',
  },
  {
    tools: 'Swift, UIKit, REST APIs, Firebase',
    challenge: 'Coordinating casting, fittings and the running order across show roles.',
    label: 'First Face engineering',
    href: '#project/first-face/engineering',
  },
  {
    tools: 'ARKit, RealityKit, Core Data',
    challenge: 'Reopening captured room geometry after the original camera session ends.',
    label: 'RealityFit room study',
    href: '#roomLab',
  },
  {
    tools: 'AVFoundation, Vision',
    challenge: 'Using audio and motion to identify candidate highlights in a match recording.',
    label: 'PicklerPro prototype',
    href: '#picklerpro',
  },
];

export default function StoryCareer() {
  return (
    <section className="career" id="about" aria-labelledby="career-title">
      <div className="career-top">
        <h2 id="career-title">HOW I<br />GOT HERE.</h2>
        <p>I’ve worked in native iOS since 2022. I’m now adding product management to that engineering experience.</p>
      </div>
      <ol className="career-entries-story">
        <li>
          <p className="career-period">Jun 2022 – Jun 2025</p>
          <div>
            <h3>Amin Softtech LLP</h3>
            <p>iOS developer. Shipped native applications across social, education, fitness and utility products.</p>
          </div>
        </li>
        <li>
          <p className="career-period">Aug 2025 – Apr 2026</p>
          <div>
            <h3>smartData Enterprises</h3>
            <p>iOS developer, Associate Level 3. Connected products, real-time systems and subscription flows.</p>
            <a href="#project/calmtrade">CalmTrade ↗</a>
          </div>
        </li>
        <li>
          <p className="career-period">Independent work</p>
          <div>
            <h3>Freelance &amp; product exploration</h3>
            <p>Native iOS client work, RealityFit, PicklerPro and product management study.</p>
            <a href="#realityfit">RealityFit ↓</a> <a href="#picklerpro">PicklerPro ↓</a>
          </div>
        </li>
      </ol>
      <div className="story-toolkit" id="toolkit">
        <div>
          <h3>Technical toolkit</h3>
          <p>Currently learning SwiftUI.</p>
        </div>
        <dl>
          {toolkit.map(({ tools, challenge, label, href }) => (
            <div key={label}>
              <dt>{tools}</dt>
              <dd>{challenge}<br /><a href={href}>{label} <span aria-hidden="true">↗</span></a></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
