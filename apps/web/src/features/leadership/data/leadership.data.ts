import type { Leader } from '../interfaces/leader.interface';
import type { LeadershipTerm } from '../interfaces/leadership-term.interface';

export const facultyCoordinator: Leader = {
  name: 'Dr. Subhasish Banerjee',
  department: 'Department of Computer Science and Engineering',
  photoUrl: '/images/leadership/subhasish-banerjee.jpg',
};

export const leadershipTerms: LeadershipTerm[] = [
  {
    session: '2026–27',
    president: {
      name: 'Vinay Pal',
      photoUrl: '/images/leadership/vinay-pal.jpg',
      links: [{ label: 'GitHub', url: 'https://github.com/palvk4469' }],
    },
    vicePresident: {
      name: 'Disha Shaw',
      photoUrl: '/images/leadership/disha-shaw.jpg',
    },
    secretary: {
      name: 'Fredy Deory',
      photoUrl: '/images/leadership/fredy-deory.jpg',
    },
  },
  {
    session: '2025–26',
    president: { name: 'Karan Kumar Sah' },
    vicePresident: { name: 'Kaushal Kumar' },
  },
];
