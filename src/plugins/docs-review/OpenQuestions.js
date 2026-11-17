import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function OpenQuestions({data}) {
  return (
    <Layout title="Open questions (review)" noFooter={false}>
      <main className="container margin-vert--lg" style={{maxWidth: 900}}>
        <h1>Open questions (review)</h1>
        <p>
          Every statement in the docs that still needs a product decision or a fact check:{' '}
          <b>{data.total}</b> open questions on <b>{data.pages.length}</b> pages. This page exists only in
          review builds. Settle an item by fixing the text on its page and deleting its{' '}
          <code>{'{/* VERIFY: … */}'}</code> comment.
        </p>
        {data.pages.map((p) => (
          <section key={p.id} className="margin-top--lg">
            <h2 style={{fontSize: '1.3rem'}}>
              <Link to={`/docs/${p.id}`}>{p.title}</Link>{' '}
              <small style={{fontWeight: 400}}>· {p.items.length} open</small>
            </h2>
            <ul>
              {p.items.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
