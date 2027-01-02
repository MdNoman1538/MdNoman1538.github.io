import { LIVE } from '../layout.mjs';

// The repository is private, so nothing here links to it. Facts come from its notes, the live site and the owner.
// Nothing here describes the security of the server in detail (CLAUDE.md, content rule 1).
export default {
  slug: 'arctic-tigers',
  name: 'Oulun Arctic Tigers',
  kind: 'Club website',
  when: 'live since January 2027',
  summary: 'The website of a sports and culture club in Oulu: events, registration, member accounts and an admin panel.',
  description:
    'The website of a sports and culture club in Oulu, live since 1 January 2027. I led it from the requirements to the launch, and Claude Code wrote the code under my direction.',
  lead: 'People use it to find events, register and manage their own account. The club runs it from an admin panel.',
  links: { live: LIVE.at, liveLabel: 'Visit the site', code: null, codeNote: 'The code is private.' },
  facts: [
    ['My role', 'IT Associate at the club, as a volunteer. I led it from the requirements to the launch.'],
    ['Built', 'December 2026 to January 2027. The work continues.'],
    ['Languages', `<a href="${LIVE.at}en">English</a> and <a href="${LIVE.at}fi">Finnish</a>`],
  ],
  does: [
    '<strong>Visitors</strong> browse the calendar and register for events, with a waiting list when one is full.',
    '<strong>Members</strong> see their registrations, membership and personal data in one account.',
    '<strong>The club</strong> approves registrations and memberships, previews events and banners, and makes invitations and posters.',
    "<strong>Shared email</strong> is read and answered inside the site.",
  ],
  shots: [
    { id: 'main', alt: 'Home page of the club website with a banner for a past festival', caption: 'The live home page, January 2027. Staff set the banners themselves.' },
    { id: 'events', alt: 'Events page with category filters and a month calendar', caption: 'One calendar for weekly sport and festivals.' },
    { id: 'event', alt: 'Event page with date, place, price and a registration box', caption: 'An event with registration open.' },
    { id: 'phone', phone: true, alt: 'The same event page on a phone', caption: 'The same page on a phone.' },
  ],
  built: {
    line: 'Small versions, guided by a light edition of my playbook. Each one went to a test site before the live one.',
    steps: [
      { short: 'Brief', name: 'Brief and demo', state: 'done', agent: 'Wrote the brief and numbered requirements, and built a clickable demo.', owner: 'The scope, the technology, the look and the launch date.' },
      { short: 'Versions', name: 'Build in small versions', state: 'done', agent: 'Built one version at a time, with tests, notes on what was checked and a packed release.', owner: 'How the club works: who approves, what is asked, what is kept.' },
      { short: 'Old site', name: 'Move the old site', state: 'done', agent: 'Carried over the news, the pages and 15 past events from WordPress. All 74 addresses in the old sitemap still lead to a page.' },
      { short: 'Review', name: 'Independent tests and security reviews', state: 'done', agent: 'Agents that had not written the code tested the site and reviewed its security. Serious findings were fixed before the launch.' },
      { short: 'Launch', name: 'Launch', state: 'done', agent: 'Prepared a clean live copy beside the test site, with backup and restore scripts.', owner: 'When to stop adding features, and when to go live.' },
      { short: 'In use', name: 'Improve in use', state: 'partly', note: 'Ongoing.', agent: 'Fixes what use and testing bring up. Updates do not touch what people have written.' },
    ],
    harness: [
      { name: 'Brief and design rules', when: 'before', what: 'The scope, the look and the points where the agent must stop and ask.' },
      { name: 'AI Playbook Lite', when: 'before', what: 'My six stages, cut down for ordinary web apps. Login, roles and personal data keep the strict review.' },
      { name: 'Progress file', when: 'before', what: 'What is built, what was tested and what was not. A new session starts from it.' },
      { name: 'Automated tests', when: 'after', what: 'Over 300 tests, plus whole journeys in a browser.' },
      { name: 'Independent reviewers', when: 'after', what: 'Fresh agents that did not write the change.' },
      { name: 'Test site', when: 'after', what: 'A separate copy gets each new version first.' },
      { name: 'My go-ahead', when: 'after', stops: true, what: 'The agent asks before it touches the server, sends real email or spends money.' },
    ],
    tech: [
      { group: 'Website', items: [['Next.js and React', 'Pages in two languages, and the account area'], ['TypeScript', 'All of the code'], ['Payload CMS', 'Content, roles and the admin panel']] },
      { group: 'Data', items: [['PostgreSQL', 'Events, registrations, accounts']] },
      { group: 'Testing and hosting', items: [['Vitest', 'Rules for access, registration and privacy'], ['Playwright', 'Whole journeys in a real browser'], ['Docker and Caddy', 'The packed site, and HTTPS in front of it']] },
    ],
  },
  sections: [],
  limits: ['No online card payment and no mobile app.', 'The site is new, so there are no figures yet on visitors or members.'],
};
