/**
 * Conforms to https://jsonresume.org/schema/
 */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'Club De Theatre IIIT Naya Raipur',
    position: 'Member of Senior Team',
    url: '',
    startDate: '2024-10-01',
    summary: 'Senior Team',
    highlights: ['Member of Senior Team'],
  },
  {
    name: 'Technovate IIIT Naya Raipur',
    position: 'Sponsorship Team Core',
    url: '',
    startDate: '2024-12-01',
    endDate: '2025-03-01',
    summary: 'Core part of the Sponsorship team.',
    highlights: ['Core part of the Sponsorship team.'],
  },
];

export default work;
