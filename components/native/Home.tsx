import {Sheet,Section} from './Sheet';
import {ScorePage} from './ScorePage';
import type {NativeRouteProps} from './registry';
export default function Home({content}:NativeRouteProps){return <Sheet content={content}><ScorePage/>{content.sections.map(s=><Section key={s.id} s={s}/>)}</Sheet>}
