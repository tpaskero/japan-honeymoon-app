import { SkyHead, Sheet } from './SkyHead';
import s from './placeholder.module.css';

/** A tab whose screen isn't built yet: says plainly what is coming. */
export function Placeholder({ place, line, title, body }: { place: string; line?: string; title: string; body: string }) {
  return (
    <>
      <SkyHead place={place} line={line} slipPlace="日本" />
      <Sheet>
        <h2 className={s.title}>{title}</h2>
        <p className={s.body}>{body}</p>
      </Sheet>
    </>
  );
}
