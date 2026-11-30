import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
// Pages that keep their old URL (SEO alternative B) live at that URL, not at /docs/<id>.
import OLD_URL_SLUGS from '../data/old-url-slugs.json';
const docUrl = (id) => OLD_URL_SLUGS[id] || `/docs/${id}`;

/* Page labels, as in the prototype NAV (template.html). */
import LABEL from '../components/v2/docLabels';
import styles from './index.module.css';

const FLOW = [
  ['nanoStream', 'Ingest', 'RTMP, SRT, WebRTC/WHIP or the browser'],
  ['nanoStudio', 'Produce', 'Key and brand the video in the cloud with nanoStudio Chroma'],
  ['nanoStream', 'Process', 'Adaptive bitrate, Live Processing, restreaming'],
  ['nanoStream', 'Deliver & play', 'Global CDN, MOQ with H5Live fallback, nanoStream Player'],
  ['nanoStream', 'Protect & measure', 'Playback tokens, Guardian, nanoStream Analytics'],
  ['nanoStream', 'Experience', 'AI Live Captions, On-Demand Recording, Multi-Camera, Live replay'],
];

const PATHS = [
  {to: '/docs/gs/quickstart', who: 'New to nanocosmos', title: 'Go live in five minutes', text: 'Create a free account in the Builder Hub and watch your first stream.', cta: 'Quickstart'},
  {to: '/docs/gs/first-stream', who: 'Developer', title: 'Integrate stream and player', text: 'Send from your encoder, embed the nanoStream Player, automate with the API.', cta: 'First integration'},
  {to: '/docs/tools/builder-hub', who: 'Builder Hub', title: 'Every tool in one place', text: 'Go live, add captions, recording, Multi-Camera, branding and analytics. No code needed.', cta: 'Builder Hub guide'},
  {to: '/docs/tools/which-tool', who: 'Existing customer', title: 'Find your way around', text: 'Your Dashboard stays. See what moved, what is new and where it lives now.', cta: 'What changed'},
];

const SECTIONS = [
  {core: 'nanoStream', title: 'Ingest & process', text: 'Get video into the platform and prepare it for every device.', ids: ['ingest/overview', 'ingest/encoders', 'process/abr', 'process/live-processing']},
  {core: 'nanoStream', title: 'Deliver & play', text: 'Global delivery and playback in every modern browser.', ids: ['play/technologies', 'play/latency', 'play/embed', 'play/delivery']},
  {core: 'nanoStream', title: 'Protect & measure', text: 'Decide who can watch, and see how every stream plays.', ids: ['protect/overview', 'protect/tokens', 'protect/guardian', 'analytics/overview', 'analytics/alerts']},
  {core: 'nanoStream', title: 'Experience', text: 'Captions, recording, camera switching and replay for your viewers.', ids: ['exp/captions', 'exp/recording', 'exp/multi-camera', 'exp/replay', 'exp/multi-player']},
  {core: 'nanoStudio', title: 'Production in the cloud', text: 'One green-screen feed in, many branded outputs out.', ids: ['studio/overview', 'studio/chroma-start', 'studio/chroma-outputs', 'studio/chroma-api']},
  {core: 'Reference', title: 'APIs & SDKs', text: 'REST, Real-Time and Analytics APIs, Player and Webcaster SDKs.', ids: ['api/overview', 'api/rest', 'player/overview', 'webcaster/overview']},
];

