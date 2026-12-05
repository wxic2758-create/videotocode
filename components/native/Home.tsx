import type {NativeRouteProps} from './registry';
import {Intro,Section,End} from './Copy';
import Tool from './Tool';
export default function Home({content}:NativeRouteProps){return <article className="rebuild-page"><Intro c={content}/><Tool/><Section s={content.sections[0]}/><Section s={content.sections[1]}/><Section s={content.sections[2]}/><Section s={content.sections[3]}/><Section s={content.sections[4]}/><End c={content}/></article>}
