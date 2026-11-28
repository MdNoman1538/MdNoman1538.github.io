import { diagram } from '../diagram.mjs';

const glance = diagram({
  id: 'farmai-glance',
  title: 'FarmAI at a glance (simplified)',
  desc:
    'Sensors, devices and the poultry house gateway send readings over MQTT to RabbitMQ. The ingestion host stores them in PostgreSQL with TimescaleDB, the evaluation host applies the rules, and the notification host alerts farm staff by push, WhatsApp, SMS and voice call. The API and web host and the jobs host complete the five hosts.',
  width: 1000,
  height: 290,
  minWidth: 800,
  nodes: [
    { id: 'devices', x: 20, y: 40, w: 160, h: 56, label: 'Sensors and\ndevices' },
    { id: 'gateway', x: 20, y: 150, w: 160, h: 56, label: 'Poultry house\ngateway: video' },
    { id: 'broker', x: 215, y: 95, w: 130, h: 56, label: 'RabbitMQ\n(MQTT)' },
    { id: 'ingest', x: 380, y: 95, w: 120, h: 56, label: 'Ingestion' },
    { id: 'eval', x: 535, y: 95, w: 120, h: 56, label: 'Evaluation:\nrules' },
    { id: 'notify', x: 690, y: 95, w: 125, h: 56, label: 'Notification' },
    { id: 'people', x: 835, y: 85, w: 150, h: 76, label: 'Farm staff:\npush, WhatsApp,\nSMS, voice', kind: 'strong' },
    { id: 'db', x: 380, y: 215, w: 275, h: 50, label: 'PostgreSQL and TimescaleDB' },
    { id: 'api', x: 690, y: 215, w: 125, h: 50, label: 'API and web' },
    { id: 'jobs', x: 835, y: 215, w: 150, h: 50, label: 'Jobs' },
  ],
  edges: [
    { from: 'devices', to: 'broker' },
    { from: 'gateway', to: 'broker' },
    { from: 'broker', to: 'ingest' },
    { from: 'ingest', to: 'eval' },
    { from: 'eval', to: 'notify' },
    { from: 'notify', to: 'people' },
    { from: 'ingest:bottom', to: 'db', toPoint: [440, 215] },
    { from: 'eval:bottom', to: 'db', toPoint: [595, 215] },
    { from: 'api:left', to: 'db:right' },
  ],
  caption:
    'Simplified. One .NET 10 codebase, organized as a modular monolith and deployed as five hosts: API and web, ingestion, evaluation, notification, and jobs.',
});

export default {
  path: '/projects/farmai.html',
  out: 'projects/farmai.html',
  title: 'FarmAI – Md Abdullah Al Noman',
  description:
    'IoT monitoring and alerting for fish and poultry farms at Chembiotech, where I am the system architect. A high-level view.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>FarmAI</h1>
<p class="lead">IoT monitoring and alerting for fish and poultry farms, built at Chembiotech, where I'm the system architect. FarmAI is an internal product, so this page stays at a high level.</p>
<dl class="facts">
<dt>Role</dt><dd>Software Architect and Developer, 2026 to present</dd>
<dt>Stack</dt><dd>.NET 10, ASP.NET Core, PostgreSQL and TimescaleDB, RabbitMQ with MassTransit, React and TypeScript, Kubernetes</dd>
</dl>

<h2>What it does</h2>
<ul>
<li>Turns sensor readings into alerts that reach farm staff within 60 seconds.</li>
<li>Escalates across mobile push, WhatsApp, SMS and voice calls, with a fallback that still works when the server is down.</li>
<li>In poultry houses, an edge gateway analyzes standard and thermal camera video on site, so flock movement and heat become ordinary readings on the same alert path.</li>
</ul>

<h2>Architecture at a glance</h2>
${glance}

<h2>Delivery and testing, as designed</h2>
<ul>
<li>GitHub Actions builds, tests, scans and signs every change; Argo CD deploys it from Git with Helm on Kubernetes.</li>
<li>.NET Aspire for local development.</li>
<li>Architecture tests in CI keep the module boundaries in place.</li>
<li>Unit, integration and end-to-end tests with xUnit, Testcontainers and Playwright.</li>
</ul>

<h2>My part</h2>
<ul>
<li>I lead the architecture and wrote the versioned architecture and technology specification, with 41 C4, UML and data-model diagrams. It is the reference for the developers and for Claude.</li>
<li>I'm responsible for the codebase, the test suite, automated testing and product releases.</li>
</ul>
`,
};
