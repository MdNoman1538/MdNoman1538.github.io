import { LIVE } from '../layout.mjs';

// The repository is private, so this page cites the live site. The rest comes from the owner
// (CLAUDE.md, content rule 1). Nothing here describes the security of the server in detail.
export default {
  path: '/projects/arctic-tigers.html',
  out: 'projects/arctic-tigers.html',
  title: 'Oulun Arctic Tigers | Md Abdullah Al Noman',
  description:
    'The website of a sports and culture club in Oulu, live since 1 January 2027. I led it from the requirements to the launch, and Claude Code wrote the code under my direction.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>Oulun Arctic Tigers</h1>
<p class="lead">The website of a sports and culture club in Oulu. People use it to find events, register for them and manage their own account, and the club runs it from an admin panel.</p>
<dl class="facts">
<dt>Role</dt><dd>IT Associate at the club, as a volunteer. I led the project from the requirements and the design to hosting and launch. Claude Code wrote the code under my direction.</dd>
<dt>Built</dt><dd>December 2026 to January 2027, live since 1 January 2027. The work continues.</dd>
<dt>Stack</dt><dd>Next.js, TypeScript, Payload CMS, PostgreSQL, Docker, Caddy</dd>
<dt>Live</dt><dd><a href="${LIVE.at}">oulunarctictigers.com</a></dd>
<dt>Code</dt><dd>In a private repository, because it belongs to a site that people use</dd>
</dl>

<h2>What it does</h2>
<ul>
<li><strong>For visitors:</strong> pages in <a href="${LIVE.at}en">English</a> and <a href="${LIVE.at}fi">Finnish</a>, and an <a href="${LIVE.at}en/events">event calendar</a> with registration and a waiting list.</li>
<li><strong>For members:</strong> sign-up through an email link, membership requests, and an account page with their own registrations and data.</li>
<li><strong>For the club:</strong> an admin panel with a live preview. Admins approve registrations and memberships, check payment screenshots, and make PDF invitations and posters with a QR code.</li>
<li><strong>Email:</strong> the club's shared mailbox can be read and answered inside the site.</li>
</ul>

<h2>Replacing the old site</h2>
<p>The club had a WordPress site. The new one carried over its news, its pages and 56 events. All 74 addresses in the old sitemap still lead to a page, so old links keep working.</p>

<h2>How it is kept safe to change</h2>
<ul>
<li>Each role (member, editor, admin) has its own access rules, and the server checks them on every read and write.</li>
<li>Over 300 automated tests cover access, registration, email, privacy and whole journeys in a browser.</li>
<li>A new version goes to a separate test site first. Independent test rounds before the launch found nothing that had to stop it.</li>
<li>Old personal data is deleted after a set time. The <a href="${LIVE.at}en/privacy">privacy notice</a> says what is kept and for how long.</li>
</ul>

<h2>What is not there</h2>
<p>There is no online card payment and no mobile app. The site is new, so I have no figures yet on visitors or members.</p>
`,
};
