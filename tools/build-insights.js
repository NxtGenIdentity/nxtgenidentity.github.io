// Generates /insights pages from the posts below. Usage: node tools/build-insights.js .
const fs = require('fs'), path = require('path');
const repo = process.argv[2];
const out = path.join(repo, 'insights');
const SITE = 'https://www.nxtgenidentity.com';
const ORG = { '@type': 'Organization', name: 'NxtGen Identity Solutions', url: SITE + '/', logo: SITE + '/logo.png' };

const ink = '#17203a';
const art = {
  migration: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration: identity data moving from a server to a cloud">
  <rect width="640" height="300" fill="#dcedff"/>
  <g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <rect x="70" y="92" width="120" height="150" rx="14" fill="#fff"/>
    <rect x="88" y="112" width="84" height="22" rx="6" fill="#ffc23d"/><rect x="88" y="144" width="84" height="22" rx="6" fill="#fff0c7"/><rect x="88" y="176" width="84" height="22" rx="6" fill="#fff0c7"/>
    <circle cx="160" cy="223" r="5" fill="#2fbf9b"/>
    <path d="M60 242h140" />
    <path d="M410 190h150a40 40 0 0 0-8-79 56 56 0 0 0-104-14 44 44 0 0 0-70 34 30 30 0 0 0 32 59z" fill="#fff"/>
    <path d="M222 165c60-44 120-44 172-14" fill="none" stroke-dasharray="7 9"/>
    <path d="M380 140l16 12-18 8" fill="none"/>
    <g transform="translate(262 116) rotate(-12)"><rect width="34" height="26" rx="6" fill="#ff6f4f"/><path d="M8 10h18M8 17h11" stroke-width="2"/></g>
    <g transform="translate(318 106) rotate(8)"><rect width="34" height="26" rx="6" fill="#8b6cf6"/><path d="M8 10h18M8 17h11" stroke-width="2"/></g>
    <circle cx="452" cy="152" r="15" fill="#ffc23d"/><circle cx="452" cy="148" r="4.5" fill="none" stroke-width="2"/><path d="M444 161a8 7 0 0 1 16 0" fill="none" stroke-width="2"/>
    <circle cx="500" cy="152" r="15" fill="#2fbf9b"/><path d="M493 152l5 5 9-10" fill="none" stroke-width="2.5"/>
  </g>
  <text x="130" y="274" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="${ink}">IdentityIQ</text>
  <text x="485" y="224" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="${ink}">Identity Security Cloud</text>
</svg>`,
  choose: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration: a balance weighing two sets of requirement cards">
  <rect width="640" height="300" fill="#fff0c7"/>
  <g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M320 64v178M270 252h100" fill="none"/>
    <path d="M180 92l140-18 140 18" fill="none"/>
    <circle cx="320" cy="64" r="10" fill="#ffc23d"/>
    <path d="M180 92l-50 88M180 92l50 88M460 92l-50 88M460 92l50 88" fill="none" stroke-width="2"/>
    <path d="M118 180h124a62 22 0 0 1-124 0z" fill="#fff"/>
    <path d="M398 180h124a62 22 0 0 1-124 0z" fill="#fff"/>
    <rect x="146" y="146" width="68" height="16" rx="5" fill="#5aa9f5"/><rect x="152" y="128" width="58" height="16" rx="5" fill="#ff6f4f"/><rect x="146" y="162" width="68" height="16" rx="5" fill="#2fbf9b"/>
    <rect x="426" y="146" width="68" height="16" rx="5" fill="#8b6cf6"/><rect x="432" y="128" width="58" height="16" rx="5" fill="#ffc23d"/><rect x="426" y="162" width="68" height="16" rx="5" fill="#5aa9f5"/>
  </g>
  <g fill="#fff" stroke="${ink}" stroke-width="2"><circle cx="560" cy="70" r="20"/><path d="M552 70l6 6 11-12" fill="none"/></g>
  <g fill="none" stroke="${ink}" stroke-width="2"><circle cx="82" cy="74" r="20" fill="#fff"/><path d="M76 68a6 6 0 1 1 8 6v4M82 84v1"/></g>
</svg>`,
};

