"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PageAtmosphere from "@/components/PageAtmosphere";
const items=[["/","Home"],["/about","About"],["/projects","Projects"],["/lab","Tech Lab"],["/contact","Contact"]];
export default function SiteNav(){const path=usePathname();return <><PageAtmosphere/><header className="site-nav"><Link href="/" className="site-brand"><span className="brand-glyph">Y</span><span>YOGESH<span className="brand-dot">.</span>DEV</span></Link><nav aria-label="Main navigation">{items.map(([href,label])=><Link key={href} href={href} className={(path===href||(href==="/projects"&&path.startsWith("/projects/"))?"active ":"")+"nav-link"}>{label}</Link>)}</nav><a className="nav-availability" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><i/> OPEN TO OPPORTUNITIES</a></header></>}
