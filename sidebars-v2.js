// Sidebars for the docs (docs-v2/). One sidebar per top-level navbar section.
// @ts-check
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  "start": [
    {
      "type": "category",
      "label": "Start here",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "gs/welcome",
        "gs/how-it-works",
        "gs/quickstart",
        "gs/first-stream",
        "gs/concepts",
        "gs/account"
      ]
    }
  ],
  "nanostream": [
    {
      "type": "category",
      "label": "Ingest",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "ingest/overview",
        "ingest/encoders",
        "ingest/srt",
        "ingest/whip",
        "ingest/webcaster",
        "ingest/security"
      ]
    },
    {
      "type": "category",
      "label": "Process",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "process/abr",
        "process/stream-groups",
        "process/live-processing",
        "process/vod-upload",
        "process/restream",
        "process/tags"
      ]
    },
    {
      "type": "category",
      "label": "Deliver & play",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "play/technologies",
        "play/latency",
        "play/embed",
        "play/delivery"
      ]
    },
    {
      "type": "category",
      "label": "Protect",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "protect/overview",
        "protect/tokens",
        "protect/revocation",
        "protect/guardian",
        "protect/best-practices"
      ]
    },
    {
      "type": "category",
      "label": "Measure",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "analytics/overview",
        {
          "type": "category",
          "label": "New Analytics Dashboard",
          "collapsible": true,
          "collapsed": true,
          "link": {"type": "doc", "id": "analytics/new-dashboard/index"},
          "items": [
            "analytics/new-dashboard/getting-started",
            "analytics/new-dashboard/navigating",
            "analytics/new-dashboard/widgets",
            "analytics/new-dashboard/your-tabs",
            "analytics/new-dashboard/saving-and-sharing",
            {
              "type": "category",
              "label": "The tabs",
              "collapsible": true,
              "collapsed": true,
              "link": {"type": "doc", "id": "analytics/new-dashboard/tabs/index"},
              "items": [
                "analytics/new-dashboard/tabs/organization-board",
                "analytics/new-dashboard/tabs/usage",
                "analytics/new-dashboard/tabs/performance",
                "analytics/new-dashboard/tabs/audience",
                "analytics/new-dashboard/tabs/health",
                "analytics/new-dashboard/tabs/troubleshooting",
                "analytics/new-dashboard/tabs/guardian",
                "analytics/new-dashboard/tabs/custom-widget"
              ]
            },
            "analytics/new-dashboard/metrics-reference",
            "analytics/new-dashboard/data-and-limits",
            "analytics/new-dashboard/faq"
          ]
        },
        "analytics/dashboard",
        "analytics/metrics",
        "analytics/alerts"
      ]
    },
    {
      "type": "category",
      "label": "Experience",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "exp/captions",
        "exp/captions-api",
        "exp/recording",
        "exp/multi-camera",
        "exp/replay",
        "exp/multi-player"
      ]
    }
  ],
  "nanostudio": [
    {
      "type": "category",
      "label": "Overview",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "studio/overview"
      ]
    },
    {
      "type": "category",
      "label": "nanoStudio Chroma",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "studio/chroma-start",
        "studio/chroma-tuning",
        "studio/chroma-outputs",
        "studio/chroma-api",
        "studio/chroma-troubleshooting"
      ]
    }
  ],
  "apps": [
    {
      "type": "category",
      "label": "Builder Hub",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "tools/builder-hub",
        "hub/accounts",
        "hub/demos"
      ]
    },
    {
      "type": "category",
      "label": "Tools in the Builder Hub",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "hub/instant-live-stream",
        "hub/go-live-workflow",
        "hub/video-upload",
        {
          "type": "link",
          "label": "ABR",
          "href": "/docs/process/abr?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "AI Live Captions",
          "href": "/docs/exp/captions?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "On-Demand Recording",
          "href": "/docs/exp/recording?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "Live replay",
          "href": "/docs/exp/replay?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "Multi-Camera",
          "href": "/docs/exp/multi-camera?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "Multi-Player",
          "href": "/docs/exp/multi-player?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "Playback tokens",
          "href": "/docs/protect/tokens?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "nanoStream Analytics",
          "href": "/docs/analytics/overview?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "nanoStudio Chroma",
          "href": "/docs/studio/chroma-start?way=builder-hub",
          "className": "sidebar-hub-tool"
        },
        {
          "type": "link",
          "label": "AI Skills",
          "href": "/docs/ai/agent-skills?way=builder-hub",
          "className": "sidebar-hub-tool"
        }
      ]
    },
    {
      "type": "category",
      "label": "nanoStream Dashboard",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "tools/dashboard",
        "tools/users-roles"
      ]
    },
    {
      "type": "category",
      "label": "Choosing",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "tools/which-tool"
      ]
    }
  ],
  "apis": [
    {
      "type": "category",
      "label": "APIs",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "api/overview",
        "api/rest",
        "api/webhooks",
        "api/realtime",
        "api/analytics"
      ]
    },
    {
      "type": "category",
      "label": "nanoStream Player",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "player/overview",
        "player/config",
        "player/features",
        "player/events-errors",
        "player/browsers",
        "player/migration"
      ]
    },
    {
      "type": "category",
      "label": "nanoStream Webcaster",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "webcaster/overview",
        "webcaster/guides",
        "webcaster/api"
      ]
    },
    {
      "type": "category",
      "label": "Build with AI",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "ai/overview",
        "ai/mcp",
        "ai/agent-skills",
        "ai/docs-for-ai"
      ]
    }
  ],
  "help": [
    {
      "type": "category",
      "label": "Get help",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "help/faq",
        "help/troubleshooting",
        "help/network",
        "help/support"
      ]
    },
    {
      "type": "category",
      "label": "Updates",
      "collapsible": true,
      "collapsed": false,
      "items": [
        "help/releases",
        "help/legacy",
        "help/docs-changes"
      ]
    }
  ]
};

// SEO alternative B (SEO-URLS.md): pages that took over an old URL are served there. Hand-written
// hrefs above use the new paths (/docs/process/abr?way=builder-hub); point them at the real URL so
// the sidebar never links through a redirect.
const oldUrlSlugs = require('./src/data/old-url-slugs.json');
function useRealUrls(item) {
  if (Array.isArray(item)) return item.map(useRealUrls);
  if (!item || typeof item !== 'object') return item;
  const out = {...item};
  if (typeof out.href === 'string') {
    const m = out.href.match(/^\/docs\/([^?#]+)(.*)$/);
    if (m && oldUrlSlugs[m[1]]) out.href = oldUrlSlugs[m[1]] + m[2];
  }
  if (out.items) out.items = useRealUrls(out.items);
  return out;
}
module.exports = Object.fromEntries(Object.entries(sidebars).map(([k, v]) => [k, useRealUrls(v)]));
