import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("mixed", "ar");
export default function Page() { return <GradeDetail grade="mixed" lang="ar" />; }
