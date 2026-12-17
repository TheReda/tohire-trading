import GradeDetail, { gradeMetadata } from "../../../components/GradeDetail";
export const metadata = gradeMetadata("occ", "fr");
export default function Page() { return <GradeDetail grade="occ" lang="fr" />; }
