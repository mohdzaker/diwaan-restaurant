
import { siteConfig, dishes, features, reviews, galleryImages } from '../data/mockData';
import Footer from '../components/Footer';

const StarRating = ({ stars }: { stars: number }) => {
  const full = Math.floor(stars);
  const half = stars % 1 >= 0.5;
  return (
    <div className="flex gap-0.5 text-primary" aria-label={`${stars} out of 5 stars`}>
      {Array.from({ length: full }).map((_, i) => (
        <span key={i} className="material-symbols-outlined fill-icon text-lg">star</span>
      ))}
      {half && <span className="material-symbols-outlined fill-icon text-lg">star_half</span>}
    </div>
  );
};

export default function LandingPage() {
  return (
    <div className="bg-surface">

      {/* ─── Hero ─── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4RgGrxoym_u5AnZHhPGKya-FIiitl9DkoDJ9bcXjeoe-q5IpRpaG_UA-HDqZlXpy--vvueQAqTsozHgYJKx4JFNDOCfYxwag5HF-rCbgiStTNRx_DWVPqX3Sq5JQ8q22-j5Vkyyz0juj5Js47A0KHhHcL7hDhd6me97-8LCS4xPwqN8nnx_EGcYIyAMH7UrsDCjIxVRa24HbkApRj6RdHEU0EKhJKH7kQCUXbk92ID2xpg53HG5kDRD1nGXdPb0E7VDuZ_d89umc2"
            alt="Traditional Arabian Mandi rice with slow-roasted lamb shank"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="max-w-2xl">
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
              <span className="material-symbols-outlined fill-icon text-primary text-base">star</span>
              <span className="font-semibold text-primary text-sm">{siteConfig.rating} Rating</span>
              <span className="text-on-surface-variant text-sm">· Newcastle's Finest Mandi</span>
            </div>

            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-on-surface leading-tight tracking-tighter mb-6">
              {siteConfig.tagline.split(' in ')[0]}{' '}
              <span className="gold-gradient-text">in Newcastle</span>
            </h1>

            <p className="text-on-surface-variant text-lg md:text-xl mb-10 leading-relaxed max-w-lg">
              Traditional flavors meet modern dining. Discover the soul of Arabian hospitality in the heart of Newcastle.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="gold-gradient text-on-primary px-8 py-3.5 rounded-lg font-semibold text-base hover:opacity-90 active:scale-95 transition-all duration-200"
                id="hero-view-menu"
              >
                View Menu
              </button>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-outline-variant text-on-surface px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-surface-container-high transition-all duration-200"
                id="hero-order-now"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── About ─── */}
      <section id="about" className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-square rounded-2xl overflow-hidden relative z-10 shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2ssh2D3ASJoYyyYMjHFtlrMHILKrWY3QwB6DVfDman2SpRhoZkS-p9b1QiEQLvUB3kKEBrd9R7Lq8960K-5V2D2hkozo3eHnV_A7_s-4sMeaOZ-R95FJWVw64Ac2HVb9y_NxhLejA6j6HjYIqgegW08sGwytt5_yBujwByNT6noFH9C1YyB2jecjtrwfcKZSl6zWxOmjevzTHoaxjOlXmJPgiM0CRfbynoOk38bdkqRgrM9F5s286dFA64E65m0VNsG2mjy8wrb-I"
                  alt="Traditional wood-fired clay oven for cooking Mandi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-primary/10 rounded-2xl -z-0 blur-2xl" />
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div>
                <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Heritage</p>
                <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-on-surface mb-4">
                  The Heritage of Diwaan
                </h2>
                <div className="w-16 h-0.5 gold-gradient rounded-full mb-6" />
              </div>
              <p className="text-primary/80 text-lg leading-relaxed italic border-l-2 border-primary/30 pl-4">
                "In every grain of rice and every tender piece of meat, there's a story of centuries-old tradition."
              </p>
              <p className="text-on-surface-variant text-base leading-relaxed">
                At Diwaan, we bring the authentic taste of the Arabian Peninsula to the streets of Newcastle. Our signature Mandi is cooked in a traditional-style pit, ensuring the meat is incredibly tender and the rice is infused with aromatic smoke and spices.
              </p>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Named after the traditional 'Diwaan' or gathering hall, our restaurant is designed to be a sanctuary of hospitality — where families and friends share more than just a meal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Signature Dishes ─── */}
      <section id="menu" className="py-24 md:py-32 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Specialties</p>
            <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-on-surface section-title-underline">
              Signature Dishes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {dishes.map((dish) => (
              <div
                key={dish.id}
                className="glass-card rounded-2xl overflow-hidden hover:border-primary/30 hover-lift group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-headline text-xl font-bold text-on-surface">{dish.name}</h3>
                    <span className="text-primary font-bold text-lg">{dish.price}</span>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface section-title-underline">
              Why Diwaan
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="text-center space-y-4 p-6 md:p-8 rounded-2xl bg-surface-container-high hover-lift transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto rounded-xl gold-gradient flex items-center justify-center">
                  <span className="material-symbols-outlined fill-icon text-on-primary text-2xl">{f.icon}</span>
                </div>
                <h4 className="font-headline text-base md:text-lg font-bold text-on-surface">{f.title}</h4>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Gallery ─── */}
      <section id="gallery" className="py-24 md:py-32 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Visual Journey</p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface section-title-underline">
              The Diwaan Gallery
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
            {galleryImages.map((img, i) => (
              <div key={i} className={`rounded-xl overflow-hidden group ${img.className}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Reviews ─── */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface section-title-underline">
              Guest Experiences
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.id} className="glass-card p-6 md:p-8 rounded-2xl flex flex-col gap-4">
                <StarRating stars={r.stars} />
                <p className="text-on-surface-variant leading-relaxed italic flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-outline-variant/20">
                  <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-on-primary font-bold text-sm shrink-0">
                    {r.initials}
                  </div>
                  <span className="font-semibold text-on-surface text-sm">{r.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact / Find Us ─── */}
      <section id="contact" className="py-24 md:py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Visit Us</p>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-2">Find Us</h2>
                <div className="w-16 h-0.5 gold-gradient rounded-full" />
              </div>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-0.5">location_on</span>
                  <div>
                    <p className="text-on-surface font-medium">{siteConfig.addressLine1}</p>
                    <p className="text-on-surface-variant">{siteConfig.addressLine2}</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary">mail</span>
                  <a href={`mailto:${siteConfig.email}`} className="text-on-surface hover:text-primary transition-colors">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary">call</span>
                  <a href={`tel:${siteConfig.phone}`} className="text-on-surface hover:text-primary transition-colors">
                    {siteConfig.phone}
                  </a>
                </li>
              </ul>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 gold-gradient text-on-primary px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 active:scale-95 transition-all duration-200"
                id="contact-get-directions"
              >
                <span className="material-symbols-outlined">directions</span>
                Get Directions
              </a>
            </div>

            <div className="h-80 md:h-[420px] rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2293.7!2d-1.649!3d54.978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487e7726e73cb3d7%3A0x0!2s68+Adelaide+Terrace%2C+Newcastle+upon+Tyne+NE4+5BD!5e0!3m2!1sen!2suk!4v1680000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(40%) brightness(0.8) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Diwaan restaurant location map"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
