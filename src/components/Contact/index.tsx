import { LuMail } from "react-icons/lu";

export default function Contact() {
  return (
    <section id="contact" className="section tint">
      <div className="section-shell flex flex-wrap items-center justify-between gap-6 sm:!py-[60px]">
        <div className="section-heading">
          <h2>Contact</h2>
          <p>
            If you want to learn more about me or my workflow feel free to reach
            out
          </p>
        </div>
        <a className="btn-primary" href="mailto:blake.puls@outlook.com">
          blake.puls@outlook.com
          <span className="btn-icon">
            <LuMail aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
