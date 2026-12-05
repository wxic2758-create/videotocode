import type {NativeRouteProps} from './registry';
import {Intro,Section,End} from './Copy';

export default function Terms({content}:NativeRouteProps){return <article className="rebuild-page"><Intro c={content}/><Section s={content.sections[0]}/><Section s={content.sections[1]}/><Section s={content.sections[2]}/><Section s={content.sections[3]}/><Section s={content.sections[4]}/><Section s={content.sections[5]}/><Section s={content.sections[6]}/><Section s={content.sections[7]}/><End c={content}/></article>}
