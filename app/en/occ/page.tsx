import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("occ", "en");
export default function Page() { return <GradeDetail grade="occ" lang="en" />; }
