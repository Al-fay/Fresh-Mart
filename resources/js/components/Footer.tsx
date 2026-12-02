import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowRight,
    ArrowUp,
    BadgeCheck,
    Briefcase,
    Camera,
    CheckCircle2,
    Clock,
    Globe,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    PlaySquare,
    ShieldCheck,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { FRESHMART_LOGO_URL } from "../data/freshmartData";
import { Language, PageId } from "../types";
import { SafeImage } from "./SafeImage";

interface FooterProps {
    onNavigate: (page: PageId) => void;
    language: Language;
    onNotify: (msg: string) => void;
}

if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);
}

const reduceMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const copy = {
    id: {
        tagline: "Pilihan Segar Keluarga",
        about: "PT FreshMart Swalayan Nusantara - Jaringan supermarket modern terpercaya menghadirkan aneka sayuran segar, buah nusantara, kebutuhan pokok halal & berkualitas sejak 2004.",
        logoAlt: "FreshMart Swalayan Logo",
        social: "Media sosial FreshMart",
        halal: "Halal MUI Certified",
        bpom: "BPOM Verified",
        quickTitle: "Menu Cepat",
        quick: {
            home: "Beranda",
            about: "Profil Perusahaan",
            catalog: "Etalase Produk",
            standards: "Standar Kurasi Mutu",
            suppliers: "Mitra Pemasok Lokal",
            stores: "Lokasi Cabang",
        },
        careerTitle: "Karier & Peluang",
        career: {
            jobs: "Info Lowongan Kerja",
            culture: "Budaya Kerja",
            internship: "Magang Mahasiswa",
            partnership: "Hubungan Kemitraan",
            press: "Berita & Siaran Pers",
        },
        contactTitle: "Layanan & Kontak",
        address: "Jl. Kaliurang Km 8.5, Sleman, D.I. Yogyakarta",
        hours: "Jam Toko: 08.00 - 22.00 WIB",
        wa: "WA:",
        nlTitle: "Buletin Kabar & Kisah Petani Segar",
        nlDesc: "Dapatkan kabar terbaru FreshMart dan kisah di balik para petani lokal langsung di email Anda.",
        nlLabel: "Alamat email",
        nlPh: "Masukkan email Anda",
        nlButton: "Langganan",
        nlErr: "Mohon masukkan alamat email yang valid.",
        nlOk: "Terdaftar di Buletin FreshMart. Terima kasih!",
        nlNotify:
            "Terima kasih! Buletin kabar terbaru & kisah petani FreshMart akan dikirim ke email Anda.",
        rights: "Hak Cipta Dilindungi Undang-Undang.",
        privacy: "Kebijakan Privasi",
        privacyMsg:
            "Kebijakan Privasi FreshMart: Data pengunjung dilindungi enkripsi standar.",
        terms: "Syarat & Ketentuan",
        termsMsg:
            "Syarat & Ketentuan: Garansi kesegaran berlaku 24 jam sejak transaksi gerai.",
        top: "Kembali ke atas",
    },
    en: {
        tagline: "Family's Fresh Choice",
        about: "PT FreshMart Swalayan Nusantara - a trusted modern supermarket network offering fresh vegetables, Indonesian fruit, and halal, quality staples since 2004.",
        logoAlt: "FreshMart Supermarket Logo",
        social: "FreshMart social media",
        halal: "Halal MUI Certified",
        bpom: "BPOM Verified",
        quickTitle: "Quick Links",
        quick: {
            home: "Home",
            about: "Company Profile",
            catalog: "Product Showcase",
            standards: "Quality Curation Standards",
            suppliers: "Local Supplier Partners",
            stores: "Store Locations",
        },
        careerTitle: "Careers & Opportunities",
        career: {
            jobs: "Job Openings",
            culture: "Work Culture",
            internship: "Student Internships",
            partnership: "Partnership Relations",
            press: "News & Press Releases",
        },
        contactTitle: "Service & Contact",
        address: "Jl. Kaliurang Km 8.5, Sleman, D.I. Yogyakarta",
        hours: "Store Hours: 08:00 - 22:00 WIB",
        wa: "WA:",
        nlTitle: "Fresh News & Farmer Stories Newsletter",
        nlDesc: "Get the latest FreshMart news and the stories behind our local farmers straight to your inbox.",
        nlLabel: "Email address",
        nlPh: "Enter your email",
        nlButton: "Subscribe",
        nlErr: "Please enter a valid email address.",
        nlOk: "You're on the FreshMart newsletter. Thank you!",
        nlNotify:
            "Subscribed! FreshMart news & farmer stories will be sent to your inbox.",
        rights: "All Rights Reserved.",
        privacy: "Privacy Policy",
        privacyMsg:
            "FreshMart Privacy Policy: Visitor data is protected with standard encryption.",
        terms: "Terms & Conditions",
        termsMsg:
            "Terms & Conditions: The freshness guarantee is valid for 24 hours from the store transaction.",
        top: "Back to top",
    },
} as const;

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed";

