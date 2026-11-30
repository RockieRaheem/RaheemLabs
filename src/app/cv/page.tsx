import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Curriculum vitae", robots: { index: false, follow: false } };

const roles = [
  "Black Python Devs Student Ambassador",
  "Stellar Ambassador",
  "AWS Student Builder Group Leader",
  "Zindi Ambassador",
  "IEEE CS SYP Micro Mentoring Ambassador",
  "IEEE CS SYP TechX Ambassador",
] as const;

export default function CvPage() {
  return <main id="main" className="cv-page">
    <header className="cv-header"><div><p className="cv-kicker">SOFTWARE ENGINEERING · PRODUCT · COMMUNITY</p><h1>Kamwanga Rahiim</h1><p className="cv-intro">Ugandan software-engineering student building useful digital products and helping more people discover technology through Stellar, AWS, Zindi, Black Python Devs, IEEE, and RaheemLabs communities.</p></div><address><span>Kampala, Uganda</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href="tel:+256704057370">+256 704 057 370</a><a href="https://www.linkedin.com/in/kamwanga-rahiim-b1b055271">LinkedIn / Kamwanga Rahiim</a><a href="https://github.com/RockieRaheem">GitHub / RockieRaheem</a></address></header>
    <div className="cv-body">
      <div className="cv-main">
        <section><h2>Selected product work</h2><article><div><h3>SisterCare</h3><span>Founder · Product builder</span></div><p>Built a digital-health platform for private menstrual-health guidance, wellbeing tracking, multilingual access, and verified counsellor support with explicit safety boundaries.</p></article><article><div><h3>RentiHub</h3><span>Full-stack developer</span></div><p>Developed a property-management system covering buildings, units, tenants, rent collection, maintenance, reporting, and tamper-evident records.</p></article><article><div><h3>DeniBook</h3><span>Group coordinator · Prioritisation lead</span></div><p>Coordinated an eight-person capstone team, led RICE feature prioritisation, and contributed to a five-screen prototype for small-trader credit records.</p></article><article><div><h3>SafeBoda iOS teardown</h3><span>Independent product analyst</span></div><p>Analysed booking-flow clarity for cash-conscious Kampala riders and produced prioritised, measurable recommendations without presenting proposals as shipped outcomes.</p></article></section>
        <section><h2>Recognition</h2><div className="cv-recognition"><p><strong>Winner</strong> IEEE TechX Bits & Bots Hackathon 2025</p><p><strong>Top 10</strong> SisterCare, AI Fest Hackathon 2026</p><p><strong>Honours graduate</strong> Early Career Foreign Policy Analysis programme</p></div></section>
      </div>
      <aside className="cv-side"><section><h2>Current roles</h2>{roles.map((role) => <p className="cv-role" key={role}>{role}</p>)}</section><section><h2>Core practice</h2><p>Website design</p><p>System development</p><p>Product thinking</p><p>Data analysis</p><p>AI prototyping</p><p>Technology education</p><p>Community mentoring</p></section><section><h2>Education</h2><p><strong>Software Engineering</strong><br />Current student</p></section><section><h2>Speaking & advocacy</h2><p>GitHub Copilot and agentic software engineering</p><p>Stellar ecosystem opportunities</p><p>Technology communities and mentorship</p></section></aside>
    </div>
    <footer><span>RAHEEMLABS · BUILD / LEARN / SHARE</span><span>Updated November 2026</span></footer>
  </main>;
}