function Hero() {
  const bg = useBaseUrl('/img/v2/hero-bg.webp');
  const nanostream = useBaseUrl('/img/v2/nanostream-logo.webp');
  const nanostudio = useBaseUrl('/img/v2/nanostudio-logo.webp');
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(180deg,rgba(0,30,48,.55) 0%,rgba(0,30,48,.35) 55%,rgba(0,30,48,.6) 100%),url('${bg}')`,
      }}>
      <div className={styles.heroIn}>
        <div>
          <div className={styles.headline}>
            <p className={styles.eyebrow}>nanocosmos documentation</p>
            <h1 className={styles.ribbons} aria-label="Build real-time video that simply works">
              <span className={`${styles.ribbon} ${styles.ribbonBlue}`} aria-hidden="true">BUILD REAL-TIME VIDEO</span>
              <span className={`${styles.ribbon} ${styles.ribbonOrange}`} aria-hidden="true">THAT SIMPLY WORKS</span>
            </h1>
          </div>
          <p className={styles.sub}>
            Everything you need to produce and stream live video with the nanocosmos platform: guides, API
            references and answers, in one place.
          </p>
          <div className={styles.ctas}>
            <a className="button button--primary" href="https://builder.nanocosmos.net" target="_blank" rel="noopener noreferrer">
              Start for Free
            </a>
            <Link className={`button ${styles.btnLine}`} to="/docs/gs/quickstart">
              Quickstart: live in 5 minutes
            </Link>
          </div>
        </div>
        <div className={styles.flow} aria-label="How a live stream moves through the platform">
          <h2 className={styles.flowTitle}>One platform, two cores</h2>
          <div className={styles.flowLogos}>
            <img src={nanostream} alt="nanoStream" height="30" />
            <img src={nanostudio} alt="nanoStudio" height="30" />
          </div>
          <ol className={styles.flowList}>
            {FLOW.map(([core, title, text]) => (
              <li key={title}>
                <div>
                  <em className={styles.coreTag}>{core}</em>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* Below the hero: the platform workflow and the worldwide server map (EEGS 2026 keynote, slide 2). */
function PlatformBand() {
  const workflow = useBaseUrl('/img/v2/docs/platform-workflow.webp');
  const map = useBaseUrl('/img/v2/docs/platform-worldmap.webp');
  return (
    <section className={styles.platform} aria-labelledby="platform-title">
      <div className={styles.platformIn}>
        <h2 id="platform-title" className={styles.platformTitle}>
          A global <span>video platform</span>
        </h2>
        <div className={styles.platformGrid}>
          <img src={workflow} alt="nanocosmos platform workflow: a live camera feed goes into nanoStream, which secures it, delivers it over the CDN, plays it in the nanoStream Player and measures it with nanoStream Analytics, and reaches a global audience" loading="lazy" />
          <img src={map} alt="World map with nanocosmos server locations across North and South America, Europe, Africa, the Middle East, Asia and Australia, labelled 1,000+ servers worldwide" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function AiBand() {
  return (
    <div className={styles.aiBand}>
      <div>
        <p className={styles.eyebrow} style={{color: 'var(--nc-orange)'}}>Build real-time video with AI</p>
        <h2>Let your AI assistant read the docs for you</h2>
        <p>
          Our Agent Skills teach your AI assistant how nanocosmos works, so you can build, fix and check your
          streams in plain words. Prefer clicking? Every tool works without AI too.
        </p>
        <Link className="button button--secondary" to="/docs/ai/overview">Build with AI</Link>
      </div>
      <pre>
        <span className={styles.comment}># any assistant that reads Agent Skills</span>
        {'\nnpx skills add nanocosmos/nanocosmos-skills -g\n\n'}
        <span className={styles.comment}># Claude Code, as one plugin</span>
        {'\nclaude plugin marketplace add nanocosmos/nanocosmos-skills\nclaude plugin install nanocosmos@nanocosmos'}
      </pre>
    </div>
  );
}

export default function Home() {
  return (
    <Layout description="Documentation for the nanocosmos real-time video platform: nanoStream and nanoStudio.">
      {/* exact title, without the " | site title" suffix Layout would add */}
      <Head>
        <title>nanocosmos Docs</title>
        <meta property="og:title" content="nanocosmos Docs" />
      </Head>
      <main className={styles.home}>
        <Hero />
        <PlatformBand />
        <div className={styles.body}>
          <AiBand />

          <h2>Where do you want to start?</h2>
          <p className={styles.h2sub}>Pick the path that matches what you are doing today.</p>
          <div className={styles.paths}>
            {PATHS.map((p) => (
              <Link key={p.to} className={styles.path} to={p.to.startsWith('/docs/') ? docUrl(p.to.slice(6).split('?')[0]) + (p.to.includes('?') ? p.to.slice(p.to.indexOf('?')) : '') : p.to}>
                <span className={styles.who}>{p.who}</span>
                <b>{p.title}</b>
                <span>{p.text}</span>
                <i>{p.cta} →</i>
              </Link>
            ))}
          </div>

          <h2>Browse the docs</h2>
          <p className={styles.h2sub}>Organised by what you are trying to do, from the first frame to the last viewer.</p>
          <div className={styles.sections}>
            {SECTIONS.map((s) => (
              <div key={s.title} className={styles.sec}>
                <span className={styles.core}>{s.core}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.ids.map((id) => (
                    <li key={id}>
                      <Link to={docUrl(id)}>{LABEL[id]}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
