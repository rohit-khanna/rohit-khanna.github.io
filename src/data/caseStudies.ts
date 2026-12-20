// Keep these anonymous: no employer, internal project names, traffic or cost figures.
export interface CaseStudy {
  id: string;
  title: string;
  role: string;
  tech: string[];
  problem: string;
  approach: string;
  outcome: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'shared-header-footer',
    title: 'One header and footer for a whole suite of apps',
    role: 'Proposed and led the redesign',
    tech: ['Web components', 'StencilJS', 'CMS integration'],
    problem:
      'A large consumer website was made up of many separate apps sharing one header and footer. The shared version was built from static Polymer components, so it was hard to change.',
    approach:
      'I proposed CMS-driven native web components. The tech leads disagreed on the stack, and some preferred Preact for its React-like developer experience. I built proofs of concept and wrote up the case for StencilJS: it also feels like React, and our component library already used it, so teams had somewhere to go for help. The architects backed it.',
    outcome:
      'Every app moved to the new version. Content authors now edit the header and footer in real time through the CMS, and sign-in state is handled in one place for all the apps.',
  },
  {
    id: 'app-to-web-sign-on',
    title: 'Single sign-on from mobile app to web',
    role: 'Contributor, monitoring and integration support',
    tech: ['AWS Lambda', 'Single sign-on'],
    problem:
      'Customers moving from a mobile app to a web page needed to stay signed in. The token hand-off tied the mobile and web teams closely together, so opening a new page from the app took coordination on both sides.',
   approach:
  'I helped build a small serverless service that handles the hand-off, so neither team depends on the other’s implementation. I added its monitoring and observability, and I support teams with integration and troubleshooting.',
      outcome:
      'The tight coupling is gone, and apps can be connected to new web pages quickly.',
  },
  {
    id: 'in-market-experiments',
    title: 'Testing new features on live traffic, safely',
    role: 'App lead',
    tech: ['Feature flags', 'Edge traffic shaping', 'A/B testing'],
    problem:
      'New features on high-traffic pages needed to be proven with real customers before everyone saw them.',
      approach:
  'I worked with the product team to agree what to test and how to roll it out, then led delivery of the experiments behind feature flags and request headers. Traffic was split at the network edge, and a cookie from the experimentation tool kept track of which visitors were in the test.',
       outcome:
      'New features on the shared header and on support pages were rolled out this way, in controlled steps instead of one big release.',
  },
];
