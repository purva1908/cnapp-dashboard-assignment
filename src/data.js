// Dashboard configuration: categories contain widget IDs; widget content is stored separately.
export const initialWidgets = {
  cloudAccounts: { id: 'cloudAccounts', title: 'Cloud Accounts', text: '2 Total accounts', kind: 'donut', metric: '2', caption: 'Connected (2)  •  Not Connected (2)', color: 'blue' },
  cloudRisk: { id: 'cloudRisk', title: 'Cloud Account Risk Assessment', text: '9659 Total', kind: 'donut', metric: '9659', caption: 'Failed (1689)  •  Warning (681)  •  Not available (36)  •  Passed (7253)', color: 'green' },
  namespace: { id: 'namespace', title: 'Top 5 Namespace Specific Alerts', text: 'No Graph data available!', kind: 'empty' },
  workload: { id: 'workload', title: 'Workload Alerts', text: 'No Graph data available!', kind: 'empty' },
  imageRisk: { id: 'imageRisk', title: 'Image Risk Assessment', text: '1470 Total Vulnerabilities', kind: 'bars' },
  imageSecurity: { id: 'imageSecurity', title: 'Image Security Issues', text: '2 Total Images', kind: 'bars' },
  compliance: { id: 'compliance', title: 'Compliance Overview', text: 'Compliance status across cloud accounts: 82% passed.', kind: 'text' },
  activity: { id: 'activity', title: 'Recent Activity', text: 'No recent activity to display.', kind: 'text' }
}

export const initialCategories = [
  { id: 'cspm', title: 'CSPM Executive Dashboard', widgetIds: ['cloudAccounts', 'cloudRisk'] },
  { id: 'cwpp', title: 'CWPP Dashboard', widgetIds: ['namespace', 'workload'] },
  { id: 'registry', title: 'Registry Scan', widgetIds: ['imageRisk', 'imageSecurity'] }
]