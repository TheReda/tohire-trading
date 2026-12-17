import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("mixed", "en");
export default function Page() { return <GradeDetail grade="mixed" lang="en" />; }
