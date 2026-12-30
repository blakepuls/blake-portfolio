import type { Metadata } from "next";
import ResumeDetail from "@/components/ResumeDetail";

const title = "Resume | Blake Puls";
const description =
  "Resume of Blake Puls, a full-stack software engineer working with .NET, React/Next.js, and Azure.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://blakepuls.dev/resume",
    images: ["https://blakepuls.dev/images/profile.gif"],
  },
};

export default function ResumePage() {
  return (
    <main className="tint flex-1">
      <div className="detail-shell">
        <ResumeDetail />
      </div>
    </main>
  );
}
