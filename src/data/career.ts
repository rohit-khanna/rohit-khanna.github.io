export interface Role {
  title: string;
  dates: string;
  points: string[];
}

export interface Employer {
  name: string;
  dates: string;
  location: string;
  roles: Role[];
}

export const career: Employer[] = [
  {
    name: 'Comcast',
    dates: '2023 – present',
    location: 'Philadelphia, USA',
    roles: [
      {
        title: 'Tech Lead',
        dates: 'Jun 2025 – present',
        points: [
          'Lead the frontend for Xfinity’s customer self-service suite: device troubleshooting, help articles and connection status.',
          'Own release and delivery cadence, and act as the technical escalation point across product, design and engineering.',
          'Introducing spec-driven development to the team, with AI-generated code peer-reviewed and tested before it merges.',
        ],
      },
      {
        title: 'Dev Lead',
        dates: 'Jun 2023 – Jun 2025',
        points: [
          'Built and scaled the suite’s React applications, which help customers solve problems without calling support.',
          'Mentored engineers, and hired contractors who grew into offshore leads.',
        ],
      },
    ],
  },
  {
    name: 'Nagarro',
    dates: '2019 – 2023',
    location: 'Gurugram, India, then USA',
    roles: [
      {
        title: 'Senior Developer',
        dates: 'Jul 2022 – Jun 2023',
        points: [
          'Architected a microfrontend dashboard (Module Federation) showing occupancy and energy use for a global smart-lighting company.',
        ],
      },
      {
        title: 'Senior Staff Engineer',
        dates: 'Jul 2021 – Jun 2022',
        points: [
          'Led frontend development of a customer analytics product for mid-size banks and a campaign-tracking product for marketing leaders.',
        ],
      },
      {
        title: 'Staff Engineer',
        dates: 'Jul 2019 – Jul 2021',
        points: [
          'Led the frontend team that rebuilt a case-management platform, bringing three internal systems into one data flow.',
        ],
      },
    ],
  },
  {
    name: 'Wonderment Apps',
    dates: '2019',
    location: 'Noida, India',
    roles: [
      {
        title: 'Senior Developer',
        dates: 'Feb 2019 – Jul 2019',
        points: [
          'Led the India frontend team building reusable React and GraphQL components for an entertainment company’s audition platform.',
        ],
      },
    ],
  },
  {
    name: 'Publicis Sapient',
    dates: '2018 – 2019',
    location: 'Noida, India',
    roles: [
      {
        title: 'Senior Associate',
        dates: 'Jul 2018 – Feb 2019',
        points: ['Delivered frontend applications and dashboards for enterprise clients.'],
      },
    ],
  },
  {
    name: 'Sopra Steria',
    dates: '2011 – 2018',
    location: 'India, UK, Belgium and Singapore',
    roles: [
      {
        title: 'Graduate engineer to Lead Developer',
        dates: 'Jul 2011 – Jul 2018',
        points: [
          'Delivered for banking, airline, telecom and government clients in four countries, including on site in the UK.',
          'Started in reporting and web services, then moved to the frontend.',
        ],
      },
    ],
  },
];

export const education = 'B.Tech in Computer Science, GGSIPU Delhi, 2011';
