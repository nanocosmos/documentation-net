import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function OpenQuestions({data}) {
  return (
    <Layout title="Open questions (review)" noFooter={false}>
      <main className="container margin-vert--lg" style={{maxWidth: 900}}>
        <h1>Open questions (review)</h1>
        <p>
          Every statement in the docs that still needs a product decision or a fact check:{' '}
          <b>{data.total}</b> open questions on <b>{data.pages}</b> pages, sorted by the team that answers them.
          This page exists only in review builds. Settle an item by fixing the text on its page and deleting its{' '}
          <code>{'{/* VERIFY: … */}'}</code> comment.
        </p>
        <ul>
          {data.teams.map((team) => (
            <li key={team.name}>
              <a href={`#${slug(team.name)}`}>{team.name}</a> · {team.count}
              <span style={{color: 'var(--ifm-color-emphasis-700)'}}>
                {' '}({team.topics.map((t) => `${t.name} ${t.count}`).join(', ')})
              </span>
            </li>
          ))}
        </ul>
        {data.teams.map((team) => (
          <section key={team.name} id={slug(team.name)} className="margin-top--xl">
            <h2>
              {team.name} <small style={{fontWeight: 400}}>· {team.count} open</small>
            </h2>
            {team.topics.map((topic) => (
              <section key={topic.name} id={`${slug(team.name)}-${slug(topic.name)}`} className="margin-top--lg">
                <h3>
                  {topic.name} <small style={{fontWeight: 400}}>· {topic.count}</small>
                </h3>
                {topic.pages.map((p) => (
                  <div key={p.id} className="margin-bottom--md">
                    <h4 style={{marginBottom: '0.4rem'}}>
                      <Link to={`/docs/${p.id}`}>{p.title}</Link>{' '}
                      <small style={{fontWeight: 400}}>
                        <code>{p.id}</code> · {p.items.length} open
                      </small>
                    </h4>
                    <ul>
                      {p.items.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </section>
        ))}
      </main>
    </Layout>
  );
}
