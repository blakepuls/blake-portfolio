import type { ReactNode } from "react";
import BackLink from "@/components/BackLink";
import { Difficulty, DifficultyCubes, WriteupGrid } from "@/components/HTB";
import NotesBody from "@/components/NotesBody";
import type { Writeup } from "@/lib/content";

const OTHER_MACHINE_COUNT = 4;

const BACK = { href: "/#security", label: "All machines" };

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[14.5px] text-[color:var(--dim)]">{label}</dt>
      <dd className="text-xl font-extrabold leading-snug">{children}</dd>
    </div>
  );
}

/** One machine's writeup, for both its page and the homepage. */
export default function WriteupDetail({
  writeup,
  published,
}: {
  writeup: Writeup;
  published: Writeup[];
}) {
  const index = published.indexOf(writeup);
  // Carry on from this machine and wrap, so every writeup gets linked.
  const others = [
    ...published.slice(index + 1),
    ...published.slice(0, index),
  ].slice(0, OTHER_MACHINE_COUNT);

  return (
    <>
      <header className="flex flex-col items-start">
        <BackLink back={BACK} />
        <h1 className="detail-title mt-3">{writeup.name}</h1>
        <dl className="glass mt-7 flex w-full flex-wrap rounded-[5px]">
          <div className="flex items-center gap-3.5 py-4 pl-5 pr-7">
            <DifficultyCubes
              difficulty={writeup.difficulty}
              className="h-14 w-14"
            />
            <Fact label="Difficulty">
              <Difficulty difficulty={writeup.difficulty} />
            </Fact>
          </div>
          <div className="flex items-center border-l border-[color:var(--line)] px-7 py-4">
            <Fact label="System">{writeup.os}</Fact>
          </div>
          <div className="hidden items-center border-l border-[color:var(--line)] px-7 py-4 sm:flex">
            <Fact label="Platform">HackTheBox</Fact>
          </div>
        </dl>
      </header>

      <NotesBody sections={writeup.sections} back={BACK}>
        {writeup.body}
      </NotesBody>

      <section className="pt-6">
        <h2 className="text-xl font-extrabold">Other machines</h2>
        <div className="glass mt-5 overflow-hidden rounded-[5px]">
          <WriteupGrid writeups={others} />
        </div>
      </section>
    </>
  );
}
