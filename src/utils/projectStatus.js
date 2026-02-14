/**
 * Project 1 shipment status.
 * Shipped only when: all 10 test checklist passed + all 3 artifact links provided.
 */

export function getProjectStatus(allTestsPassed, allLinksProvided) {
  if (allTestsPassed && allLinksProvided) return 'Shipped'
  if (allTestsPassed || allLinksProvided) return 'In Progress'
  return 'Not Started'
}