const head = ({ title, desc, url, type = 'website', ld }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="icon" href="/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#fff8ec" />
  <meta property="og:type" content="${type}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="NxtGen Identity Solutions" />
  <meta property="og:title" content="${title.replace(/ — NxtGen Identity Solutions$/, '')}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preload" href="/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/insights/insights.css">
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2).replace(/^/gm, '  ')}
  </script>
</head>
<body>
  <header class="site-header">
    <div class="wrap topbar">
      <a class="brand" href="/"><img src="/logo.svg" alt="" width="36" height="36" /><span>NxtGen Identity Solutions</span></a>
      <nav aria-label="Main">
        <a href="/#services">Services</a>
        <a href="/insights/" ${url.endsWith('/insights/') ? 'aria-current="page"' : ''}>Insights</a>
        <a href="/#about">About</a>
        <a class="btn" href="/#contact">Contact us</a>
      </nav>
    </div>
  </header>
`.replace(' >Insights', '>Insights');

const foot = `
  <section class="cta-band" aria-labelledby="cta-title">
    <div class="cta">
      <div>
        <h2 id="cta-title">Planning a Saviynt or SailPoint project?</h2>
        <p>Tell us where your rollout stands and what you need next.</p>
      </div>
      <a class="btn" href="/#contact">Talk to an engineer <span aria-hidden="true">→</span></a>
    </div>
  </section>

  <footer>
    <div class="wrap">
      <a class="brand" href="/"><img src="/logo.svg" alt="" width="32" height="32" />NxtGen Identity Solutions</a>
      <ul>
        <li><a href="/#services">Services</a></li>
        <li><a href="/insights/">Insights</a></li>
        <li><a href="/#contact">Contact</a></li>
        <li><a href="https://www.linkedin.com/company/nxtgenidentity" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="/privacy.html">Privacy</a></li>
      </ul>
    </div>
  </footer>
