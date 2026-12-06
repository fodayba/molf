/**
 * Central content file for the site.
 *
 * Copy supplied by the foundation for the brochure site. Photos live in public/images.
 */

export const site = {
  name: 'Make Our Leaders Foundation',
  shortName: 'MOL Foundation',
  tagline: 'Educate a Child, Build a Nation.',
  description:
    'We empower underprivileged children in Sierra Leone through education, so they can reach their full potential and become future leaders.',
  charityNumber: '1167909',
  /** ICO data protection registration number. Shown in the privacy policy once filled in. */
  icoNumber: '' as string,
  founded: 2013,
  contact: {
    email: 'info@makeourleaders.org',
    /** Main number, used for the "Call us" button in the mobile menu. */
    phone: '+44 7880 344408',
    offices: [
      {
        name: 'United Kingdom',
        note: 'Headquarters',
        address: ['6 Quenington Court, Ebley Close', 'London SE15 6BE'],
        phones: ['+44 7880 344408', '+44 7404 895106'],
      },
      {
        name: 'Sierra Leone',
        note: 'Freetown branch',
        address: ['7 Goderich Road, Lumley', 'Freetown'],
        phones: ['+232 77 744955', '+232 78 554427'],
      },
    ],
    /** Not stated on the previous website. Confirm before publishing. */
    hours: 'Monday to Friday, 9:00 to 17:00 GMT',
  },
  social: {
    facebook: 'https://www.facebook.com/Molfoundation2013/',
    instagram: 'https://www.instagram.com/makeourleaders',
    x: 'https://x.com/makeourleaders',
  },
}

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#members', label: 'Members' },
  { href: '#support', label: 'Support' },
  { href: '#contact', label: 'Contact' },
] as const

export type TeamMember = {
  name: string
  role: string
  bio: string
  photo: string
}

export const team: TeamMember[] = [
  {
    name: 'Isatu Mansaray',
    role: 'Founder & Executive Director',
    bio: 'A Sierra Leonean philanthropist and humanitarian, Isatu holds a degree in Business Administration from IPAM and a master’s in Corporate Governance from London South Bank University. She brings experience in management, marketing, banking and humanitarian work, and founded MOL Foundation in 2013 in the belief that education breaks the cycle of poverty.',
    photo: '/images/team/isatu-mansaray.jpg',
  },
  {
    name: 'Patrick Pratt',
    role: 'Deputy Executive Director',
    bio: 'A former British Army serviceman, Patrick is an Area Regional Manager for Ultimate Security Services and a Global Goodwill Ambassador. He holds degrees in Security Management, International Relations and Human Rights, and leads with kindness and humour.',
    photo: '/images/team/patrick-pratt.jpg',
  },
  {
    name: 'Albert Gbassah',
    role: 'Member',
    bio: 'Albert holds a BSc in Social Work and is an Advanced Practitioner in a Child Protection Team. He is committed to advocating for children and young people in Sierra Leone and to challenging the policies that hold them back.',
    photo: '/images/team/albert-gbassah.jpg',
  },
  {
    name: 'Henrietta Ngegba',
    role: 'Member',
    bio: 'Henrietta is a Senior Healthcare Professional with over 10 years’ experience caring for the elderly. Organised and committed, she is passionate about a world with equal opportunities for all, regardless of background.',
    photo: '/images/team/henrietta-ngegba.jpg',
  },
]

export const story = [
  'Isatu Mansaray founded MOL Foundation in London in 2013. Her work with children began in Sierra Leone, where after high school she joined the NGO Grassroots Empowerment for Self-Reliance.',
  'On a visit to Kambia, in the Northern Province, she saw children of school age carrying firewood, fetching water and working on building sites while their peers were in class. She started the foundation to give children like them a fair chance at an education.',
]

export const organisation =
  'We are a registered charity in the UK and Sierra Leone, overseen by a Board of Trustees, with our headquarters in London and a branch in Freetown. We are funded by members’ monthly contributions, donations from patrons and sponsors, and fundraising.'

export const mission =
  'To empower underprivileged children through scholarships, learning resources and the fight against hunger, so they grow into confident, self-reliant leaders.'

export const vision =
  'A society where every child has access to education, equal opportunities and the resources to become self-reliant.'

export const founderStatement = {
  text: 'Education is one of the greatest gifts we can give a child. When you sponsor a child’s education, you restore hope, unlock potential and invest in the leaders of tomorrow. Together, we can break the cycle of poverty.',
  quote: 'Giving is the master key to success in all aspects of human life, for it is in giving that we receive.',
  name: 'Isatu Mansaray',
  role: 'Founder & Executive Director',
}

export const values = [
  { title: 'Education', text: 'A fundamental right and a powerful tool for change.' },
  { title: 'Equality', text: 'Every child deserves a fair chance, whatever their circumstances.' },
  { title: 'Compassion', text: 'We serve children with kindness, dignity and respect.' },
  { title: 'Integrity', text: 'We are transparent, accountable and ethical.' },
  { title: 'Empowerment', text: 'We help children become confident, independent leaders.' },
]

export const supportItems = [
  'Gently used clothes and shoes',
  'Books and educational materials',
  'Toys in good condition',
  'Financial contributions of any amount',
]

export const donationMethods = {
  bank: {
    bankName: 'Santander',
    accountName: 'MOL LIMITED',
    accountNumber: '81397441',
    sortCode: '09-01-28',
  },
}
