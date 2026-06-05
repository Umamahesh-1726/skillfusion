import { Institute } from "./Institute";

export interface Course {
  id: number;
  courseName: string;
  category: string;
  description: string;
  duration: string;
  fees: number;
  mode: string;
  syllabus: string;
  placementSupport: string;
  certificateAvailable: boolean;
  institute: Institute;
}