</body>
</html>
`;

const words = html => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const DATE = '2026-12-20', DATE_TEXT = '20 December 2026';

const posts = [
  {
    slug: 'iiq-to-isc-migration',
    tint: 'migration',
    category: 'Migration',
    title: 'Moving from IdentityIQ to Identity Security Cloud: what changes',
    desc: 'What maps across from SailPoint IdentityIQ to Identity Security Cloud, where migrations get stuck, and a practical order of work.',
    dek: 'A migration from IdentityIQ to Identity Security Cloud changes where your customisations live, so most of the work is in redesigning them rather than copying them across.',
    body: `
      <p>IdentityIQ is software you host and extend: BeanShell rules, Java, custom workflows and plugins can change almost any part of it. Identity Security Cloud (ISC) is a service SailPoint runs for you. You configure it through sources, identity profiles, transforms and workflows, and code is allowed only in specific, controlled places.</p>
      <p>That difference decides how a migration goes. Teams that treat it as an export and import end up rewriting logic late in the project. Teams that start by sorting every customisation into "configure it, transform it, or redesign it" usually know their real scope within the first few weeks.</p>

      <h2>What maps across</h2>
      <p>Most IdentityIQ concepts have an ISC counterpart, but the counterpart rarely works the same way.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">In IdentityIQ</th><th scope="col">In Identity Security Cloud</th><th scope="col">What to expect</th></tr></thead>
        <tbody>
          <tr><td>Applications</td><td>Sources</td><td>Connector settings move across; schemas and correlation need checking source by source.</td></tr>
          <tr><td>Identity attribute rules</td><td>Identity profiles and transforms</td><td>Most attribute logic can be rebuilt as transforms. Logic that can't becomes a cloud rule.</td></tr>
          <tr><td>Connector rules (before and after provisioning)</td><td>Connector rules on the virtual appliance, or customizers for SaaS connectors</td><td>Still code, but deployed and run differently. Keep only what configuration can't do.</td></tr>
          <tr><td>Roles (bundles)</td><td>Roles and access profiles</td><td>IdentityIQ's separate business and IT role layers usually become ISC roles built from access profiles.</td></tr>
          <tr><td>Certifications</td><td>Certification campaigns</td><td>Campaign types and reviewer logic are configured; heavily customised certification rules need a new design.</td></tr>
          <tr><td>Workflows</td><td>ISC Workflows</td><td>Event-triggered and built in a visual editor. Long BeanShell workflows have to be re-thought, not translated.</td></tr>
          <tr><td>Policies (separation of duties)</td><td>SoD policies</td><td>Configured rather than coded. Policies that relied on rule code need another approach.</td></tr>
          <tr><td>Plugins and custom pages</td><td>No direct equivalent</td><td>Rebuild with ISC's APIs, workflows or a small external service, or retire.</td></tr>
        </tbody>
      </table></div>

      <h2>Where migrations get stuck</h2>
      <h3>Rule-heavy identity logic</h3>
      <p>Years of IdentityIQ rules often hold business logic nobody has written down: how a manager is chosen, how a contractor's end date is set, which accounts count as orphaned. Before you rebuild anything, list every rule, note what calls it, and write one sentence on what it does. Rules that are no longer called can go.</p>
      <p>In ISC, built-in transforms should be the first choice. Cloud rules run inside SailPoint's environment and are reviewed by SailPoint before they are deployed; connector rules run on the virtual appliance. Either way, every rule is code you will maintain. SailPoint has also been moving rules to a read-only data context, so rules that write to objects need a closer look.</p>

      <h3>Plugins and custom screens</h3>
      <p>Plugins have no direct replacement. For each one, ask who uses it and what decision it supports. Some become an ISC workflow, some become a report, some become a small service calling the ISC APIs, and some turn out to be unused.</p>

      <h3>Connectivity to systems on your own network</h3>
      <p>Applications inside your network, such as Active Directory, databases and older HR systems, are reached through virtual appliances you run. Plan their sizing, redundancy, firewall rules and patching early, because network changes in large organisations take time to approve.</p>

      <h3>Data quality</h3>
      <p>Correlation that "mostly worked" in IdentityIQ becomes visible again when sources are aggregated fresh. Uncorrelated accounts, duplicate identities and stale HR records all surface at once. Fixing them before the parallel run is far cheaper than during it.</p>

      <h2>An order of work that holds up</h2>
      <ol>
        <li><strong>Inventory.</strong> Export the IdentityIQ configuration and list applications, rules, workflows, tasks, roles, policies and plugins.</li>
        <li><strong>Classify.</strong> Mark each item as retire, configure, transform, rule or redesign. This list is your real scope.</li>
        <li><strong>Clean up in IdentityIQ first.</strong> Retire unused applications and rules while you still have the tooling you know.</li>
        <li><strong>Design the target.</strong> Identity profiles, transforms, the role model and the approval flows, agreed with the people who will run them.</li>
        <li><strong>Connect sources.</strong> Install virtual appliances, connect authoritative sources first, then target applications in waves.</li>
        <li><strong>Run both in parallel.</strong> Aggregate the same sources into ISC and compare identities, attributes and accounts with IdentityIQ before switching anything over.</li>
        <li><strong>Cut over in waves.</strong> Move lifecycle events, requests and certifications application by application, with a way back for each wave.</li>
        <li><strong>Decommission.</strong> Archive what auditors will ask for, then retire IdentityIQ.</li>
      </ol>

      <div class="callout">
        <h3>Before you start, check that you can answer these</h3>
        <ul>
          <li>How many rules, workflows and plugins does IdentityIQ have, and which are still called?</li>
          <li>Which applications need a virtual appliance, and who owns the network changes?</li>
          <li>Which certifications and audits fall during the migration window?</li>
          <li>Who will own transforms, workflows and access profiles after go-live?</li>
        </ul>
      </div>

      <p>We build on both IdentityIQ and Identity Security Cloud, including custom connectors and plugins. If you are planning a migration and want a second view on scope, <a href="/#contact">get in touch</a>.</p>
    `,
    sources: [
      ['SailPoint: Modernize your identity solution (IdentityIQ to Identity Security Cloud)', 'https://www.sailpoint.com/solutions/migrate-cloud'],
      ['SailPoint Developer Community: Rules vs transforms, rule visibility and management', 'https://developer.sailpoint.com/discuss/t/identitynow-rules-vs-transforms-understanding-rule-visibility-and-management/229837'],
      ['SailPoint Developer Docs: SaaS Connectivity customizers', 'https://developer.sailpoint.com/docs/connectivity/saas-connectivity/customizers'],
      ['SailPoint Documentation: Implementing Identity Security Cloud custom connectors', 'https://documentation.sailpoint.com/connectors/custom_source_config/help/idn_custom_connector_configuration/implementing_custom_connectors.html'],
    ],
  },
  {
    slug: 'saviynt-vs-sailpoint',
    tint: 'choose',
    category: 'Platform choice',
    title: 'Saviynt or SailPoint: how to choose an identity governance platform',
    desc: 'Six questions that separate Saviynt Identity Cloud, SailPoint Identity Security Cloud and IdentityIQ for your organisation, and what to ask in a demo.',
    dek: 'Both vendors can run access requests, lifecycle automation and certifications. The better fit depends on where the platform must run, what else it has to govern, and who will maintain it.',
    body: `
      <p>We implement both Saviynt and SailPoint, so this is not a ranking. Feature checklists from either vendor will look complete. What separates them for a given organisation is a handful of practical questions, and the answers usually come from your own estate rather than from the products.</p>
      <p>In this article, "SailPoint" covers two products: <strong>IdentityIQ</strong>, which you host, and <strong>Identity Security Cloud</strong> (ISC), which SailPoint runs as a service. "Saviynt" means <strong>Saviynt Identity Cloud</strong>, delivered as a cloud service.</p>

      <h2>1. Where must the platform run?</h2>
      <p>If regulation or policy requires the governance platform to run in your own data centre or private cloud, IdentityIQ is the option among these three. If a SaaS platform is acceptable, the choice is between ISC and Saviynt, and both reach systems inside your network through components you install on-premises.</p>

      <h2>2. What else does it need to govern?</h2>
      <p>Saviynt positions its platform as one product covering identity governance, cloud privileged access and application access governance, including separation-of-duties analysis for SAP and other business applications. SailPoint focuses on identity security and sells further capabilities as additional modules. If you also need privileged access or fine-grained SAP risk analysis, decide whether you want that from the same platform or from a specialist tool you already own, and price each path in full.</p>

      <h2>3. How will you customise it?</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Platform</th><th scope="col">Customisation model</th><th scope="col">Skills your team needs</th></tr></thead>
        <tbody>
          <tr><td>SailPoint IdentityIQ</td><td>The most open: BeanShell rules, Java, workflows and plugins can change almost anything.</td><td>Java and BeanShell, plus upgrade discipline, because heavy customisation makes upgrades harder.</td></tr>
          <tr><td>SailPoint ISC</td><td>Configuration first: transforms, workflows and APIs, with code in a few controlled places and a connector SDK for SaaS applications.</td><td>Configuration and API skills; TypeScript for custom SaaS connectors.</td></tr>
          <tr><td>Saviynt Identity Cloud</td><td>Configuration in the console, JSON-defined REST connectors, and SQL queries for analytics.</td><td>JSON and REST APIs, SQL, and familiarity with Saviynt's configuration model.</td></tr>
        </tbody>
      </table></div>
      <p>There is no right answer here, only a fit with the people who will maintain the platform after the project team leaves.</p>

      <h2>4. What does your application estate look like?</h2>
      <ul>
        <li><strong>Mostly SaaS applications:</strong> compare each vendor's connector catalogue against your top 20 applications, by name and version.</li>
        <li><strong>Heavy SAP or ERP use:</strong> test separation-of-duties analysis on your own rule sets, not demo data.</li>
        <li><strong>Many in-house applications:</strong> look at how quickly a REST or database connector can be built and changed, and who supports it once built.</li>
      </ul>

      <h2>5. Who runs it after go-live?</h2>
      <p>Governance platforms need an owner: someone to onboard new applications, tune certifications and handle upgrades or release changes. A SaaS platform removes infrastructure work but adds a release cadence you don't control. A self-hosted platform gives you control and also the upgrade work. Budget for one or the other from the start.</p>

      <h2>6. What will it cost over five years?</h2>
      <p>Ask both vendors for pricing on the same basis: number of identities, including contractors, service accounts and AI agents, the modules you actually need, and support. Then add implementation, connectors and the people to run it. Licence price alone is a poor guide.</p>

      <div class="callout sun">
        <h3>Questions to ask in a demo</h3>
        <ul>
          <li>Show a joiner, a mover and a leaver for one of our applications, end to end.</li>
          <li>Show how a certification reviewer sees an account they don't recognise.</li>
          <li>Build a connector for this REST API during the session, or tell us how long it would take.</li>
          <li>What changed in the last three releases, and what did customers have to do?</li>
          <li>How are service accounts and AI agents given owners and reviewed?</li>
        </ul>
      </div>

      <p>If you want a neutral view against your own applications and team, we can run a short assessment and recommend a platform. <a href="/#contact">Get in touch</a>.</p>
    `,
    sources: [
      ['Saviynt: Solutions', 'https://saviynt.com/solutions'],
      ['SailPoint: Identity Security Cloud, most common questions', 'https://www.sailpoint.com/blog/sailpoint-identity-security-cloud-most-common-questions'],
      ['SailPoint Developer Docs: SaaS Connectivity customizers', 'https://developer.sailpoint.com/docs/connectivity/saas-connectivity/customizers'],
    ],
  },
];

fs.mkdirSync(out, { recursive: true });
for (const p of posts) {
  const url = `${SITE}/insights/${p.slug}.html`;
  const mins = Math.max(1, Math.round(words(p.body) / 220));
  p.mins = mins;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.desc, datePublished: DATE, dateModified: DATE,
    author: ORG, publisher: ORG, mainEntityOfPage: url, image: SITE + '/og-image.png' };
  const html = head({ title: `${p.title} — NxtGen Identity Solutions`, desc: p.desc, url, type: 'article', ld }) + `
  <main>
    <header class="article-head">
      <div class="wrap">
        <a class="back" href="/insights/">← All insights</a>
        <p class="pill">${p.category}</p>
        <h1>${p.title}</h1>
        <p class="dek">${p.dek}</p>
        <p class="meta">NxtGen Identity Solutions · <time datetime="${DATE}">${DATE_TEXT}</time> · ${mins} min read</p>
        <figure class="hero-art">${art[p.tint]}</figure>
      </div>
    </header>
    <article class="prose">
      <div class="wrap">${p.body}
        <section class="sources" aria-labelledby="src-title">
          <h2 id="src-title">Sources</h2>
          <ul>
