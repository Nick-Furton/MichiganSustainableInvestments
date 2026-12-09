export type NavItem = { label: string; path: string };

// The tabs, always shown, in this order: four sections, then the members' sign-in page.
export async function getNav(): Promise<NavItem[]> {
  return [
    { label: 'Who We Are', path: 'who-we-are/' },
    { label: 'Placements', path: 'placements/' },
    { label: 'Leadership', path: 'leadership/' },
    { label: 'Recruitment', path: 'recruitment/' },
    { label: 'Member Sign-In', path: 'members/' },
  ];
}
