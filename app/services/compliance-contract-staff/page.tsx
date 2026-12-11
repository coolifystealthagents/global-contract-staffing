import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Contract Staffing for Compliance Tasks", "description": "The work includes remote contract staff trained in compliance regulations and standards, ongoing monitoring and reporting of compliance tasks.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/compliance-contract-staff"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/compliance-contract-staff.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="compliance-contract-staff")!; return <Landing s={s}/>}
