// Old deep links keep landing on the right section.
//
// The old docs had different heading ids: /docs/nanoplayer/nanoplayer_api_errors#media-errors now
// redirects to /docs/player/events-errors, where that section is #media-errors-3xxx. A redirect keeps
// the #fragment, but the browser finds no element with the old id and stays at the top of the page.
// When the hash in the URL matches nothing on the page, this looks it up in the alias table
// (customFields.anchorAliases, from src/data/anchor-aliases-v2.json) and scrolls to the new section.
import siteConfig from '@generated/docusaurus.config';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const aliases = (siteConfig.customFields && siteConfig.customFields.anchorAliases) || {};

function resolveAlias(location) {
  const hash = decodeURIComponent((location.hash || '').slice(1));
  if (!hash || document.getElementById(hash)) return;
  const page = aliases[location.pathname.replace(/\/$/, '')];
  const target = page && page[hash];
  const el = target && document.getElementById(target);
  if (!el) return;
  window.history.replaceState(window.history.state, '', '#' + target);
  el.scrollIntoView();
}

export function onRouteDidUpdate({location}) {
  if (!ExecutionEnvironment.canUseDOM) return;
  // Wait for the page's headings to be rendered
  window.requestAnimationFrame(() => resolveAlias(location));
}
