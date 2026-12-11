import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Effective Remote Team Workflows", "description": "The work includes customized workflow designs tailored for remote contract teams, integration of collaboration and project management tools.", "alternates": {"canonical": "https://globalcontractstaffing.com/services/effective-remote-team-workflows"}, "openGraph": {"images": ["https://globalcontractstaffing.com/service-photos/effective-remote-team-workflows.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="effective-remote-team-workflows")!; return <Landing s={s}/>}
