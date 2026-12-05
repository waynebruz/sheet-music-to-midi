import type {NativeRouteProps} from "./registry";
import {Sheet,Section} from "./Sheet";
import {Message} from "./Message";
export default function Contact({content}:NativeRouteProps){return <Sheet content={content}><Message/>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Sheet>}
