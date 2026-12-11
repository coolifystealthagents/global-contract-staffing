import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Contract Staffing for Customer Retention", "description": "The work includes remote customer retention specialists, loyalty program management and execution.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/customer-retention-contract-staff"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/customer-retention-contract-staff.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-retention-contract-staff")!; return <Landing s={s}/>}
