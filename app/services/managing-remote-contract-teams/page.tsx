import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Managing Remote Contract Teams", "description": "The work includes strategies and best practices for managing remote contract teams, tools and processes to monitor team performance and productivity.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/managing-remote-contract-teams"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/managing-remote-contract-teams.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="managing-remote-contract-teams")!; return <Landing s={s}/>}
