import { company, footerLinks } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-night text-[#C9D4E0]">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-10 pt-16 text-sm leading-relaxed md:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <img src="/images/logo-full.jpg" alt="Nextra Technologies Ltd" className="w-48 rounded-xl" />
          <p className="mt-4">
            Solar energy and surveillance systems, supplied and installed by {company.name}.
          </p>
        </div>

        <nav aria-label="Company">
          <p className="mb-3 font-heading font-semibold text-white">Company</p>
          <ul className="flex flex-col gap-2">
            {footerLinks.company.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Solutions">
          <p className="mb-3 font-heading font-semibold text-white">Solutions</p>
          <ul className="flex flex-col gap-2">
            {footerLinks.solutions.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-heading font-semibold text-white">Get in touch</p>
          <p>{company.phone}</p>
          <p>{company.email}</p>
          <p>{company.address}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] border-t border-[#2A3370] px-5 py-6 text-[13px] md:px-8">
        © {new Date().getFullYear()} {company.name} ({company.rcNumber}). All rights reserved.
      </div>
    </footer>
  );
}
