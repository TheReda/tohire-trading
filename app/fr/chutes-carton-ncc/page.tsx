import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("ncc", "fr");
export default function Page() { return <GradeDetail grade="ncc" lang="fr" />; }
