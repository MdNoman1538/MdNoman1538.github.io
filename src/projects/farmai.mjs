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

const cardDiagram = diagram({
  id: 'farmai-card',
  title: 'FarmAI, simplified',
  desc: 'Sensors and cameras send readings. Rules evaluate them. An alert reaches farm staff by push, WhatsApp, SMS or voice call.',
  width: 400,
  height: 250,
  minWidth: 0,
  nodes: [
    { id: 'sensors', x: 25, y: 35, w: 150, h: 60, label: 'Sensors and\ncameras' },
    { id: 'rules', x: 225, y: 35, w: 150, h: 60, label: 'Rules' },
    { id: 'alert', x: 225, y: 155, w: 150, h: 60, label: 'Alert' },
    { id: 'staff', x: 25, y: 155, w: 150, h: 60, label: 'Farm staff', kind: 'strong' },
  ],
  edges: [
    { from: 'sensors', to: 'rules' },
    { from: 'rules:bottom', to: 'alert:top' },
    { from: 'alert', to: 'staff' },
  ],
});

// An internal Chembiotech product: only what the owner's CV says (CLAUDE.md, content rule 3).
export default {
  slug: 'farmai',
  name: 'FarmAI',
  kind: 'Chembiotech',
  when: '2026 to present',
  summary: "Monitoring and alerting for fish and poultry farms. I'm the system architect.",
  description:
    'IoT monitoring and alerting for fish and poultry farms at Chembiotech, where I am the system architect. A high-level view.',
  lead: "IoT monitoring and alerting for fish and poultry farms. I'm the system architect.",
  links: { live: null, code: null, codeNote: 'Internal product, so a diagram stands in for screenshots.' },
  facts: [
    ['My role', 'Software Architect and Developer, 2026 to present'],
    ['I answer for', 'The codebase, the test suite and the releases'],
  ],
  does: [
    'Turns sensor readings into alerts, designed to reach farm staff within 60 seconds.',
    'Escalates from push to WhatsApp, SMS and voice call, with a fallback for when the server is down.',
    'Analyzes standard and thermal camera video on site in poultry houses.',
  ],
  cardDiagram,
  diagram: glance,
  built: {
    line: 'I wrote the versioned architecture specification, with 41 diagrams. It is the reference for the developers and for Claude.',
  },
  tech: [
    { group: 'Backend', items: [['.NET 10 and ASP.NET Core', 'One codebase, deployed as five hosts'], ['PostgreSQL and TimescaleDB', 'Sensor readings over time'], ['RabbitMQ and MassTransit', 'Messages between devices and hosts']] },
    { group: 'Frontend', items: [['React and TypeScript', 'The web app']] },
    { group: 'Testing, as designed', items: [['xUnit and Testcontainers', 'Unit and integration tests'], ['Playwright', 'End-to-end tests'], ['Architecture tests', 'Keep the module boundaries in place']] },
    { group: 'Delivery, as designed', items: [['GitHub Actions', 'Builds, tests, scans and signs every change'], ['Argo CD, Helm and Kubernetes', 'Deployment from Git'], ['.NET Aspire', 'Local development']] },
  ],
  sections: [],
};
