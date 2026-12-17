import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("mixed", "fr");
export default function Page() { return <GradeDetail grade="mixed" lang="fr" />; }
