
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/mockData';
import Footer from '../components/Footer';

const sections = [
  { id: 'information-we-collect', title: '1. Information We Collect' },
  { id: 'how-we-use', title: '2. How We Use Your Information' },
  { id: 'data-sharing', title: '3. Data Sharing & Disclosure' },
  { id: 'cookies', title: '4. Cookies & Tracking' },
  { id: 'data-security', title: '5. Data Security' },
  { id: 'your-rights', title: '6. Your Rights' },
  { id: 'contact', title: '7. Contact Us' },
];

export default function PrivacyPolicy() {
  return (
    <div className="bg-surface min-h-screen">

      {/* Page Hero */}
      <div className="relative pt-28 pb-16 overflow-hidden bg-surface-container-lowest">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #d4af37 1px, transparent 1px), radial-gradient(circle at 80% 80%, #d4af37 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary text-sm mb-8 transition-colors"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Back to Home
          </Link>
          <div className="inline-flex items-center gap-2 glass-card px-3 py-1.5 rounded-full mb-4">
            <span className="material-symbols-outlined fill-icon text-primary text-sm">verified_user</span>
            <span className="text-xs text-primary font-medium tracking-wide">Legal Document</span>
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-3">
            Privacy Policy
          </h1>
          <p className="text-on-surface-variant">
            Last updated: <span className="text-primary font-medium">January 2025</span>
          </p>
          <div className="mt-6 p-4 rounded-xl bg-surface-container border border-outline-variant/20">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              At <span className="text-primary font-medium">{siteConfig.name}</span>, your privacy is our priority. This policy explains how we collect, use, and protect your personal data when you visit our website or dine with us.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sticky TOC */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-24 glass-card rounded-2xl p-5">
              <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-4">Contents</p>
              <nav aria-label="Privacy policy table of contents">
                <ul className="space-y-2">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-sm text-on-surface-variant hover:text-primary transition-colors duration-200 block py-1"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Policy Content */}
          <article className="flex-1 max-w-3xl prose-custom">
            <div className="space-y-12">

              <section id="information-we-collect">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">1</span>
                  Information We Collect
                </h2>
                <div className="space-y-4 text-on-surface-variant leading-relaxed">
                  <p>We collect information you provide directly to us, such as when you make a reservation, contact us via email, or interact with our website. This includes:</p>
                  <ul className="space-y-2 pl-4">
                    {['Name and contact information (email, phone number)', 'Reservation details (date, time, party size, dietary requirements)', 'Feedback and correspondence you send to us', 'Information collected through our website forms'].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="material-symbols-outlined fill-icon text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm">We also automatically collect technical data such as your IP address, browser type, and pages visited through cookies and similar tracking technologies.</p>
                </div>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="how-we-use">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">2</span>
                  How We Use Your Information
                </h2>
                <div className="space-y-3 text-on-surface-variant text-sm leading-relaxed">
                  <p>We use the information we collect to:</p>
                  <ul className="space-y-2 pl-4">
                    {[
                      'Process and confirm your table reservations',
                      'Respond to your enquiries and provide customer support',
                      'Improve our website, services, and dining experience',
                      'Send you relevant updates if you have opted in',
                      'Comply with legal obligations under UK law',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="material-symbols-outlined fill-icon text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="data-sharing">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">3</span>
                  Data Sharing &amp; Disclosure
                </h2>
                <div className="space-y-3 text-on-surface-variant text-sm leading-relaxed">
                  <p>We do not sell your personal data. We may share your information with trusted third parties only where necessary:</p>
                  <ul className="space-y-2 pl-4">
                    {[
                      'Service providers who assist in our business operations (e.g., reservation systems)',
                      'Law enforcement or regulatory authorities if required by law',
                      'Professional advisers such as lawyers or accountants',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="material-symbols-outlined fill-icon text-primary text-sm mt-0.5 shrink-0">check_circle</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="cookies">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">4</span>
                  Cookies &amp; Tracking
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Our website uses cookies to enhance your browsing experience. These include essential cookies for site functionality, analytics cookies to understand how visitors use our site (via Google Analytics), and preference cookies to remember your settings. You can control cookie preferences through your browser settings at any time.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="data-security">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">5</span>
                  Data Security
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure. We retain your data only as long as necessary for the purposes described in this policy or as required by law.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="your-rights">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">6</span>
                  Your Rights
                </h2>
                <div className="space-y-3 text-on-surface-variant text-sm leading-relaxed">
                  <p>Under the UK GDPR, you have the following rights regarding your personal data:</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      { icon: 'visibility', label: 'Right to Access' },
                      { icon: 'edit', label: 'Right to Rectification' },
                      { icon: 'delete', label: 'Right to Erasure' },
                      { icon: 'block', label: 'Right to Restrict Processing' },
                      { icon: 'download', label: 'Right to Data Portability' },
                      { icon: 'thumb_down', label: 'Right to Object' },
                    ].map((right) => (
                      <div key={right.label} className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-high">
                        <span className="material-symbols-outlined text-primary text-base">{right.icon}</span>
                        <span className="font-medium text-on-surface">{right.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="contact">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">7</span>
                  Contact Us
                </h2>
                <div className="p-6 rounded-2xl bg-surface-container-high border border-outline-variant/20">
                  <p className="text-on-surface-variant text-sm mb-4">
                    For any privacy-related enquiries or to exercise your rights, please contact our team:
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-primary">mail</span>
                      <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">{siteConfig.email}</a>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                      <span className="text-on-surface-variant">{siteConfig.address}</span>
                    </div>
                  </div>
                </div>
              </section>

            </div>
          </article>
        </div>
      </div>

      <Footer />
    </div>
  );
}
