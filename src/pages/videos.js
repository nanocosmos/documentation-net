import React, {useCallback, useEffect, useMemo, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
// Pages that keep their old URL (SEO alternative B) live at that URL, not at /docs/<id>.
import OLD_URL_SLUGS from '../data/old-url-slugs.json';
const docUrl = (id) => OLD_URL_SLUGS[id] || `/docs/${id}`;
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';

import VH from '../data/video-hub.json';
import Verify from '../components/v2/Verify';
import {docLabel} from '../components/v2/docLabels';
import styles from './videos.module.css';

/* Video Hub: ported from the prototype videoHub() (template.html). */

const STORE_KEY = 'nc-watched';
const VBY = Object.fromEntries(VH.videos.map((v) => [v.id, v]));
const CAT = Object.fromEntries(VH.categories);
const ytUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
const thumbUrl = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const TODO_COUNT = VH.journeys.reduce((n, j) => n + j.steps.filter((s) => s.todo).length, 0);

function readWatched() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) {
    return new Set();
  }
}
function writeWatched(set) {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([...set]));
  } catch (e) {
    /* storage unavailable: progress just isn't remembered */
  }
}

function DocLink({id, prefix}) {
  const label = id && docLabel(id, {withContext: true});
  if (!label) return null;
  return (
    <Link to={docUrl(id)}>
      {prefix}
      {label}
    </Link>
  );
}

function VideoCard({v, step, why, seen, review, onWatch, onToggle}) {
  return (
    <article className={clsx(styles.card, seen && styles.isWatched)}>
      <a
        className={styles.thumb}
        href={ytUrl(v.id)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onWatch(v.id)}
        aria-label={`Watch on YouTube: ${v.title}`}>
        <img src={thumbUrl(v.id)} alt="" loading="lazy" />
        <span className={styles.play} aria-hidden="true" />
        {seen && <span className={styles.seen}>Watched</span>}
      </a>
      <div className={styles.cardBody}>
        {step ? <span className={styles.step}>Step {step}</span> : <span className={styles.cat}>{CAT[v.cat] || ''}</span>}
        <h3>
          <a href={ytUrl(v.id)} target="_blank" rel="noopener noreferrer" onClick={() => onWatch(v.id)}>
            {v.title}
          </a>
        </h3>
        {why && <p>{why}</p>}
        {review && v.review && <Verify>{v.review}</Verify>}
        <div className={styles.actions}>
          <DocLink id={v.doc} prefix="Read the docs: " />
          <button type="button" className={styles.mark} aria-pressed={seen} onClick={() => onToggle(v.id)}>
            {seen ? '✓ Watched' : 'Mark as watched'}
          </button>
        </div>
      </div>
    </article>
  );
}

function TodoCard({s, step, review}) {
  return (
    <article className={clsx(styles.card, styles.todo)}>
      <div className={clsx(styles.thumb, styles.thumbTodo)} aria-hidden="true">
        <span>Video coming soon</span>
      </div>
      <div className={styles.cardBody}>
        <span className={styles.step}>Step {step}</span>
        <h3>{s.todo}</h3>
        {s.why && <p>{s.why}</p>}
        {review && <Verify>Placeholder: this video still needs to be produced.</Verify>}
        <div className={styles.actions}>
          <DocLink id={s.doc} prefix="Read the guide for now: " />
        </div>
      </div>
    </article>
  );
}

