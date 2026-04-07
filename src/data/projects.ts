export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image: string;
  date: string;
  desc: string;
  tech?: string[];
  featured?: boolean;
}

const data: Project[] = [
  {
    title: 'Land Registry',
    subtitle: 'Decentralized Property Management on Stellar Blockchain',
    link: 'https://github.com/TusharDarsena/BlockchainBased-Land-and-Property-Record-Management-System',
    // ⚠️ MISSING: Add a project image to public/images/projects/land-registry.jpg
    image: '/images/projects/land-registry.jpg',
    date: '2024-01-01',
    desc: 'Blockchain-based land registry ensuring tamper-proof, transparent, and automated property transactions with fractional ownership support.',
    tech: ['Stellar Soroban', 'Rust', 'Smart Contracts'],
    featured: true,
  },
  {
    title: 'Alumni Management Portal',
    subtitle: 'College Networking and Recruitment Platform',
    link: 'https://github.com/TusharDarsena/alumni_management_02',
    // ⚠️ MISSING: Add a project image to public/images/projects/alumni-portal.jpg
    image: '/images/projects/alumni-portal.png',
    date: '2024-06-01',
    desc: 'Responsive alumni management system with LinkedIn search, Google Sheets integration, admin dashboard, and a job board for networking.',
    tech: ['MERN Stack', 'React', 'Tailwind CSS', 'Google Sheets API'],
    featured: true,
  },
];

export default data;
