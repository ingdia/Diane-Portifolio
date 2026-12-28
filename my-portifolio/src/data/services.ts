import type { Turns } from '../components/patterns'

export interface Service {
  name: string
  summary: string
  turns: Turns
  /** Slugs of the projects that show this kind of work. */
  examples: string[]
}

export const services: Service[] = [
  {
    name: 'Web apps',
    summary: 'Websites, dashboards and online platforms, with sign-in and a different view for each kind of user.',
    turns: [2, 3, 1, 0],
    examples: ['auditinsight', 'dse-me'],
  },
  {
    name: 'Mobile apps',
    summary: 'Flutter apps with live location, messaging, and screens that keep working when the connection drops.',
    turns: [0, 1, 2, 3],
    examples: ['saferide', 'alu-spark'],
  },
  {
    name: 'APIs and databases',
    summary: 'The part behind the screen: accounts, records, private files and mobile money payments.',
    turns: [1, 3, 2, 0],
    examples: ['auditinsight', 'edu-bridge'],
  },
  {
    name: 'Machine learning',
    summary: 'Models trained on your own data, with an API and a simple page so people can use them.',
    turns: [1, 0, 2, 3],
    examples: ['document-classifier'],
  },
]
