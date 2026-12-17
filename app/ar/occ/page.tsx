import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("occ", "ar");
export default function Page() { return <GradeDetail grade="occ" lang="ar" />; }
