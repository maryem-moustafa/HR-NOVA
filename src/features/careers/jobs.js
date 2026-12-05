export const JOBS = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    department: "IT Department",
    short: "IT",
    location: "Cairo",
    type: "Full Time",
    description:
      "We are looking for a skilled software Engineer to join our development team. You will work on innovative projects and help build scalable solutions.",
    responsibilities: [
      "Develop and maintain software applications",
      "Collaborate with cross-functional teams",
      "Improve system performance and fix bugs",
    ],
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "2+ years of relevant experience",
      "Strong problem-solving skills",
    ],
  },
  {
    id: "hr-specialist",
    title: "HR Specialist",
    department: "HR Department",
    short: "HR",
    location: "Giza",
    type: "Full Time",
    description:
      "We are looking for an HR Specialist to support hiring, employee relations, and the day-to-day people operations of HR Nova.",
    responsibilities: [
      "Support recruitment from posting a role through to offer",
      "Answer employee questions about policies and benefits",
      "Keep people records accurate and up to date",
      "Help run onboarding for new joiners",
    ],
    requirements: [
      "Bachelor's degree in Human Resources or a related field",
      "1+ years of experience in an HR team",
      "Clear written and spoken communication",
    ],
  },
  {
    id: "marketing-specialist",
    title: "Marketing Specialist",
    department: "Marketing Department",
    short: "Marketing",
    location: "Alexandria",
    type: "Full Time",
    description:
      "We are looking for a Marketing Specialist to plan campaigns, tell the HR Nova story, and help more people find our open roles.",
    responsibilities: [
      "Plan and run campaigns across web and social channels",
      "Write clear copy for careers and company pages",
      "Track campaign results and share what is working",
      "Work with design and hiring teams on launches",
    ],
    requirements: [
      "Bachelor's degree in Marketing or a related field",
      "2+ years of experience in marketing",
      "A portfolio of campaigns or content you have shipped",
    ],
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    department: "Sales Department",
    short: "Sales",
    location: "Cairo",
    type: "Full Time",
    description:
      "We are looking for a Sales Executive to build relationships with new clients and help teams adopt HR Nova.",
    responsibilities: [
      "Find and qualify new client opportunities",
      "Run product conversations and follow up on proposals",
      "Keep the pipeline accurate in our sales tools",
      "Work with the product team on client feedback",
    ],
    requirements: [
      "2+ years of experience in B2B sales",
      "Comfort presenting to clients in person and online",
      "A clear, organized way of working",
    ],
  },
  {
    id: "project-manager",
    title: "Project Manager",
    department: "Project Department",
    short: "Project",
    location: "New Cairo",
    type: "Full Time",
    description:
      "We are looking for a Project Manager to keep delivery on track, align teams, and make sure work ships on time.",
    responsibilities: [
      "Plan project scope, timeline, and owners",
      "Run standups and keep risks visible",
      "Coordinate design, engineering, and HR stakeholders",
      "Report progress in plain language",
    ],
    requirements: [
      "3+ years of experience managing software or operations projects",
      "Experience with a delivery tracker such as Jira or Linear",
      "Calm communication when plans change",
    ],
  },
  {
    id: "accountant",
    title: "Accountant",
    department: "Finance Department",
    short: "Finance",
    location: "Cairo",
    type: "Full Time",
    description:
      "We are looking for an Accountant to keep our books accurate and help the team understand how the company is spending.",
    responsibilities: [
      "Record invoices, expenses, and payroll entries",
      "Prepare monthly reports for the leadership team",
      "Reconcile accounts and flag mismatches early",
      "Support the yearly audit with clean records",
    ],
    requirements: [
      "Bachelor's degree in Accounting or Finance",
      "2+ years of experience in accounting",
      "Careful attention to numbers and deadlines",
    ],
  },
];

export function findJob(id) {
  return JOBS.find((job) => job.id === id);
}
