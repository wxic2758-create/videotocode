import type {NativeRouteProps} from './registry';
import {Intro,Section,End,Text} from './Copy';
import Tool from './Tool';
export default function Home({content}:NativeRouteProps){return <article className="rebuild-page"><Intro c={content}/><section id="tool" aria-labelledby="workspace-heading"><h2 id="workspace-heading">{content.sections[0].title}</h2><Tool/><p><Text s={content.sections[0].body}/></p></section><Section s={content.sections[1]}/><Section s={content.sections[2]}/><Section s={content.sections[3]}/><Section s={content.sections[4]}/><End c={content}/></article>}