export default function VideoHub() {
  const {siteConfig} = useDocusaurusContext();
  const review = !!(siteConfig.customFields && siteConfig.customFields.docsReview);
  const location = useLocation();
  const jid = new URLSearchParams(location.search).get('journey');
  const journey = VH.journeys.find((x) => x.id === jid);
  const heroBg = useBaseUrl('/img/v2/hero-bg.webp');

  const [watched, setWatched] = useState(() => new Set());
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');

  // localStorage is read only after mount, so server and first client render match.
  useEffect(() => {
    setWatched(readWatched());
  }, []);

  const update = useCallback((fn) => {
    setWatched((prev) => {
      const next = new Set(prev);
      fn(next);
      writeWatched(next);
      return next;
    });
  }, []);
  const markWatched = useCallback((id) => update((s) => s.add(id)), [update]);
  const toggleWatched = useCallback((id) => update((s) => (s.has(id) ? s.delete(id) : s.add(id))), [update]);

  // Opening a journey scrolls to its steps.
  useEffect(() => {
    if (!journey) return undefined;
    const t = setTimeout(() => {
      const el = document.getElementById('vhPath');
      if (el) el.scrollIntoView();
    }, 0);
    return () => clearTimeout(t);
  }, [journey]);

  const stats = (j) => {
    const vids = j.steps.filter((s) => s.video);
    return {total: j.steps.length, seen: vids.filter((s) => watched.has(s.video)).length};
  };

  const library = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VH.videos.filter((v) => (cat === 'all' || v.cat === cat) && (!q || v.title.toLowerCase().includes(q)));
  }, [cat, query]);

  return (
    <Layout
      title={`${journey ? `${journey.title} · ` : ''}Video Hub`}
      description="Learn nanocosmos, one video at a time: learning journeys and every video, each linked to its docs page.">
      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage: `linear-gradient(180deg,rgba(0,30,48,.55) 0%,rgba(0,30,48,.35) 55%,rgba(0,30,48,.6) 100%),url('${heroBg}')`,
          }}>
          <div className={styles.heroIn}>
            <p className={styles.eyebrow}>Video Hub</p>
            <h1 className={styles.title}>Learn nanocosmos, one video at a time</h1>
            <p className={styles.sub}>
              Follow a learning journey from start to finish, or browse every video. Each one links to the docs page
              with the details.
            </p>
            <p className={styles.stats}>
              <b>{VH.videos.length}</b> videos · <b>{VH.journeys.length}</b> learning journeys
              {review && TODO_COUNT > 0 && (
                <span style={{marginLeft: 10}}>
                  <Verify>{TODO_COUNT} journey videos still to produce</Verify>
                </span>
              )}
            </p>
          </div>
        </section>

        <div className={styles.body}>
          <h2>Learning journeys</h2>
          <p className={styles.h2sub}>Short paths in a sensible order. Your progress is saved in this browser.</p>
          <div className={styles.journeys}>
            {VH.journeys.map((x) => {
              const st = stats(x);
              return (
                <Link
                  key={x.id}
                  to={`/videos?journey=${encodeURIComponent(x.id)}`}
                  className={clsx(styles.journey, x.id === jid && styles.isOn)}
                  aria-current={x.id === jid ? 'true' : undefined}>
                  <span className={styles.who}>{x.who}</span>
                  <b>{x.title}</b>
                  <span className={styles.summary}>{x.summary}</span>
                  <span
                    className={styles.meter}
                    role="img"
                    aria-label={`${st.seen} of ${st.total} steps watched`}>
                    <span style={{width: `${Math.round((100 * st.seen) / st.total)}%`}} />
                  </span>
                  <i>
                    {st.total} steps · {st.seen} watched
                  </i>
                </Link>
              );
            })}
          </div>

          {journey && (
            <section className={styles.path} id="vhPath" aria-labelledby="vhPathH">
              <div className={styles.pathHead}>
                <div>
                  <span className={styles.who}>{journey.who}</span>
                  <h2 id="vhPathH">{journey.title}</h2>
                  <p className={styles.h2sub}>{journey.summary}</p>
                </div>
                <Link className={styles.close} to="/videos">
                  Close journey ✕
                </Link>
              </div>
              <ol className={styles.steps}>
                {journey.steps.map((s, i) => (
                  <li key={i}>
                    {s.video && VBY[s.video] ? (
                      <VideoCard
                        v={VBY[s.video]}
                        step={i + 1}
                        why={s.why}
                        seen={watched.has(s.video)}
                        review={review}
                        onWatch={markWatched}
                        onToggle={toggleWatched}
                      />
                    ) : (
                      <TodoCard s={s} step={i + 1} review={review} />
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <h2 id="vhLib">All videos</h2>
          <div className={styles.filters} role="toolbar" aria-label="Filter videos">
            <input
              type="search"
              placeholder="Search videos"
              aria-label="Search videos"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className={styles.chips}>
              {[['all', 'All']].concat(VH.categories).map(([k, l]) => (
                <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.grid}>
            {library.length ? (
              library.map((v) => (
                <VideoCard
                  key={v.id}
                  v={v}
                  seen={watched.has(v.id)}
                  review={review}
                  onWatch={markWatched}
                  onToggle={toggleWatched}
                />
              ))
            ) : (
              <p className={styles.empty}>No videos match. Try another word or category.</p>
            )}
          </div>
        </div>
      </main>
    </Layout>
  );
}
