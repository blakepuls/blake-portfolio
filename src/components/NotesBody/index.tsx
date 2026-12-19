import type { Back } from "@/components/BackLink";
import Contents from "@/components/Contents";
import Markdown from "@/components/Markdown";
import type { Section } from "@/lib/markdown";

/** Rendered markdown with a contents list built from its headings. */
export default function NotesBody({
  sections,
  back,
  children,
}: {
  sections: Section[];
  back: Back;
  children: string;
}) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[16rem_minmax(0,52rem)] lg:gap-16">
      <Contents sections={sections} back={back} />
      <article className="min-w-0">
        <Markdown>{children}</Markdown>
      </article>
    </div>
  );
}
