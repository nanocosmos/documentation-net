/**
 * "Open questions" page for review builds only (DOCS_REVIEW=1).
 * Collects every {/* VERIFY: ... *\/} comment in docs-v2/ at build time and lists them per page at
 * /docs-review/open-questions. Production builds don't get this route.
 */
const fs = require('fs');
const path = require('path');

const VERIFY = /\{\/\*\s*VERIFY:?\s*([\s\S]*?)\s*\*\/\}/g;

function listMdx(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return listMdx(p);
    return /\.mdx?$/.test(e.name) ? [p] : [];
  });
}


// Who answers what: each page is sorted into a team and a topic by its id (longest prefix wins).
// The playback team (H5Live / MOQ) owns player, webcaster and browser questions.
const TOPICS = [
  ['player/browsers', 'Playback (H5Live / MOQ)', 'Browsers'],
  ['play/technologies', 'Playback (H5Live / MOQ)', 'Browsers'],
  ['player/', 'Playback (H5Live / MOQ)', 'Player'],
  ['play/embed', 'Playback (H5Live / MOQ)', 'Player'],
  ['play/latency', 'Playback (H5Live / MOQ)', 'Player'],
  ['play/', 'Playback (H5Live / MOQ)', 'Delivery'],
  ['webcaster/', 'Playback (H5Live / MOQ)', 'Webcaster'],
  ['ingest/webcaster', 'Playback (H5Live / MOQ)', 'Webcaster'],
  ['ingest/whip', 'Playback (H5Live / MOQ)', 'Webcaster'],
  ['ingest/', 'Streaming platform (bintu)', 'Ingest'],
  ['api/', 'Streaming platform (bintu)', 'REST API'],
  ['process/', 'Streaming platform (bintu)', 'Live Processing & ABR'],
  ['protect/', 'Streaming platform (bintu)', 'Security & tokens'],
  ['exp/captions', 'AI & Experiences', 'AI Live Captions'],
  ['exp/recording', 'AI & Experiences', 'Recording & replay'],
  ['exp/replay', 'AI & Experiences', 'Recording & replay'],
  ['exp/', 'AI & Experiences', 'Multi-camera & multi-player'],
  ['analytics/', 'Analytics', 'Analytics'],
  ['gs/', 'Builder Hub & tools', 'Getting started'],
  ['hub/', 'Builder Hub & tools', 'Builder Hub'],
  ['tools/', 'Builder Hub & tools', 'Dashboard & tools'],
  ['studio/', 'nanoStudio', 'Chroma'],
  ['ai/', 'Docs & support', 'AI / llms.txt'],
  ['help/', 'Docs & support', 'Help'],
];
const TEAM_ORDER = [...new Set(TOPICS.map((t) => t[1]))];
function topicOf(id) {
  const hit = TOPICS.filter(([prefix]) => id.startsWith(prefix)).sort((a, b) => b[0].length - a[0].length)[0];
  return hit ? {team: hit[1], topic: hit[2]} : {team: 'Other', topic: 'Other'};
}

module.exports = function docsReviewPlugin(context, options) {
  const docsDir = path.resolve(context.siteDir, options.path || 'docs-v2');
  return {
    name: 'docs-review',
    async loadContent() {
      if (process.env.DOCS_REVIEW !== '1') return null;
      const pages = [];
      for (const file of listMdx(docsDir)) {
        const src = fs.readFileSync(file, 'utf8');
        const items = [...src.matchAll(VERIFY)].map((m) => m[1].replace(/\s+/g, ' '));
        if (!items.length) continue;
        const title = (/^title:\s*"?(.*?)"?\s*$/m.exec(src) || [])[1] || file;
        const id = path.relative(docsDir, file).replace(/\.mdx?$/, '').split(path.sep).join('/');
        pages.push({id, title, items, ...topicOf(id)});
      }
      pages.sort((a, b) => a.id.localeCompare(b.id));
      // Group: team -> topic -> pages, teams in TEAM_ORDER, topics in TOPICS order
      const topicOrder = [...new Set(TOPICS.map((t) => t[2]))];
      const teams = [];
      for (const p of pages) {
        let team = teams.find((t) => t.name === p.team);
        if (!team) teams.push((team = {name: p.team, topics: [], count: 0}));
        let topic = team.topics.find((t) => t.name === p.topic);
        if (!topic) team.topics.push((topic = {name: p.topic, pages: [], count: 0}));
        topic.pages.push(p);
        topic.count += p.items.length;
        team.count += p.items.length;
      }
      const rank = (list, name) => (list.indexOf(name) === -1 ? 999 : list.indexOf(name));
      teams.sort((a, b) => rank(TEAM_ORDER, a.name) - rank(TEAM_ORDER, b.name));
      teams.forEach((t) => t.topics.sort((a, b) => rank(topicOrder, a.name) - rank(topicOrder, b.name)));
      return {teams, pages: pages.length, total: pages.reduce((n, p) => n + p.items.length, 0)};
    },
    async contentLoaded({content, actions}) {
      if (!content) return;
      const data = await actions.createData('open-questions.json', JSON.stringify(content));
      actions.addRoute({
        path: '/docs-review/open-questions',
        component: '@site/src/plugins/docs-review/OpenQuestions.js',
        modules: {data},
        exact: true,
      });
    },
  };
};
