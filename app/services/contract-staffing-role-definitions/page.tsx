import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Contract Staffing Role Definitions", "description": "The work includes detailed role descriptions tailored for remote contract positions, guidelines for aligning contract roles with business objectives.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/contract-staffing-role-definitions"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/contract-staffing-role-definitions.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="contract-staffing-role-definitions")!; return <Landing s={s}/>}
