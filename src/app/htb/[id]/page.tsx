import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WriteupDetail from "@/components/WriteupDetail";
import { getPublishedWriteups } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedWriteups().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const writeup = getPublishedWriteups().find((item) => item.id === id);
  if (!writeup) return {};
  const title = `${writeup.name} HTB writeup | Blake Puls`;
  const description = `HackTheBox writeup for ${writeup.name} (${writeup.os}, ${writeup.difficulty}).`;
  return {
    title,
    description,
    openGraph: { title, description, url: `https://blakepuls.dev/htb/${id}` },
  };
}

export default async function WriteupPage({ params }: Props) {
  const { id } = await params;
  const published = getPublishedWriteups();
  const writeup = published.find((item) => item.id === id);
  if (!writeup) notFound();

  return (
    <main className="tint flex-1">
      <div className="detail-shell">
        <WriteupDetail writeup={writeup} published={published} />
      </div>
    </main>
  );
}
