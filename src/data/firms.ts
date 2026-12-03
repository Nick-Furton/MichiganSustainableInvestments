// Firms where MSI alumni have worked, shown on the Placements page as a logo wall. No names are published.
// Every firm here is backed by at least one named person in the board's private placements record, which is
// kept outside this public repo (checked December 2026). The rule: someone from MSI works or worked there
// full-time, found with medium confidence or better. Internships are recorded but do not add a firm.
// Add or remove a firm only on the board's say-so, and add the person to the private record first.
// `logo` is a file in public/firms/; a firm without one is set in type.
export type Firm = { name: string; logo?: string };
export type FirmGroup = { title: string; firms: Firm[] };

export const firmGroups: FirmGroup[] = [
  {
    title: 'Investment banks',
    firms: [
      { name: 'Morgan Stanley', logo: 'morgan-stanley.svg' },
      { name: 'Bank of America', logo: 'bank-of-america.svg' },
      { name: 'Citi', logo: 'citi.svg' },
      { name: 'Barclays', logo: 'barclays.svg' },
      { name: 'RBC Capital Markets', logo: 'rbc-capital-markets.svg' },
      { name: 'Evercore', logo: 'evercore.svg' },
      { name: 'Moelis & Company', logo: 'moelis.svg' },
      { name: 'Guggenheim Partners', logo: 'guggenheim.svg' },
      { name: 'William Blair', logo: 'william-blair.svg' },
      { name: 'Santander', logo: 'santander.svg' },
      { name: 'TD Securities', logo: 'td-securities.svg' },
    ],
  },
  {
    title: 'Private equity and credit',
    firms: [
      { name: 'Blackstone', logo: 'blackstone.svg' },
      { name: 'Apollo Global Management', logo: 'apollo.svg' },
      { name: 'Ares Management', logo: 'ares.svg' },
      { name: 'Apax Partners', logo: 'apax.svg' },
      { name: 'Partners Group', logo: 'partners-group.svg' },
      { name: 'Energy Capital Partners', logo: 'energy-capital-partners.svg' },
      { name: 'Insight Partners', logo: 'insight-partners.svg' },
      { name: 'Brighton Park Capital', logo: 'brighton-park.png' },
      { name: 'ORIX Asia Capital', logo: 'orix.svg' },
      { name: 'Bluestone Investment Partners' },
    ],
  },
  {
    title: 'Asset management',
    firms: [
      { name: 'BlackRock', logo: 'blackrock.svg' },
      { name: 'PGIM Real Estate', logo: 'pgim.svg' },
      { name: 'Millennium', logo: 'millennium.svg' },
      { name: 'Jordan Park', logo: 'jordan-park.png' },
      { name: 'Sona Asset Management' },
    ],
  },
  {
    title: 'Consulting',
    firms: [
      { name: 'Bain & Company', logo: 'bain.svg' },
      { name: 'CohnReznick', logo: 'cohnreznick.svg' },
    ],
  },
];
