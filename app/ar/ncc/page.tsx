import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("ncc", "ar");
export default function Page() { return <GradeDetail grade="ncc" lang="ar" />; }
