import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Data Entry Contract Services", "description": "The work includes provision of remote data entry professionals on contract, accurate and timely data entry and processing services.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/remote-data-entry-contract-staff"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/remote-data-entry-contract-staff.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-data-entry-contract-staff")!; return <Landing s={s}/>}
