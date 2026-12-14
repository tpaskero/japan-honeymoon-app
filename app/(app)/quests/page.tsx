import { Suspense } from 'react';
import { connection } from 'next/server';
import { getQuests } from '@/lib/data/queries';
import { SkyHead, Sheet } from '@/components/print/SkyHead';
import s from './quests.module.css';

export const metadata = { title: 'Quests · Honeymoon' };

const KIND = { 1: 'Side', 3: 'Main', 5: 'Boss' } as const;

async function QuestList() {
  await connection();
  const quests = await getQuests();
  const done = quests.filter((q) => q.done_at);
  const pts = done.reduce((a, q) => a + q.points, 0);
  const total = quests.reduce((a, q) => a + q.points, 0);
  const order = quests.toSorted((a, b) => Number(Boolean(a.done_at)) - Number(Boolean(b.done_at)) || b.points - a.points);
  return (
    <>
      <SkyHead place="Quests" line={`${pts} of ${total} points · played as a team`} slipPlace="日本" />
      <Sheet>
        <h2 className={s.title}>{done.length} of {quests.length} done</h2>
        <p className={s.meta}>Main 3 · Side 1 · Boss 5</p>
        <ul className={s.list}>
          {order.map((q) => (
            <li key={q.slug} className={s.row} data-done={q.done_at ? true : undefined}>
              <span className={s.name}>{q.title}</span>
              <span className={s.tag}>{KIND[q.points]} · +{q.points}</span>
            </li>
          ))}
        </ul>
      </Sheet>
    </>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<SkyHead place="Quests" />}>
      <QuestList />
    </Suspense>
  );
}