${p.sources.map(([t, u]) => `            <li><a href="${u}" rel="noopener">${t}</a></li>`).join('\n')}
          </ul>
          <p>Product names belong to their owners. This article reflects the products as of ${DATE_TEXT}.</p>
        </section>
      </div>
    </article>
  </main>
` + foot;
  fs.writeFileSync(path.join(out, p.slug + '.html'), html);
}

const indexLd = { '@context': 'https://schema.org', '@type': 'Blog', name: 'Insights — NxtGen Identity Solutions', url: SITE + '/insights/', publisher: ORG,
  blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/insights/${p.slug}.html`, datePublished: DATE })) };
const index = head({ title: 'Insights — NxtGen Identity Solutions', desc: 'Practical notes on Saviynt and SailPoint identity governance: migrations, platform choice and running IGA after go-live.', url: SITE + '/insights/', ld: indexLd }) + `
  <main>
    <section class="intro">
      <div class="wrap">
        <p class="pill">Insights</p>
        <h1>Notes from identity governance projects</h1>
        <p>Practical guidance on Saviynt and SailPoint: migrations, platform choice and running governance after go-live.</p>
      </div>
    </section>
    <section class="list" aria-label="Articles">
      <ul class="cards wrap">
${posts.map(p => `        <li class="post">
          <div class="art" aria-hidden="true">${art[p.tint].replace(/ role="img" aria-label="[^"]*"/, '')}</div>
          <div class="body">
            <p class="meta">${p.category} · ${p.mins} min read</p>
            <h2><a href="/insights/${p.slug}.html">${p.title}</a></h2>
            <p>${p.desc}</p>
          </div>
        </li>`).join('\n')}
      </ul>
    </section>
  </main>
` + foot;
fs.writeFileSync(path.join(out, 'index.html'), index);
console.log(posts.map(p => p.slug + ' ' + p.mins + ' min').join('\n'));
