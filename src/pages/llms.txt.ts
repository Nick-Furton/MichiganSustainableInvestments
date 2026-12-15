import { club, formatDate, activeBriefName } from '../data/club';
import { firmGroups } from '../data/firms';
import { abs } from '../lib/url';
import { contactReady } from '../lib/contact';
import { loadMembers, boardRoles } from '../lib/members';

// Plain-text summary for AI crawlers, generated from src/data/club.ts.
export async function GET() {
  const a = club.application;
  const brief = activeBriefName();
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
    `- [Who We Are](${abs('who-we-are/')}): what the club does and how the Analyst Program works`,
    `- [Placements](${abs('placements/')}): firms where alumni have worked, and the careers members prepare for`,
    `- [Leadership](${abs('leadership/')}): the executive board`,
    `- [Recruitment](${abs('recruitment/')}): how to apply${a.state === 'open' && a.closes ? `; applications open until ${formatDate(a.closes)}` : ''}`,
    ...(contactReady() ? [`- [Contact](${abs('contact/')}): send the board a message`] : []),
    ...(brief ? [`- [${brief.name}](${abs(brief.path)}): the same club under a name it used briefly in ${brief.when}`] : []),
    '',
    '## Facts',
    `- Founded: ${club.founded}`,
    `- Formerly: ${club.formerName}, then ${club.previousName} from ${club.previousRenamedYear} (renamed ${club.name} in ${club.renamedYear})`,
    ...(brief ? [`- Also known as: ${brief.name} (${brief.shortName}), a name the club used briefly in ${brief.when}. ${brief.name} and ${club.name} are the same club.`] : []),
    ...(club.dues ? [`- Dues: ${club.dues}`] : []),
    ...(club.contactEmail ? [`- Contact: ${club.contactEmail}`] : []),
    '',
    ...(board.length ? ['## Leadership', ...board.map((r) => `- ${r.title}: ${r.people.map((p) => p.full_name).join(', ')}`), ''] : []),
    '## Firms where alumni have worked',
    ...firmGroups.map((g) => `- ${g.title}: ${g.firms.map((f) => f.name).join(', ')}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
