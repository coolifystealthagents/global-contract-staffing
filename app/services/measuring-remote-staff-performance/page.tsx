import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Measuring Remote Staff Performance", "description": "The work includes performance tracking frameworks suitable for remote contract staff, metrics and KPIs tailored to contract roles.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/measuring-remote-staff-performance"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/measuring-remote-staff-performance.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="measuring-remote-staff-performance")!; return <Landing s={s}/>}
