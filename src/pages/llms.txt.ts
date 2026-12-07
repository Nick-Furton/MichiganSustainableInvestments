import { club, formatDate } from '../data/club';
import { firmGroups } from '../data/firms';
import { abs } from '../lib/url';
import { contactReady } from '../lib/contact';
import { loadMembers, boardRoles } from '../lib/members';

// Plain-text summary for AI crawlers, generated from src/data/club.ts.
export async function GET() {
  const a = club.application;
  // Board members who chose to publish their profile (the same people as on the Leadership page).
  const board = boardRoles((await loadMembers()).profiles);
  const lines = [
    `# ${club.name}`,
    '',
    `> ${club.descriptor} Student-run, founded ${club.founded}. General membership is open. Analyst positions are by application.`,
    '',
    `${club.name} (${club.shortName}) is an official student club of the Ross School of Business at the ${club.university}. It was founded in ${club.founded} as the ${club.formerName}.`,
    '',
    '## Pages',
    `- [Who We Are](${abs('who-we-are/')}): what the club does, the program, and who has spoken`,
    `- [Placements](${abs('placements/')}): firms where alumni have worked, and the careers members prepare for`,
    `- [Leadership](${abs('leadership/')}): the executive board`,
    `- [Recruitment](${abs('recruitment/')}): how to apply${a.state === 'open' && a.closes ? `; applications open until ${formatDate(a.closes)}` : ''}`,
    ...(contactReady() ? [`- [Contact](${abs('contact/')}): send the board a message`] : []),
    '',
    '## Facts',
    `- Founded: ${club.founded}`,
    `- Formerly: ${club.formerName} (renamed ${club.name} in ${club.renamedYear})`,
    ...(club.dues ? [`- Dues: ${club.dues}`] : []),
    `- Symposia held: ${club.symposium.count} (since ${club.symposium.firstYear})`,
    ...(club.speakerFirms.length ? [`- Symposium speaker affiliations: ${club.speakerFirms.join(', ')}`] : []),
    ...(club.contactEmail ? [`- Contact: ${club.contactEmail}`] : []),
    '',
    ...(board.length ? ['## Leadership', ...board.map((r) => `- ${r.title}: ${r.people.map((p) => p.full_name).join(', ')}`), ''] : []),
    '## Firms where alumni have worked',
    ...firmGroups.map((g) => `- ${g.title}: ${g.firms.map((f) => f.name).join(', ')}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
