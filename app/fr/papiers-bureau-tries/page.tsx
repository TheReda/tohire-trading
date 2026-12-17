import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("sop", "fr");
export default function Page() { return <GradeDetail grade="sop" lang="fr" />; }
