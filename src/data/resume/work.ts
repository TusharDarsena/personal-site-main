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
    name: 'Land Registry — Stellar Blockchain',
    position: 'Solo Developer',
    url: 'https://github.com/TusharDarsena/Blockchain-Based-Land-and-Property-Record-Management-System',
    startDate: '2024-01-01',
    summary:
      'Decentralized property management system on the Stellar blockchain ensuring tamper-proof, transparent, and automated property transactions.',
    highlights: [
      'Designed and implemented a blockchain-based land registry using Stellar Soroban smart contracts (Rust).',
      'Built workflows for land registration, ownership transfer, and inspector verification.',
      'Enabled fractional ownership and real-time validation, reducing verification time vs. manual systems.',
      'Improved trust and transparency by eliminating data manipulation and paperwork.',
    ],
  },
  {
    name: 'Alumni Management Portal',
    position: 'Lead Developer',
    url: 'https://github.com/TusharDarsena/alumni_management_02',
    startDate: '2024-06-01',
    summary:
      'College networking and recruitment platform enabling alumni search, profile management, and job postings.',
    highlights: [
      'Built a responsive alumni management system enabling LinkedIn profile search for college students and alumni.',
      'Integrated Google Sheets API for individual and bulk alumni data addition.',
      'Developed an admin dashboard for profile management, authentication, and content moderation.',
      'Added a job opportunities page for alumni and recruiters to post openings.',
      'Enhanced UI responsiveness using React and Tailwind CSS.',
    ],
  },
];

export default work;
