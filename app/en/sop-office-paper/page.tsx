import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("sop", "en");
export default function Page() { return <GradeDetail grade="sop" lang="en" />; }
