import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'preliminary',
    name: 'Preliminary & Interpretation',
    order: 1,
    description: 'Citation, commencement, interpretation, and general provisions of the High Court Rules.',
    icon: 'book-open',
  },
  {
    id: 'writs-service',
    name: 'Writs & Service',
    order: 2,
    description: 'Writs of summons, originating processes, and service of documents.',
    icon: 'file-text',
  },
  {
    id: 'parties-pleadings',
    name: 'Parties & Pleadings',
    order: 3,
    description: 'Rules on parties to proceedings, joinder, pleadings, and amendment of pleadings.',
    icon: 'users',
  },
  {
    id: 'appearance-default',
    name: 'Appearance & Default',
    order: 4,
    description: 'Entry of appearance, consequences of non-appearance, and default judgments.',
    icon: 'log-in',
  },
  {
    id: 'interlocutory',
    name: 'Interlocutory Proceedings',
    order: 5,
    description: 'Summons, motions, interim injunctions, security for costs, and interlocutory applications.',
    icon: 'clock',
  },
  {
    id: 'discovery-evidence',
    name: 'Discovery & Evidence',
    order: 6,
    description: 'Discovery, inspection of documents, interrogatories, admissions, and evidence rules.',
    icon: 'search',
  },
  {
    id: 'trial-judgment',
    name: 'Trial & Judgment',
    order: 7,
    description: 'Trial procedures, setting down for trial, judgment, and orders of the court.',
    icon: 'award',
  },
  {
    id: 'appeals-enforcement',
    name: 'Appeals & Enforcement',
    order: 8,
    description: 'Appeals, execution of judgments, garnishee proceedings, and enforcement of orders.',
    icon: 'shield',
  },
  {
    id: 'special-proceedings',
    name: 'Special Proceedings',
    order: 9,
    description: 'Probate, administration, judicial review, habeas corpus, and other special procedures.',
    icon: 'star',
  },
  {
    id: 'costs-fees',
    name: 'Costs & Fees',
    order: 10,
    description: 'Taxation of costs, court fees, solicitor and client costs, and bills of costs.',
    icon: 'dollar-sign',
  },
];
