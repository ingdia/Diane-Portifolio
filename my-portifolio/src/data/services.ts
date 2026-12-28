import api from '../assets/services/api.webp'
import machineLearning from '../assets/services/machine-learning.webp'
import mobile from '../assets/services/mobile.webp'
import web from '../assets/services/web.webp'

export interface Service {
  name: string
  summary: string
  image: { src: string; alt: string }
  /** Slugs of the projects that show this kind of work. */
  examples: string[]
}

export const services: Service[] = [
  {
    name: 'Web apps',
    summary: 'Websites, dashboards and online platforms, with sign-in and a different view for each kind of user.',
    image: { src: web, alt: 'The AuditInsight website, showing how ready a company is for its audit' },
    examples: ['auditinsight', 'dse-me'],
  },
  {
    name: 'Mobile apps',
    summary: 'Flutter apps with live location, messaging, and screens that keep working when the connection drops.',
    image: { src: mobile, alt: 'The SafeRide sign-in screen and the ALU Spark analytics screen on two phones' },
    examples: ['saferide', 'alu-spark'],
  },
  {
    name: 'APIs and databases',
    summary: 'The part behind the screen: accounts, records, private files and mobile money payments.',
    image: { src: api, alt: 'Code from the EDU-Bridge API that lets an admin upload a school report' },
    examples: ['auditinsight', 'edu-bridge'],
  },
  {
    name: 'Machine learning',
    summary: 'Models trained on your own data, with an API and a simple page so people can use them.',
    image: { src: machineLearning, alt: 'The Document Classifier recognising a scanned page as an email' },
    examples: ['document-classifier'],
  },
]
