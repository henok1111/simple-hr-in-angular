export interface Salary {
  id: number;
  departmentId: number; // link to department
  month: string;
  year: number;
  amount: number;
}
