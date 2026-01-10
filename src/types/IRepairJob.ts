export interface IRepairJob {
  _id: string;
  device: string;
  issue: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  aiDiagnosis?: string;
}
