// ==========================================
// 1. TYPE DEFINITIONS (The Data Shape)
// ==========================================

export type CandidateStatus = "New" | "Interviewing" | "Rejected";

export interface Candidate {
  id: string;
  name: string;
  role: string;
  status: CandidateStatus;
  desiredWage: number;
  dateApplied: string; // ISO String "YYYY-MM-DD"
}

// ==========================================
// 2. MOCK DATABASE (The Static Data)
// ==========================================

const CANDIDATE_DATA: Candidate[] = [
  {
    id: "c_1",
    name: "Sarah Jenkins",
    role: "Commercial Cleaner",
    status: "New",
    desiredWage: 22,
    dateApplied: "2023-11-15",
  },
  {
    id: "c_2",
    name: "Mike Ross",
    role: "Shift Supervisor",
    status: "Interviewing",
    desiredWage: 28,
    dateApplied: "2023-11-10",
  },
  {
    id: "c_3",
    name: "Elena Rodriguez",
    role: "Commercial Cleaner",
    status: "Rejected",
    desiredWage: 18,
    dateApplied: "2023-10-05",
  },
  {
    id: "c_4",
    name: "David Chen",
    role: "Floor Technician",
    status: "New",
    desiredWage: 25,
    dateApplied: "2023-11-18",
  },
  {
    id: "c_5",
    name: "Marcus Johnson",
    role: "Commercial Cleaner",
    status: "Interviewing",
    desiredWage: 20,
    dateApplied: "2023-11-12",
  },
  {
    id: "c_6",
    name: "Priya Patel",
    role: "Window Specialist",
    status: "New",
    desiredWage: 30,
    dateApplied: "2023-11-20",
  },
  {
    id: "c_7",
    name: "Tom Hiddleston",
    role: "General Cleaner",
    status: "Rejected",
    desiredWage: 45,
    dateApplied: "2023-09-15",
  },
  {
    id: "c_8",
    name: "Maria Garcia",
    role: "Shift Supervisor",
    status: "Interviewing",
    desiredWage: 26,
    dateApplied: "2023-11-01",
  },
  {
    id: "c_9",
    name: "James Wilson",
    role: "Commercial Cleaner",
    status: "New",
    desiredWage: 19,
    dateApplied: "2023-11-14",
  },
  {
    id: "c_10",
    name: "Linda Kim",
    role: "Floor Technician",
    status: "Rejected",
    desiredWage: 24,
    dateApplied: "2023-10-20",
  },
  {
    id: "c_11",
    name: "Robert Fox",
    role: "Janitor",
    status: "New",
    desiredWage: 21,
    dateApplied: "2023-11-16",
  },
  {
    id: "c_12",
    name: "Emily Blunt",
    role: "Commercial Cleaner",
    status: "Interviewing",
    desiredWage: 23,
    dateApplied: "2023-11-08",
  },
];

// ==========================================
// 3. FAKE API (The Server Simulation)
// ==========================================

export function fetchCandidates(): Promise<Candidate[]> {
  return new Promise((resolve, reject) => {
    // Simulate Network Delay (1.5s)
    setTimeout(() => {
      // Simulate Random Error (10% Chance)
      const shouldFail = Math.random() < 0.1;

      if (shouldFail) {
        reject(
          new Error(
            "Failed to connect to candidate database. Please try again."
          )
        );
      } else {
        // Success! Return the data array.
        resolve(CANDIDATE_DATA);
      }
    }, 1500);
  });
}
