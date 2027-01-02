# Cinematic experiments

Run `npm run dev -- --config experiments/vite.config.ts` from the repository root and open [the private comparison page](http://127.0.0.1:4174/experiments). The experiment server binds to loopback. The standard portfolio build has its own entry point and configuration.

| Direction | Experience | Required assets | Performance considerations |
| --- | --- | --- | --- |
| [The Engineer](http://127.0.0.1:4174/experiments/engineer) | A typographic entrance and a directionally lit portrait lead into selected work. Desktop scroll adds portrait depth. Mobile gives the portrait its own space above the introduction. | Existing personal photograph, plus the three shared project renders below the hero. | The portrait is 87 KB and loads first. Project artwork is lazy-loaded. GSAP handles the entrance and ScrollTrigger handles the desktop transition. |
| [The World Builder](http://127.0.0.1:4174/experiments/world-builder) | A linear walk through CalmTrade, RealityFit and First Face. The viewport moves through each world with scroll-linked framing and a changing light wash. Mobile gives artwork and copy separate space. Exhibit links support direct navigation. | CalmTrade and First Face miniature WebPs and the Blender-rendered RealityFit room, about 554 KB combined. | The first image loads eagerly and later images can load near the viewport. The camera effect moves rendered artwork with CSS transforms and ScrollTrigger. It works without a WebGL context or a source-model download. |
| [The Product Lab](http://127.0.0.1:4174/experiments/product-lab) | Connect a virtual wearable, then change the heart rate. The number, waveform spacing and indicator respond together. Disconnecting returns the workbench to its idle state. | SVG and CSS geometry with the existing CalmTrade concept as context. The demo uses synthetic data. | No hero image and no GSAP dependency on this route. The SVG updates when the visitor changes the rate. The indicator uses a CSS pulse that respects reduced motion. |

The optimized experiment build emits about 53 KB of shared JavaScript and 3 KB of CSS, gzipped. Engineer and World Builder each add about 1 KB for their page and share a 45 KB animation chunk. Product Lab adds about 2 KB for its page. Figures describe build outputs before images and do not estimate speed on a particular network or device.

The World Builder uses a simulated camera over existing renders. A future version with an orbiting camera, occlusion or real-time scene lighting would require source geometry or layered exports. This prototype uses the available flattened assets.

For a general portfolio audience, advance **The Engineer**. It communicates the role immediately and reaches project evidence in one gesture. The World Builder is the strongest direction for an exhibition centered on project storytelling. The Product Lab makes the strongest case for hands-on engineering, with CalmTrade as its entry point.

Checked desktop at 1440 × 900 and mobile at 390 × 844 in Chrome. Verified viewport fit, artwork loading, device connection and disconnection, keyboard adjustment of the simulated heart rate, exhibit anchors, and reduced-motion behavior. These are Chromium checks with emulated mobile dimensions. The standard portfolio build and isolated experiment build both compile.
