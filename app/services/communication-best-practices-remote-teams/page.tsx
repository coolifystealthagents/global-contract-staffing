import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Communication Best Practices for Remote Teams", "description": "The work includes guidelines for effective communication in remote contract teams, recommended communication tools and platforms.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/communication-best-practices-remote-teams"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/communication-best-practices-remote-teams.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="communication-best-practices-remote-teams")!; return <Landing s={s}/>}
