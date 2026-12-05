import type {NativeRouteProps} from './registry';
import {Intro,Section,End} from './Copy';
import Message from './Message';
export default function Contact({content}:NativeRouteProps){return <article className="rebuild-page"><Intro c={content}/><Section s={content.sections[0]}/><Message/><Section s={content.sections[1]}/><Section s={content.sections[2]}/><End c={content}/></article>}
