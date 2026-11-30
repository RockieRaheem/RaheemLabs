import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Curriculum vitae", robots: { index: false, follow: false } };

export default function CvPage() {
  return <main id="main" className="cv-page">
    <header><div><p>CURRICULUM VITAE</p><h1>Kamwanga<br />Rahiim</h1></div><div><strong>{profile.role}</strong><span>Kampala, Uganda</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href="https://www.linkedin.com/in/kamwanga-rahiim-b1b055271">LinkedIn profile</a><a href="https://github.com/RockieRaheem">github.com/RockieRaheem</a></div></header>
    <section><h2>Profile</h2><p>{profile.shortBio} I value honest product reasoning, maintainable systems, and technology that responds to real needs.</p></section>
    <div className="cv-columns"><section><h2>Selected projects</h2><article><h3>SisterCare</h3><p>Digital-health platform combining private AI-assisted conversation, wellbeing tracking, multilingual access, and verified counsellor support with explicit safety boundaries.</p></article><article><h3>RentiHub</h3><p>Commercial property-management system for buildings, units, tenants, rent collection, maintenance, reporting, and tamper-evident records.</p></article><article><h3>DeniBook</h3><p>Group product capstone for small-trader credit records. Coordinated discussions, led feature prioritisation, and contributed to the five-screen prototype.</p></article><article><h3>SafeBoda product teardown</h3><p>Independent iOS booking-flow analysis focused on fare clarity, rider review, prioritised improvements, and measurable validation.</p></article></section><section><h2>Leadership & community</h2>{profile.accolades.slice(0, 5).map((item) => <p className="cv-item" key={item}>{item}</p>)}<h2>Capabilities</h2><p>Website design · System development · Data analysis · Software setup · Technology education · AI prototyping · Product thinking · Community mentoring</p><h2>Education</h2><p><strong>Software Engineering Student</strong><br />Current</p></section></div>
    <footer><span>Supporting project evidence is available in the RaheemLabs portfolio.</span><span>Updated November 2026</span></footer>
  </main>;
}
