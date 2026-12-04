import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Globe2,
  Hotel,
  Instagram,
  Menu,
  Phone,
  Plane,
  Plus,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  contact,
  destinationContent,
  faqs,
  services,
  text,
  reviews,
  publishedReviews,
  type Language,
  type Destination,
} from "@/lib/travel-content";
import logo from "@/assets/alnaseem-logo.jpg.asset.json";
import heroPhoto from "@/assets/santorini-oia-panorama.jpg.asset.json";
import coast from "@/assets/alexandria-coast.jpg.asset.json";
import cairo from "@/assets/cairo-historic-skyline.jpg.asset.json";
import iran from "@/assets/iran.jpg.asset.json";
import iraq from "@/assets/iraq.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "النسيم للسفر والسياحة | Al Naseem Travel & Tourism, Bahrain" },
      {
        name: "description",
        content:
          "اكتشف وجهات جديدة مع النسيم للسفر والسياحة في البحرين. رحلات جماعية، حجوزات طيران وفنادق، والمساعدة في التأشيرات.",
      },
      { property: "og:title", content: "النسيم للسفر والسياحة | Al Naseem Travel & Tourism" },
      {
        property: "og:description",
        content: "Group trips, flights, hotels and visa assistance from Bahrain with Al Naseem.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const photos: Record<string, string> = { egypt: cairo.url, iran: iran.url, iraq: iraq.url };
const serviceIcons = [Users, Plane, Hotel, ShieldCheck];
const navItems = [
  ["home", "الرئيسية", "Home"],
  ["about", "من نحن", "About"],
  ["destinations", "الوجهات", "Destinations"],
  ["trips", "الرحلات", "Trips"],
  ["services", "الخدمات", "Services"],
  ["contact", "تواصل معنا", "Contact"],
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.04L2 22l5.1-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.03.9.9-2.95-.2-.31A8.12 8.12 0 1 1 12.04 20.1Zm4.45-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Index() {
  const [lang, setLang] = useState<Language>("ar");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selected, setSelected] = useState<Destination | null>(null);
  const [tripDestination, setTripDestination] = useState<string>("egypt");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [active, setActive] = useState("home");
  const ar = lang === "ar";
  const t = (arabic: string, english: string) => (ar ? arabic : english);
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const approvedReviews = publishedReviews(reviews);
  const featured =
    destinationContent.find((d) => d.id === tripDestination) ?? destinationContent[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
  }, [lang, ar]);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("alnaseem-lang");
      if (saved === "ar" || saved === "en") setLang(saved);
    } catch {
      /* storage can be unavailable (private mode); the default language stays */
    }
  }, []);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = navItems
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLang = (next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem("alnaseem-lang", next);
    } catch {
      /* ignore storage errors */
    }
  };
  const wa = (destination?: string) =>
    destination
      ? `${contact.whatsapp}?text=${encodeURIComponent(t(`مرحبًا، أود الاستفسار عن الرحلات إلى ${destination}.`, `Hello, I would like to enquire about trips to ${destination}.`))}`
      : contact.whatsapp;
  const WhatsApp = ({
    children,
    variant = "editorial",
    destination,
    className = "",
  }: {
    children: ReactNode;
    variant?: "editorial" | "orbit" | "ink";
    destination?: string;
    className?: string;
  }) => (
    <Button asChild variant={variant} className={className}>
      <a href={wa(destination)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
      </a>
    </Button>
  );
  const Eyebrow = ({ children, light }: { children: ReactNode; light?: boolean }) => (
    <span className={light ? "eyebrow eyebrow-light" : "eyebrow"}>{children}</span>
  );

  return (
    <div className="site" dir={ar ? "rtl" : "ltr"}>
      <header className={scrolled || menu ? "site-nav is-solid" : "site-nav"}>
        <div className="container nav-inner">
          <a
            href="#home"
            className="brand"
            aria-label={t("النسيم للسفر والسياحة - الرئيسية", "Al Naseem Travel & Tourism - Home")}
          >
            <img src={logo.url} alt={t("النسيم للسفر والسياحة", "Al Naseem Travel & Tourism")} />
          </a>
          <nav className="nav-links" aria-label={t("القائمة الرئيسية", "Main navigation")}>
            {navItems.map(([id, arabic, english]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "is-active" : undefined}
                aria-current={active === id ? "true" : undefined}
              >
                {ar ? arabic : english}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="lang-switch"
              aria-label={ar ? "Switch to English" : "التبديل للعربية"}
              onClick={() => switchLang(ar ? "en" : "ar")}
            >
              <Globe2 />
              {ar ? "EN" : "AR"}
            </button>
            <WhatsApp className="nav-book">{t("احجز الآن", "Book now")}</WhatsApp>
            <button
              type="button"
              className="menu-toggle"
              aria-label={t("القائمة", "Menu")}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label={t("قائمة الهاتف", "Mobile navigation")}
          >
            {navItems.map(([id, arabic, english]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "is-active" : undefined}
                onClick={() => setMenu(false)}
              >
                {ar ? arabic : english}
                <Arrow />
              </a>
            ))}
            <WhatsApp>{t("احجز عبر واتساب", "Book on WhatsApp")}</WhatsApp>
          </nav>
        )}
      </header>

      <main>
        <section className="hero" id="home">
          <img
            className="hero-bg"
            src={heroPhoto.url}
            alt={t("قرية أويا في سانتوريني عند الغروب", "Oia village in Santorini at dusk")}
            fetchPriority="high"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="container hero-content">
            <span className="hero-kicker">
              {t("النسيم للسفر والسياحة · البحرين", "Al Naseem Travel & Tourism · Bahrain")}
            </span>
            <h1>
              {ar ? (
                <>
                  العالم <span className="hl">أقرب</span> مما تتخيل
                </>
              ) : (
                <>
                  The world is <span className="hl">closer</span> than you imagine
                </>
              )}
            </h1>
            <p>
              {t(
                "اكتشف وجهات جديدة، واستمتع برحلات جماعية وتجارب سفر نرتب تفاصيلها بعناية.",
                "Discover new destinations and enjoy group trips and travel experiences arranged with care.",
              )}
            </p>
            <div className="hero-ctas">
              <Button variant="editorial" asChild>
                <a href="#trips">
                  {t("اكتشف رحلاتنا", "Explore our trips")}
                  <Arrow />
                </a>
              </Button>
              <WhatsApp variant="orbit">{t("احجز عبر واتساب", "Book on WhatsApp")}</WhatsApp>
            </div>
          </div>
          <a href="#about" className="scroll-cue" aria-label={t("تابع", "Scroll down")}>
            <span />
          </a>
        </section>

        <section className="about section" id="about">
          <div className="container about-grid">
            <figure className="about-photo" data-reveal>
              <img src={coast.url} alt={t("ساحل الإسكندرية", "Alexandria coastline")} loading="lazy" />
            </figure>
            <div className="about-copy" data-reveal style={delay(120)}>
              <Eyebrow>{t("من نحن", "About Al Naseem")}</Eyebrow>
              <h2>
                {t("رحلتك القادمة تبدأ ", "Your next journey starts ")}
                <span>{t("من البحرين", "in Bahrain")}</span>
              </h2>
              <p>
                {t(
                  "النسيم للسفر والسياحة وكالة سفر في البحرين، نرافقك من الفكرة إلى الحجز: رحلات جماعية، وتذاكر طيران، وحجوزات فنادق، ومساعدة في إجراءات التأشيرات.",
                  "Al Naseem Travel & Tourism is a Bahrain travel agency that supports you from idea to booking: group trips, flights, hotel reservations and visa assistance.",
                )}
              </p>
              <ul className="about-points">
                <li>{t("تواصل مباشر وشخصي عبر واتساب", "Direct, personal contact on WhatsApp")}</li>
                <li>{t("خدمات السفر في مكان واحد", "Travel services in one place")}</li>
                <li>{t("تفاصيل واضحة قبل تأكيد الحجز", "Clear details before you confirm")}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="destinations section tinted" id="destinations">
          <div className="container">
            <div className="section-head" data-reveal>
              <div>
                <Eyebrow>{t("وجهات مميزة", "Featured destinations")}</Eyebrow>
                <h2>
                  {t("أماكن ", "Places ")}
                  <span>{t("تستحق الاكتشاف", "worth discovering")}</span>
                </h2>
              </div>
              <p>
                {t(
                  "وجهات للإلهام والاستكشاف. تواصل معنا للتحقق من الرحلات والمواعيد المتاحة.",
                  "Destinations for inspiration. Contact us to check current trips and dates.",
                )}
              </p>
            </div>
            <div className="destination-mosaic">
              {destinationContent.map((d, i) => (
                <button
                  type="button"
                  key={d.id}
                  className={i === 0 ? "dest-tile dest-large" : "dest-tile"}
                  data-reveal
                  style={delay(i * 120)}
                  onClick={() => setSelected(d)}
                >
                  <img src={photos[d.id]} alt={text(d.cities, lang)} loading="lazy" />
                  <span className="dest-overlay">
                    <small>{text(d.cities, lang)}</small>
                    <strong>{text(d.name, lang)}</strong>
                    <span className="dest-more">
                      {t("اكتشف الوجهة", "Discover")}
                      <Arrow />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="trips section" id="trips">
          <div className="container">
            <div className="section-head center" data-reveal>
              <div>
                <Eyebrow>{t("الرحلات والباقات", "Upcoming trips & packages")}</Eyebrow>
                <h2>
                  {t("اختر وجهتك، ", "Choose your destination, ")}
                  <span>{t("ونرتب التفاصيل", "we arrange the details")}</span>
                </h2>
              </div>
            </div>
            <div className="trip-tabs" data-reveal role="tablist" aria-label={t("الوجهات", "Destinations")}>
              {destinationContent.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={d.id === tripDestination}
                  aria-controls="trip-panel"
                  onClick={() => setTripDestination(d.id)}
                >
                  {text(d.name, lang)}
                </button>
              ))}
            </div>
            <div className="trip-panel" id="trip-panel" role="tabpanel" key={featured.id}>
              <img src={photos[featured.id]} alt={text(featured.cities, lang)} loading="lazy" />
              <div className="trip-info">
                <small>{text(featured.cities, lang)}</small>
                <h3>{text(featured.name, lang)}</h3>
                <p>{text(featured.description, lang)}</p>
                <dl>
                  <div>
                    <dt>{t("المواعيد", "Dates")}</dt>
                    <dd>{t("عند الاستفسار", "On enquiry")}</dd>
                  </div>
                  <div>
                    <dt>{t("السعر", "Price")}</dt>
                    <dd>{t("يُحدد عند التأكيد", "Confirmed on booking")}</dd>
                  </div>
                  <div>
                    <dt>{t("النوع", "Type")}</dt>
                    <dd>{t("رحلة جماعية", "Group trip")}</dd>
                  </div>
                </dl>
                <div className="trip-actions">
                  <WhatsApp destination={text(featured.name, lang)}>
                    {t("استفسر عن الرحلة", "Enquire about this trip")}
                  </WhatsApp>
                  <button type="button" className="text-link" onClick={() => setSelected(featured)}>
                    {t("عرض التفاصيل", "View details")}
                    <Arrow />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section tinted" id="services">
          <div className="container services-grid">
            <div className="services-intro" data-reveal>
              <Eyebrow>{t("خدماتنا", "Our services")}</Eyebrow>
              <h2>
                {t("كل ما تحتاجه ", "Everything your trip ")}
                <span>{t("لرحلتك", "needs")}</span>
              </h2>
              <p>
                {t(
                  "من تذكرة الطيران إلى الإقامة والتأشيرة، فريقنا معك في كل خطوة.",
                  "From flights to accommodation and visas, our team is with you at every step.",
                )}
              </p>
              <WhatsApp variant="ink">{t("اطلب خدمة", "Request a service")}</WhatsApp>
            </div>
            <ol className="service-list">
              {services.map((s, i) => {
                const Icon = serviceIcons[i] ?? Users;
                return (
                  <li key={s.id} data-reveal style={delay(i * 100)}>
                    <span className="service-icon">
                      <Icon />
                    </span>
                    <div>
                      <h3>{text(s.title, lang)}</h3>
                      <p>{text(s.description, lang)}</p>
                    </div>
                    <span className="service-num" dir="ltr">
                      0{i + 1}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="why" aria-labelledby="why-title">
          <img src={cairo.url} alt="" aria-hidden="true" loading="lazy" />
          <div className="why-shade" aria-hidden="true" />
          <div className="container why-inner">
            <Eyebrow light>{t("لماذا النسيم", "Why choose us")}</Eyebrow>
            <h2 id="why-title">
              {t("سفر مريح، ", "Comfortable travel, ")}
              <span>{t("بتفاصيل واضحة", "clear details")}</span>
            </h2>
            <div className="why-grid">
              {[
                [
                  t("تواصل شخصي", "Personal contact"),
                  t("نجيب على استفساراتك مباشرة عبر واتساب والهاتف.", "We answer you directly on WhatsApp and phone."),
                ],
                [
                  t("خدمات متكاملة", "All in one place"),
                  t("رحلات وطيران وفنادق وتأشيرات مع فريق واحد.", "Trips, flights, hotels and visas with one team."),
                ],
                [
                  t("وضوح قبل الحجز", "Clarity first"),
                  t("نؤكد معك البرنامج وما تشمله الرحلة قبل الحجز.", "We confirm the itinerary and inclusions with you first."),
                ],
              ].map(([title, body], i) => (
                <div key={title} className="why-item" data-reveal style={delay(i * 140)}>
                  <span dir="ltr">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews section" id="reviews">
          <div className="container">
            <div className="section-head center" data-reveal>
              <div>
                <Eyebrow>{t("آراء العملاء", "Customer reviews")}</Eyebrow>
                <h2>
                  {t("تجارب ", "Stories from ")}
                  <span>{t("مسافرينا", "our travellers")}</span>
                </h2>
              </div>
            </div>
            {approvedReviews.length > 0 ? (
              <div className="review-row">
                {approvedReviews.map((r) => (
                  <blockquote key={r.id}>
                    <p>“{text(r.review, lang)}”</p>
                    <footer>
                      {r.name} · <span dir="ltr">{"★".repeat(r.rating)}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="review-empty">
                <p>
                  {t(
                    "سننشر آراء مسافرينا قريبًا. شاركنا تجربتك بعد رحلتك معنا.",
                    "Traveller reviews will be published soon. Share your experience after your trip.",
                  )}
                </p>
                <WhatsApp variant="ink">{t("شارك تجربتك", "Share your experience")}</WhatsApp>
              </div>
            )}
          </div>
        </section>

        <section className="social" aria-labelledby="social-title">
          <div className="container social-inner" data-reveal>
            <div>
              <Eyebrow light>{t("تابعنا", "Follow us")}</Eyebrow>
              <h2 id="social-title">
                <span dir="ltr">@alnaseem_travel</span>
              </h2>
              <p>
                {t("أحدث الرحلات والعروض على إنستغرام.", "Latest trips and offers on Instagram.")}
              </p>
            </div>
            <Button variant="orbit" asChild>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram />
                {t("تابعنا على إنستغرام", "Follow on Instagram")}
              </a>
            </Button>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <div>
              <Eyebrow>{t("تواصل معنا", "Contact us")}</Eyebrow>
              <h2>
                {t("لنخطط ", "Let’s plan ")}
                <span>{t("رحلتك القادمة", "your next trip")}</span>
              </h2>
              <p className="lead">
                {t(
                  "أرسل لنا وجهتك وتواريخ السفر، وسيتواصل معك فريقنا بالتفاصيل.",
                  "Send us your destination and travel dates, and our team will reply with details.",
                )}
              </p>
            </div>
            <div className="contact-lines" data-reveal style={delay(120)}>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>
                  <small>{t("واتساب", "WhatsApp")}</small>
                  <strong dir="ltr">{contact.whatsappDisplay}</strong>
                </span>
              </a>
              <a href={contact.phone}>
                <Phone />
                <span>
                  <small>{t("الهاتف", "Phone")}</small>
                  <strong dir="ltr">{contact.phoneDisplay}</strong>
                </span>
              </a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram />
                <span>
                  <small>{t("إنستغرام", "Instagram")}</small>
                  <strong dir="ltr">@alnaseem_travel</strong>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="faq section tinted" id="faq">
          <div className="container faq-grid">
            <div>
              <Eyebrow>{t("الأسئلة الشائعة", "FAQ")}</Eyebrow>
              <h2>
                {t("أسئلة ", "Common ")}
                <span>{t("متكررة", "questions")}</span>
              </h2>
            </div>
            <div className="faq-list" data-reveal style={delay(120)}>
              {faqs.map((f, i) => (
                <div key={i} className={openFaq === i ? "faq-item open" : "faq-item"}>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {text(f.q, lang)}
                    <Plus />
                  </button>
                  {openFaq === i && <p>{text(f.a, lang)}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img
              src={logo.url}
              alt="Al Naseem Travel & Tourism"
              className="footer-logo"
              loading="lazy"
            />
            <p>
              {t(
                "وكالة سفر في البحرين: رحلات جماعية، وحجوزات طيران وفنادق، ومساعدة في التأشيرات.",
                "A Bahrain travel agency: group trips, flight and hotel reservations, and visa assistance.",
              )}
            </p>
            <WhatsApp>{t("احجز عبر واتساب", "Book on WhatsApp")}</WhatsApp>
          </div>
          <nav className="footer-col" aria-label={t("روابط", "Links")}>
            <h4>{t("روابط سريعة", "Quick links")}</h4>
            {navItems.slice(1).map(([id, arabic, english]) => (
              <a key={id} href={`#${id}`}>
                {ar ? arabic : english}
              </a>
            ))}
            <a href="#faq">{t("الأسئلة الشائعة", "FAQ")}</a>
          </nav>
          <div className="footer-col">
            <h4>{t("تواصل معنا", "Get in touch")}</h4>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" dir="ltr">
              {contact.whatsappDisplay}
            </a>
            <a href={contact.phone} dir="ltr">
              {contact.phoneDisplay}
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">
              @alnaseem_travel
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            {t(
              "© 2026 النسيم للسفر والسياحة. جميع الحقوق محفوظة.",
              "© 2026 Al Naseem Travel & Tourism. All rights reserved.",
            )}
          </span>
          <span>{t("صور سانتوريني والقاهرة: Unsplash", "Santorini & Cairo photography: Unsplash")}</span>
          <a href="#home" className="to-top" aria-label={t("العودة للأعلى", "Back to top")}>
            <ArrowUp />
          </a>
        </div>
      </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="review-empty">
                <p>
                  {t(
                    "سننشر آراء مسافرينا قريبًا. شاركنا تجربتك بعد رحلتك معنا.",
                    "Traveller reviews will be published soon. Share your experience after your trip.",
                  )}
                </p>
                <WhatsApp variant="ink">{t("شارك تجربتك", "Share your experience")}</WhatsApp>
              </div>
            )}
          </div>
        </section>

        <section className="social" aria-labelledby="social-title">
          <div className="container social-inner" data-reveal>
            <div>
              <Eyebrow light>{t("تابعنا", "Follow us")}</Eyebrow>
              <h2 id="social-title">
                <span dir="ltr">@alnaseem_travel</span>
              </h2>
              <p>
                {t("أحدث الرحلات والعروض على إنستغرام.", "Latest trips and offers on Instagram.")}
              </p>
            </div>
            <Button variant="orbit" asChild>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram />
                {t("تابعنا على إنستغرام", "Follow on Instagram")}
              </a>
            </Button>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <div>
              <Eyebrow>{t("تواصل معنا", "Contact us")}</Eyebrow>
              <h2>
                {t("لنخطط ", "Let’s plan ")}
                <span>{t("رحلتك القادمة", "your next trip")}</span>
              </h2>
              <p className="lead">
                {t(
                  "أرسل لنا وجهتك وتواريخ السفر، وسيتواصل معك فريقنا بالتفاصيل.",
                  "Send us your destination and travel dates, and our team will reply with details.",
                )}
              </p>
            </div>
            <div className="contact-lines" data-reveal style={delay(120)}>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>
                  <small>{t("واتساب", "WhatsApp")}</small>
                  <strong dir="ltr">{contact.whatsappDisplay}</strong>
                </span>
              </a>
              <a href={contact.phone}>
                <Phone />
                <span>
                  <small>{t("الهاتف", "Phone")}</small>
                  <strong dir="ltr">{contact.phoneDisplay}</strong>
                </span>
              </a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram />
                <span>
                  <small>{t("إنستغرام", "Instagram")}</small>
                  <strong dir="ltr">@alnaseem_travel</strong>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="faq section tinted" id="faq">
          <div className="container faq-grid">
            <div>
              <Eyebrow>{t("الأسئلة الشائعة", "FAQ")}</Eyebrow>
              <h2>
                {t("أسئلة ", "Common ")}
                <span>{t("متكررة", "questions")}</span>
              </h2>
            </div>
            <div className="faq-list" data-reveal style={delay(120)}>
              {faqs.map((f, i) => (
                <div key={i} className={openFaq === i ? "faq-item open" : "faq-item"}>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {text(f.q, lang)}
                    <Plus />
                  </button>
                  {openFaq === i && <p>{text(f.a, lang)}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <img src={logo.url} alt="Al Naseem Travel & Tourism" className="footer-logo" loading="lazy" />
          <nav className="footer-links" aria-label={t("روابط", "Links")}>
            {navItems.slice(1).map(([id, arabic, english]) => (
              <a key={id} href={`#${id}`}>
                {ar ? arabic : english}
              </a>
            ))}
            <a href="#faq">{t("الأسئلة الشائعة", "FAQ")}</a>
          </nav>
          <WhatsApp>{t("احجز عبر واتساب", "Book on WhatsApp")}</WhatsApp>
        </div>
        <div className="container footer-bottom">
          <span>
            {t(
              "© 2026 النسيم للسفر والسياحة. جميع الحقوق محفوظة.",
              "© 2026 Al Naseem Travel & Tourism. All rights reserved.",
            )}
          </span>
          <span>{t("صور سانتوريني والقاهرة: Unsplash", "Santorini & Cairo photography: Unsplash")}</span>
        </div>
      </footer>

      <a
        className="wa-float"
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("تواصل عبر واتساب", "Chat on WhatsApp")}
      >
        <WhatsAppIcon />
      </a>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto max-w-xl" dir={ar ? "rtl" : "ltr"}>
          {selected && (
            <>
              <DialogTitle className="pe-8 text-2xl">
                {text(selected.name, lang)} — {text(selected.cities, lang)}
              </DialogTitle>
              <DialogDescription>{text(selected.description, lang)}</DialogDescription>
              <img className="dialog-photo" src={photos[selected.id]} alt={text(selected.cities, lang)} />
              <div className="detail-grid">
                {[
                  t("موعد المغادرة", "Departure date"),
                  t("المدة ومدينة المغادرة", "Duration & departure city"),
                  t("الإقامة والطيران", "Accommodation & flights"),
                  t("السعر والعملة", "Price & currency"),
                ].map((label) => (
                  <div key={label}>
                    <small>{label}</small>
                    <p>{t("يُحدد عند الاستفسار", "To be confirmed on enquiry")}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(
                  "اطلب من فريقنا البرنامج التفصيلي والإقامة والخدمات المشمولة قبل تأكيد الحجز. لا توجد مواعيد أو أسعار مؤكدة منشورة لهذه الوجهة حاليًا.",
                  "Ask our team for the full itinerary, accommodation and inclusions before booking. No confirmed dates or prices are currently published for this destination.",
                )}
              </p>
              <WhatsApp destination={text(selected.name, lang)}>
                {t("استفسر عن هذه الوجهة", "Enquire about this destination")}
              </WhatsApp>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
