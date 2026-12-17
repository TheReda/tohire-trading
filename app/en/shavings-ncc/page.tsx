import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("ncc", "en");
export default function Page() { return <GradeDetail grade="ncc" lang="en" />; }
