import {Sheet,Section} from './Sheet';
import {ScorePage} from './ScorePage';
import type {NativeRouteProps} from './registry';
export default function Home({content}:NativeRouteProps){return <Sheet content={content}><ScorePage/>{content.sections.map(s=><Section key={s.id} s={s}/>)}<p>Last updated: <time dateTime="2026-12-05">December 5, 2026</time></p></Sheet>}
