
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/mockData';
import Footer from '../components/Footer';

const sections = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'use-of-website', title: '2. Use of Website' },
  { id: 'reservations', title: '3. Reservations & Bookings' },
  { id: 'intellectual-property', title: '4. Intellectual Property' },
  { id: 'disclaimers', title: '5. Disclaimers' },
  { id: 'liability', title: '6. Limitation of Liability' },
  { id: 'governing-law', title: '7. Governing Law' },
  { id: 'changes', title: '8. Changes to Terms' },
  { id: 'contact', title: '9. Contact' },
];

export default function TermsConditions() {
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
            <span className="material-symbols-outlined fill-icon text-primary text-sm">gavel</span>
            <span className="text-xs text-primary font-medium tracking-wide">Legal Document</span>
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-on-surface-variant">
            Last updated: <span className="text-primary font-medium">January 2025</span>
          </p>
          <div className="mt-6 p-4 rounded-xl bg-surface-container border border-outline-variant/20">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Please read these Terms and Conditions carefully before using the{' '}
              <span className="text-primary font-medium">{siteConfig.website}</span> website or making a reservation at{' '}
              <span className="text-primary font-medium">{siteConfig.name}</span>. By accessing our website, you agree to be bound by these terms.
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
              <nav aria-label="Terms and conditions table of contents">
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

          {/* Terms Content */}
          <article className="flex-1 max-w-3xl">
            <div className="space-y-12">

              <section id="acceptance">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">1</span>
                  Acceptance of Terms
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  By accessing or using our website at <a href={`https://${siteConfig.website}`} className="text-primary hover:underline">{siteConfig.website}</a>, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions, as well as our Privacy Policy. If you do not agree to these terms, please do not use our website or services.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="use-of-website">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">2</span>
                  Use of Website
                </h2>
                <div className="space-y-3 text-on-surface-variant text-sm leading-relaxed">
                  <p>You agree to use this website only for lawful purposes. You must not:</p>
                  <ul className="space-y-2 pl-4">
                    {[
                      'Use the site in any way that violates applicable local, national or international laws',
                      'Transmit unsolicited commercial communications (spam)',
                      'Attempt to gain unauthorised access to any part of the website',
                      'Use automated tools to scrape, crawl, or index our content without permission',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="material-symbols-outlined fill-icon text-primary text-sm mt-0.5 shrink-0">block</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="reservations">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">3</span>
                  Reservations &amp; Bookings
                </h2>
                <div className="space-y-3 text-on-surface-variant text-sm leading-relaxed">
                  <p>When making a reservation through our website or by contacting us directly:</p>
                  <ul className="space-y-2 pl-4">
                    {[
                      'Reservation requests are subject to availability and confirmation from our team',
                      'Please inform us of any dietary requirements or allergies at the time of booking',
                      'We request that cancellations be made at least 24 hours in advance',
                      'We reserve the right to refuse service in circumstances beyond our control',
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

              <section id="intellectual-property">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">4</span>
                  Intellectual Property
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  All content on this website, including text, photography, logos, graphics, and design, is the intellectual property of {siteConfig.name} or its content suppliers and is protected by UK and international copyright laws. You may not reproduce, distribute, or use any content without our prior written permission.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="disclaimers">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">5</span>
                  Disclaimers
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Our website and its content are provided "as is" without any warranties of any kind, either express or implied. We do not warrant that the website will be error-free, secure, or continuously available. Menu items, prices, and opening hours shown on the website are subject to change without notice. Always confirm details by contacting us directly.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="liability">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">6</span>
                  Limitation of Liability
                </h2>
                <div className="p-4 rounded-xl bg-surface-container-high border border-outline-variant/20">
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    To the fullest extent permitted by law, {siteConfig.name} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your access to or use of our website. Our total liability to you for any direct damages shall not exceed the amount you paid for the specific service giving rise to the claim.
                  </p>
                </div>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="governing-law">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">7</span>
                  Governing Law
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  These Terms and Conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="changes">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">8</span>
                  Changes to Terms
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes your acceptance of the new terms. We therefore encourage you to review these terms periodically.
                </p>
              </section>

              <div className="border-t border-outline-variant/20" />

              <section id="contact">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-on-primary text-sm font-bold shrink-0">9</span>
                  Contact
                </h2>
                <div className="p-6 rounded-2xl bg-surface-container-high border border-outline-variant/20">
                  <p className="text-on-surface-variant text-sm mb-4">
                    If you have any questions about these terms, please contact us:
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
