import type {NativeRouteProps} from "./registry";
import {Sheet,Section} from "./Sheet";
export default function Privacy({content}:NativeRouteProps){return <Sheet content={content}>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Sheet>}
