import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

/** Where a project or writeup was opened from. */
export type Back = { href: string; label: string };

/** On the homepage, Showcase catches this and returns to the clicked card. */
export default function BackLink({ back }: { back: Back }) {
  return (
    <Link href={back.href} data-back="" className="text-link">
      <LuArrowLeft aria-hidden="true" />
      {back.label}
    </Link>
  );
}