const linkClass = `inline-flex items-center min-h-10 text-sm text-inverse-on-surface/80 hover:text-primary-fixed transition-colors cursor-pointer rounded ${focusRing}`;

export function Footer({ onNavigate, language, onNotify }: FooterProps) {
    const t = copy[language === "id" ? "id" : "en"];

    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const rootRef = useRef<HTMLElement>(null);

    const handleSubscribe = (e: FormEvent) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setEmailError(t.nlErr);
            setSubscribed(false);
            onNotify(t.nlErr);
            return;
        }
        setEmailError("");
        setSubscribed(true);
        setEmail("");
        onNotify(t.nlNotify);
    };

    const scrollTop = () => {
        const html = document.documentElement;

        if (reduceMotion()) {
            html.style.scrollBehavior = "auto";
            window.scrollTo(0, 0);
            html.style.scrollBehavior = "";
            return;
        }

        html.style.scrollBehavior = "auto";
        const restore = () => {
            html.style.scrollBehavior = "";
        };

        gsap.to(window, {
            scrollTo: { y: 0, autoKill: true },
            duration: 0.9,
            ease: "power3.inOut",
            overwrite: true,
            onComplete: restore,
            onInterrupt: restore,
        });
    };

    const goHome = () => onNavigate("home");

    const goStandards = () => {
        onNavigate("home");
        setTimeout(() => {
            document.getElementById("standar-kurasi")?.scrollIntoView({
                behavior: reduceMotion() ? "auto" : "smooth",
            });
        }, 80);
    };

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        const ro = new ResizeObserver(() => {
            clearTimeout(timer);
            timer = setTimeout(() => ScrollTrigger.refresh(), 150);
        });
        ro.observe(document.body);
        return () => {
            clearTimeout(timer);
            ro.disconnect();
        };
    }, []);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // Reveal: band newsletter lalu kolom-kolom footer
                const items = gsap.utils.toArray<HTMLElement>(".foot-reveal");
                gsap.set(items, { opacity: 0, y: 40 });
                ScrollTrigger.batch(items, {
                    start: "top 94%",
                    once: true,
                    onEnter: (batch) =>
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            stagger: 0.12,
                            ease: "power3.out",
                            overwrite: true,
                            clearProps: "all",
                        }),
                });

                // Parallax blob di band newsletter
                const footScroll = {
                    trigger: rootRef.current,
                    start: "top bottom",
                    end: "bottom bottom",
                    scrub: true,
                };
                gsap.fromTo(
                    ".foot-blob-a",
                    { yPercent: -30 },
                    { yPercent: 30, ease: "none", scrollTrigger: footScroll },
                );
                gsap.fromTo(
                    ".foot-blob-b",
                    { yPercent: 30 },
                    { yPercent: -30, ease: "none", scrollTrigger: footScroll },
                );

                // Wordmark besar naik perlahan ke posisinya saat footer masuk layar
                gsap.fromTo(
                    ".foot-wordmark",
                    { yPercent: 45, opacity: 0.4 },
                    {
                        yPercent: 0,
                        opacity: 1,
                        ease: "none",
                        scrollTrigger: footScroll,
                    },
                );
            });

            return () => mm.revert();
        },
        { scope: rootRef },
    );

    // Status langganan: animasi masuk
    useGSAP(
        () => {
            if (!subscribed || reduceMotion()) return;
            gsap.from(".nl-status", {
                y: 8,
                opacity: 0,
                duration: 0.4,
                ease: "power2.out",
                clearProps: "all",
            });
        },
        { scope: rootRef, dependencies: [subscribed], revertOnUpdate: true },
    );

    const year = new Date().getFullYear();

    return (
        <footer
            ref={rootRef}
            className="relative w-full overflow-hidden bg-inverse-surface text-inverse-on-surface pt-16 pb-0"
        >
            <div className="relative z-10 max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                {/* Band newsletter */}
                <section
                    aria-labelledby="newsletter-heading"
                    className="foot-reveal relative overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary p-6 md:p-10 mb-14 shadow-xl"
                >
                    <div
                        aria-hidden="true"
                        className="foot-blob-a pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl"
                    />
                    <div
                        aria-hidden="true"
                        className="foot-blob-b pointer-events-none absolute -bottom-28 -left-16 w-64 h-64 rounded-full bg-secondary-container/20 blur-3xl"
                    />

                    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
                        <div className="flex items-start gap-4">
                            <span className="w-12 h-12 shrink-0 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                                <Mail className="w-6 h-6" aria-hidden="true" />
                            </span>
                            <div>
                                <h2
                                    id="newsletter-heading"
                                    className="text-xl md:text-2xl font-extrabold leading-tight"
                                >
                                    {t.nlTitle}
                                </h2>
                                <p className="text-sm text-on-primary/90 mt-1.5 leading-relaxed max-w-md">
                                    {t.nlDesc}
                                </p>
                            </div>
                        </div>

                        <div>
                            <form
                                onSubmit={handleSubscribe}
                                noValidate
                                className="flex flex-col sm:flex-row gap-3"
                            >
                                <div className="flex-1">
                                    <label
                                        htmlFor="footer-email"
                                        className="sr-only"
                                    >
                                        {t.nlLabel}
                                    </label>
                                    <input
                                        id="footer-email"
                                        type="email"
                                        autoComplete="email"
                                        aria-invalid={!!emailError}
                                        aria-describedby={
                                            emailError
                                                ? "footer-email-error"
                                                : undefined
                                        }
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (emailError) setEmailError("");
                                        }}
                                        placeholder={t.nlPh}
                                        className="w-full min-h-12 px-4 rounded-xl bg-white text-sm text-on-surface placeholder:text-on-surface-variant/70 shadow-sm focus:outline-none focus:ring-4 focus:ring-white/40"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="group inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-xl bg-inverse-surface text-inverse-on-surface text-sm font-bold hover:bg-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    {t.nlButton}
                                    <ArrowRight
                                        className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </button>
                            </form>

                            {emailError && (
                                <p
                                    id="footer-email-error"
                                    role="alert"
                                    className="mt-2.5 text-sm font-medium bg-white/90 text-error rounded-lg px-3 py-1.5 inline-block"
                                >
                                    {emailError}
                                </p>
                            )}
                            <div aria-live="polite">
                                {subscribed && (
                                    <p className="nl-status mt-2.5 inline-flex items-center gap-2 text-sm font-semibold">
                                        <CheckCircle2
                                            className="w-4 h-4"
                                            aria-hidden="true"
                                        />
                                        {t.nlOk}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Kolom */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
                    {/* Brand */}
                    <div className="foot-reveal lg:col-span-4 flex flex-col gap-4">
                        <button
                            type="button"
                            onClick={goHome}
                            className={`flex items-center gap-3 self-start text-left cursor-pointer rounded-xl ${focusRing}`}
                        >
                            <div className="h-11 w-11 rounded-xl bg-surface-container-lowest p-1.5 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                                <SafeImage
                                    src={FRESHMART_LOGO_URL}
                                    alt={t.logoAlt}
                                    className="h-full w-full object-contain"
                                    fallbackIcon="eco"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl leading-none font-extrabold text-surface-container-lowest tracking-tight">
                                    FreshMart
                                </span>
                                <span className="text-xs leading-4 text-tertiary-fixed tracking-wider font-semibold uppercase mt-0.5">
                                    {t.tagline}
                                </span>
                            </div>
                        </button>

                        <p className="text-sm text-inverse-on-surface/80 leading-relaxed max-w-sm">
                            {t.about}
                        </p>

                        <ul
                            aria-label={t.social}
                            className="flex items-center gap-2 pt-1"
                        >
                            {[
                                { label: "Instagram", Icon: Camera },
                                { label: "Website", Icon: Globe },
                                { label: "YouTube", Icon: PlaySquare },
                                { label: "LinkedIn", Icon: Briefcase },
                            ].map(({ label, Icon }) => (
                                <li key={label}>
                                    <button
                                        type="button"
                                        aria-label={label}
                                        onClick={() =>
                                            onNotify(
                                                `FreshMart Official ${label}: @freshmart.swalayan`,
                                            )
                                        }
                                        className={`w-11 h-11 rounded-full border border-outline/40 flex items-center justify-center text-inverse-on-surface hover:bg-primary hover:text-on-primary hover:border-primary motion-safe:hover:-translate-y-0.5 transition-[background-color,color,border-color,translate] cursor-pointer ${focusRing}`}
                                    >
                                        <Icon
                                            className="w-5 h-5"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-highest/20 border border-outline-variant/30 text-surface-container-lowest text-xs font-bold">
                                <BadgeCheck
                                    className="w-4 h-4 text-primary-fixed"
                                    aria-hidden="true"
                                />
                                {t.halal}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-highest/20 border border-outline-variant/30 text-surface-container-lowest text-xs font-bold">
                                <ShieldCheck
                                    className="w-4 h-4 text-primary-fixed"
                                    aria-hidden="true"
                                />
                                {t.bpom}
                            </span>
                        </div>
                    </div>

                    {/* Menu Cepat */}
                    <nav
                        aria-label={t.quickTitle}
                        className="foot-reveal lg:col-span-2 flex flex-col gap-3"
                    >
                        <h3 className="text-base font-bold text-surface-container-lowest">
                            {t.quickTitle}
                        </h3>
                        <ul className="flex flex-col">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("home")}
                                    className={linkClass}
                                >
                                    {t.quick.home}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("tentang-kami")}
                                    className={linkClass}
                                >
                                    {t.quick.about}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() =>
                                        onNavigate("produk-kategori")
                                    }
                                    className={linkClass}
                                >
                                    {t.quick.catalog}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={goStandards}
                                    className={linkClass}
                                >
                                    {t.quick.standards}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("tentang-kami")}
                                    className={linkClass}
                                >
                                    {t.quick.suppliers}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("lokasi-toko")}
                                    className={linkClass}
                                >
                                    {t.quick.stores}
                                </button>
                            </li>
                        </ul>
                    </nav>

                    {/* Karier & Peluang */}
                    <nav
                        aria-label={t.careerTitle}
                        className="foot-reveal lg:col-span-3 flex flex-col gap-3"
                    >
                        <h3 className="text-base font-bold text-surface-container-lowest">
                            {t.careerTitle}
                        </h3>
                        <ul className="flex flex-col">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("karier")}
                                    className={linkClass}
                                >
                                    {t.career.jobs}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("karier")}
                                    className={linkClass}
                                >
                                    {t.career.culture}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("karier")}
                                    className={linkClass}
                                >
                                    {t.career.internship}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("tentang-kami")}
                                    className={linkClass}
                                >
                                    {t.career.partnership}
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("kontak")}
                                    className={linkClass}
                                >
                                    {t.career.press}
                                </button>
                            </li>
                        </ul>
                    </nav>

                    {/* Layanan & Kontak */}
                    <div className="foot-reveal lg:col-span-3 flex flex-col gap-3">
                        <h3 className="text-base font-bold text-surface-container-lowest">
                            {t.contactTitle}
                        </h3>
                        <ul className="flex flex-col gap-3 text-sm text-inverse-on-surface/80">
                            <li className="flex items-start gap-2.5">
                                <MapPin
                                    className="w-4.5 h-4.5 text-primary-fixed shrink-0 mt-0.5"
                                    aria-hidden="true"
                                />
                                <span>{t.address}</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone
                                    className="w-4.5 h-4.5 text-primary-fixed shrink-0"
                                    aria-hidden="true"
                                />
                                <a
                                    href="tel:0274889123"
                                    className={`hover:text-primary-fixed transition-colors rounded ${focusRing}`}
                                >
                                    (0274) 889-123
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <MessageCircle
                                    className="w-4.5 h-4.5 text-primary-fixed shrink-0"
                                    aria-hidden="true"
                                />
                                <a
                                    href="https://wa.me/628112345678"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`hover:text-primary-fixed transition-colors rounded ${focusRing}`}
                                >
                                    {t.wa} +62 811-2345-678
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail
                                    className="w-4.5 h-4.5 text-primary-fixed shrink-0"
                                    aria-hidden="true"
                                />
                                <a
                                    href="mailto:cs@freshmart.co.id"
                                    className={`hover:text-primary-fixed transition-colors rounded ${focusRing}`}
                                >
                                    cs@freshmart.co.id
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5 pt-1 text-tertiary-fixed font-medium">
                                <Clock
                                    className="w-4.5 h-4.5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{t.hours}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bar bawah */}
                <div className="border-t border-outline-variant/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-inverse-on-surface/75 text-sm">
                    <p className="text-center md:text-left">
                        © {year} PT FreshMart Swalayan Nusantara. {t.rights}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-semibold">
                        <button
                            type="button"
                            onClick={() => onNotify(t.privacyMsg)}
                            className={`min-h-10 px-2 hover:text-surface-container-lowest transition-colors cursor-pointer rounded ${focusRing}`}
                        >
                            {t.privacy}
                        </button>
                        <span aria-hidden="true">•</span>
                        <button
                            type="button"
                            onClick={() => onNotify(t.termsMsg)}
                            className={`min-h-10 px-2 hover:text-surface-container-lowest transition-colors cursor-pointer rounded ${focusRing}`}
                        >
                            {t.terms}
                        </button>
                        <button
                            type="button"
                            onClick={scrollTop}
                            className={`ml-2 inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full border border-outline/40 hover:bg-primary hover:text-on-primary hover:border-primary transition-colors cursor-pointer ${focusRing}`}
                        >
                            <ArrowUp className="w-4 h-4" aria-hidden="true" />
                            {t.top}
                        </button>
                    </div>
                </div>
            </div>

            <div
                aria-hidden="true"
                className="pointer-events-none select-none relative z-0 mt-4 overflow-hidden text-center"
            >
                <div className="foot-wordmark text-[22vw] md:text-[16vw] leading-[0.8] font-extrabold tracking-tighter text-white/5">
                    FreshMart
                </div>
            </div>
        </footer>
    );
}
