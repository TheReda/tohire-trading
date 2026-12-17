import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("sop", "ar");
export default function Page() { return <GradeDetail grade="sop" lang="ar" />; }
