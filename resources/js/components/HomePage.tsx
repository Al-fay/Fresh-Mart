import { useGSAP } from "@gsap/react";
import { Head, usePage } from "@inertiajs/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowRight,
    BadgeCheck,
    Building2,
    ChevronRight,
    Handshake,
    History,
    LayoutGrid,
    Leaf,
    MapPin,
    MessageCircle,
    ShieldCheck,
    Snowflake,
    Sprout,
    Star,
    Store,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { COPY, FOUNDED_YEAR, HERO_BANNER_URL } from "../data/freshmartData";
import {
    CategoryId,
    CategoryItem,
    Language,
    PageId,
    Product,
    ShowcaseFilter,
    Testimonial,
} from "../types";
import { AppIcon } from "./AppIcon";
import { SafeImage } from "./SafeImage";

interface HomePageProps {
    language: Language;
    onNavigate: (page: PageId, category?: CategoryId) => void;
    onSelectProduct: (product: Product) => void;
    onOpenInquiryModal: () => void;
}

type HomeProps = {
    categories: CategoryItem[];
    featuredProducts: Product[];
    showcaseProducts: Product[];
    testimonials: Testimonial[];
    branchesCount: number;
};

// Daftarkan plugin hanya di browser (aman untuk Inertia SSR)
if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const SHOWCASE_FILTERS: ShowcaseFilter[] = [
    "Semua",
    "Favorit Keluarga",
    "Organik Lokal",
    "Pilihan Ibu Bijak",
];

// Teks di luar objek COPY (freshmartData) agar halaman ini sepenuhnya dwibahasa
// {count} akan diganti dengan jumlah cabang dari database
const h = {
    id: {
        trust: [
            { label: "Tahun", sub: "Melayani" },
            { label: "Cabang", sub: "Swalayan" },
            { label: "Petani", sub: "& Mitra UMKM" },
            { label: "Segar", sub: "Bergaransi" },
        ],
        heroAlt: "Lorong Sayur dan Buah Segar Swalayan FreshMart",
        heroFallback: "Lorong Sayur & Buah Segar FreshMart",
        qualityLabel: "Jaminan Mutu",
        qualityValue: "Organik & Higienis",
        certLabel: "Sertifikasi Resmi",
        certValue: "Halal MUI & BPOM",
        harvest: "Panen Subuh Petani Lokal",
        coldChain: "Pelajari Proses Rantai Dingin Kami",
        detail: "Detail Mutu",
        profile: "Profil Produk",
        filters: {
            Semua: "Semua",
            "Favorit Keluarga": "Favorit Keluarga",
            "Organik Lokal": "Organik Lokal",
            "Pilihan Ibu Bijak": "Pilihan Ibu Bijak",
        },
        filterLabel: "Filter etalase produk",
        why: [
            {
                title: "Panen Subuh & Rantai Dingin",
                desc: "Komoditas dipetik pukul 04.00 subuh dan dikirim dengan armada berpendingin khusus agar vitamin dan tekstur tetap prima.",
            },
            {
                title: "Kemitraan Adil Petani Lokal",
                desc: "Bermitra langsung dengan ratusan kelompok tani lokal tanpa perantara berlebih, menjaga kesejahteraan petani dan kualitas pasokan.",
            },
            {
                title: "Garansi 100% Segar Baru",
                desc: "Komitmen mutu tanpa kompromi: apabila ditemukan produk kurang segar di gerai kami, kami ganti baru dalam 24 jam.",
            },
            {
                title: "Swalayan Nyaman & Higienis",
                desc: "Tata ruang gerai luas, bersih, ramah keluarga, dilengkapi In-Store Bakery hangat dan counter daging bersertifikat Halal MUI.",
            },
        ],
        b1Badge: "Gerakan Petani Berdaya",
        b1Title: "Tumbuh Bersama 500+ Petani & UMKM Lokal",
        b1Desc: "Setiap langkah belanja Anda di gerai FreshMart turut mendukung kesejahteraan keluarga petani di lereng Merapi, Temanggung, dan Kopeng secara berkelanjutan.",
        b1Cta: "Program Kemitraan",
        b2Badge: "Jaringan {count} Gerai Swalayan",
        b2Title: "Temukan Gerai FreshMart Terdekat dari Rumah Anda",
        b2Desc: "Hadir di Yogyakarta, Solo, Magelang, dan Semarang dengan fasilitas lengkap, parkir luas, serta layanan informasi stok via Halo FreshMart.",
        b2Cta: "Lihat Lokasi Cabang",
        b2Ask: "Tanya Stok Cabang",
        trustKicker: "Kepercayaan Keluarga",
        trustTitle: "Dicintai Ribuan Keluarga Tiap Hari",
        ratingBasis: "Berdasarkan 12.000+ Ulasan Google Maps",
        ratingAria: "Rating 4,9 dari 5",
    },
    en: {
        trust: [
            { label: "Years", sub: "Serving" },
            { label: "Branches", sub: "Supermarkets" },
            { label: "Farmers", sub: "& SME partners" },
            { label: "Fresh", sub: "Guaranteed" },
        ],
        heroAlt: "Fresh vegetable and fruit aisle at FreshMart Supermarket",
        heroFallback: "FreshMart Fresh Produce Aisle",
        qualityLabel: "Quality Assurance",
        qualityValue: "Organic & Hygienic",
        certLabel: "Official Certification",
        certValue: "Halal MUI & BPOM",
        harvest: "Dawn Harvest by Local Farmers",
        coldChain: "Learn About Our Cold Chain",
        detail: "Quality Details",
        profile: "Product Profile",
        filters: {
            Semua: "All",
            "Favorit Keluarga": "Family Favorites",
            "Organik Lokal": "Local Organic",
            "Pilihan Ibu Bijak": "Smart Mom's Choice",
        },
        filterLabel: "Filter product showcase",
        why: [
            {
                title: "Dawn Harvest & Cold Chain",
                desc: "Produce is picked at 04:00 and delivered in dedicated refrigerated fleets so vitamins and texture stay at their best.",
            },
            {
                title: "Fair Partnership with Local Farmers",
                desc: "We partner directly with hundreds of local farmer groups without excess middlemen, protecting farmer welfare and supply quality.",
            },
            {
                title: "100% Fresh Replacement Guarantee",
                desc: "An uncompromising quality promise: if you find a product that is not fresh at our stores, we replace it within 24 hours.",
            },
            {
                title: "Comfortable & Hygienic Supermarket",
                desc: "Spacious, clean, family-friendly store layouts with a warm In-Store Bakery and Halal MUI certified meat counters.",
            },
        ],
        b1Badge: "Empowered Farmers Movement",
        b1Title: "Growing Together with 500+ Local Farmers & SMEs",
        b1Desc: "Every purchase at FreshMart supports the welfare of farming families on the slopes of Merapi, in Temanggung, and in Kopeng, sustainably.",
        b1Cta: "Partnership Program",
        b2Badge: "Network of {count} Supermarkets",
        b2Title: "Find the Nearest FreshMart Store to Your Home",
        b2Desc: "Present in Yogyakarta, Solo, Magelang, and Semarang with complete facilities, ample parking, and stock information via Halo FreshMart.",
        b2Cta: "View Store Locations",
        b2Ask: "Ask About Branch Stock",
        trustKicker: "Trusted by Families",
        trustTitle: "Loved by Thousands of Families Every Day",
        ratingBasis: "Based on 12,000+ Google Maps Reviews",
        ratingAria: "Rating 4.9 out of 5",
    },
} as const;

const whyIcons = [Snowflake, Handshake, ShieldCheck, Store];

const badgeClasses = (tone?: Product["badgeTone"]) => {
    switch (tone) {
        case "secondary":
            return "bg-secondary text-on-secondary";
        case "tertiary":
            return "bg-tertiary-container text-on-tertiary-container";
        case "primary-container":
            return "bg-primary-container text-on-primary";
        default:
            return "bg-primary text-on-primary";
    }
};

interface ProductCardProps {
    product: Product;
    language: Language;
    variant: "featured" | "showcase";
    detailLabel: string;
    onSelect: (product: Product) => void;
}

// Kartu produk: nama menjadi tombol "stretched" sehingga seluruh kartu bisa diklik
// dan tetap valid secara semantik/keyboard (menggantikan div role="button").
function ProductCard({
    product,
    language,
    variant,
    detailLabel,
    onSelect,
}: ProductCardProps) {
    const featured = variant === "featured";
    const name = language === "id" ? product.name : product.nameEn;
    const desc =
        language === "id" ? product.description : product.descriptionEn;

    return (
        <article
            className={`${
                featured ? "feat-card" : "show-card"
            } group relative bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-4 flex flex-col justify-between overflow-hidden motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-300 hover:border-primary/40 hover:shadow-xl motion-safe:hover:-translate-y-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                featured ? "shadow-sm" : ""
            }`}
        >
            <div>
                <div
                    className={`w-full ${
                        featured ? "h-44 mb-4" : "h-40 mb-3"
                    } rounded-xl overflow-hidden bg-surface-container-low relative`}
                >
                    <SafeImage
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
                        fallbackIcon={product.fallbackIcon}
                        fallbackLabel={product.name}
                    />
                    {product.badge && (
                        <span
                            className={`absolute top-2.5 left-2.5 text-xs font-extrabold px-2.5 py-1 rounded-full shadow-md ${badgeClasses(
                                product.badgeTone,
                            )}`}
                        >
                            {product.badge}
                        </span>
                    )}
                    {featured && (
                        <div className="absolute bottom-2 left-2 bg-black/65 text-white text-xs px-2 py-0.5 rounded">
                            {product.origin}
                        </div>
                    )}
                </div>

                {featured ? (
                    <div className="text-xs font-semibold text-primary mb-1">
                        {product.certifications.join(" · ")}
                    </div>
                ) : (
                    <p className="text-xs text-on-surface-variant">
                        {product.origin}
                    </p>
                )}

                <h3 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                    <button
                        type="button"
                        onClick={() => onSelect(product)}
                        className="text-left cursor-pointer focus:outline-none after:absolute after:inset-0 after:content-['']"
                    >
                        {name}
                        <span className="sr-only"> — {detailLabel}</span>
                    </button>
                </h3>
                <p className="text-sm text-on-surface-variant mt-1 line-clamp-2 leading-relaxed">
                    {desc}
                </p>
            </div>

            <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-2 text-sm">
                <span className="text-on-surface-variant font-medium truncate">
                    {featured
                        ? product.unitLabel
                        : product.certifications.join(" · ")}
                </span>
                <span
                    aria-hidden="true"
                    className="font-bold text-primary shrink-0 inline-flex items-center gap-1 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                >
                    {detailLabel}
                    {featured ? (
                        <ArrowRight className="w-4 h-4" />
                    ) : (
                        <ChevronRight className="w-4 h-4" />
                    )}
                </span>
            </div>
        </article>
    );
}

export function HomePage({
    language,
    onNavigate,
    onSelectProduct,
    onOpenInquiryModal,
}: HomePageProps) {
    const {
        categories,
        featuredProducts,
        showcaseProducts,
        testimonials,
        branchesCount,
    } = usePage<HomeProps>().props;

    const [activeShowcaseFilter, setActiveShowcaseFilter] =
        useState<ShowcaseFilter>("Semua");
    const rootRef = useRef<HTMLDivElement>(null);

    const t = COPY[language];
    const x = (language === "id" ? h.id : h.en) as typeof h.id;

    // Ganti placeholder {count} dengan jumlah cabang dari database
    const fill = (s: string) => s.replaceAll("{count}", String(branchesCount));

    const filteredShowcaseProducts =
        activeShowcaseFilter === "Semua"
            ? showcaseProducts
            : showcaseProducts.filter((p) =>
                  p.tags.includes(activeShowcaseFilter),
              );

    const yearsServing = new Date().getFullYear() - FOUNDED_YEAR;

    const trust = [
        { Icon: History, n: yearsServing, suffix: "+" },
        { Icon: Store, n: branchesCount, suffix: "" },
        { Icon: Sprout, n: 500, suffix: "+" },
        { Icon: BadgeCheck, n: 100, suffix: "%" },
    ];

    // Tinggi halaman berubah saat filter etalase berganti: hitung ulang posisi trigger
    useEffect(() => {
        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(id);
    }, [filteredShowcaseProducts.length]);

    // ===== GSAP: intro, parallax, count-up, scroll reveal =====
    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // 1) Intro hero
                const intro = gsap.timeline({
                    defaults: { ease: "power3.out" },
                });
                intro
                    .from(".hero-item", {
                        y: 32,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.12,
                        clearProps: "all",
                    })
                    .from(
                        ".hero-media",
                        {
                            x: 50,
                            opacity: 0,
                            scale: 0.96,
                            duration: 1,
                            clearProps: "all",
                        },
                        0.2,
                    )
                    .from(
                        ".hero-stat",
                        {
                            y: 24,
                            opacity: 0,
                            duration: 0.6,
                            stagger: 0.1,
                            clearProps: "all",
                        },
                        "-=0.5",
                    );

                // 2) Count-up (ubah text node yang sama agar aman bagi React)
                const counters: { node: ChildNode; end: number }[] = [];
                gsap.utils
                    .toArray<HTMLElement>("[data-count]")
                    .forEach((el) => {
                        const node = el.firstChild;
                        const end = Number(el.dataset.count);
                        if (!node || Number.isNaN(end)) return;
                        counters.push({ node, end });
                        const state = { value: 0 };
                        node.nodeValue = "0";
                        intro.to(
                            state,
                            {
                                value: end,
                                duration: 1.4,
                                ease: "power2.out",
                                onUpdate: () => {
                                    node.nodeValue = String(
                                        Math.round(state.value),
                                    );
                                },
                            },
                            0.7,
                        );
                    });

                // 3) Parallax hero: blob dan foto di dalam bingkainya
                const heroScroll = {
                    trigger: ".hero-section",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                };
                gsap.to(".hero-blob-a", {
                    yPercent: -45,
                    ease: "none",
                    scrollTrigger: heroScroll,
                });
                gsap.to(".hero-blob-b", {
                    yPercent: 35,
                    ease: "none",
                    scrollTrigger: heroScroll,
                });
                gsap.fromTo(
                    ".parallax-img",
                    { yPercent: -6 },
                    {
                        yPercent: 6,
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".hero-media",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    },
                );

                // Lencana di atas foto melayang halus
                gsap.utils
                    .toArray<HTMLElement>(".float-card")
                    .forEach((el, i) => {
                        gsap.to(el, {
                            y: -8,
                            duration: 2.2 + i * 0.4,
                            ease: "sine.inOut",
                            yoyo: true,
                            repeat: -1,
                        });
                    });

                // 4) Reveal: judul section, kartu kategori, produk unggulan, keunggulan
                const reveals = gsap.utils.toArray<HTMLElement>(
                    ".reveal, .cat-card, .feat-card, .why-card",
                );
                gsap.set(reveals, { opacity: 0, y: 36 });
                ScrollTrigger.batch(reveals, {
                    start: "top 90%",
                    once: true,
                    onEnter: (batch) =>
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            stagger: 0.1,
                            ease: "power3.out",
                            overwrite: true,
                            clearProps: "all",
                        }),
                });

                // 5) Banner kemitraan: masuk dari sisi berlawanan + ikon berparalaks
                const bannerTrigger = {
                    trigger: ".banner-section",
                    start: "top 78%",
                    once: true,
                };
                gsap.from(".slide-left", {
                    x: -56,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: bannerTrigger,
                });
                gsap.from(".slide-right", {
                    x: 56,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: bannerTrigger,
                });
                const bannerScroll = {
                    trigger: ".banner-section",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                };
                gsap.fromTo(
                    ".banner-icon-a",
                    { yPercent: 18, rotation: -6 },
                    {
                        yPercent: -18,
                        rotation: 6,
                        ease: "none",
                        scrollTrigger: bannerScroll,
                    },
                );
                gsap.fromTo(
                    ".banner-icon-b",
                    { yPercent: -18, rotation: 6 },
                    {
                        yPercent: 18,
                        rotation: -6,
                        ease: "none",
                        scrollTrigger: bannerScroll,
                    },
                );

                return () => {
                    counters.forEach(({ node, end }) => {
                        node.nodeValue = String(end);
                    });
                };
            });

            return () => mm.revert();
        },
        { scope: rootRef },
    );

    // Etalase produk: reveal bertahap, diulang setiap filter berganti
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const cards = gsap.utils.toArray<HTMLElement>(".show-card");
                if (cards.length === 0) return;
                gsap.set(cards, { opacity: 0, y: 40 });
                ScrollTrigger.batch(cards, {
                    start: "top 94%",
                    once: true,
                    onEnter: (batch) =>
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.6,
                            stagger: 0.07,
                            ease: "power3.out",
                            overwrite: true,
                            clearProps: "all",
                        }),
                });
            });
            return () => mm.revert();
        },
        {
            scope: rootRef,
            dependencies: [activeShowcaseFilter, showcaseProducts],
            revertOnUpdate: true,
        },
    );

    return (
        <>
            <Head title="Home" />

            <div ref={rootRef} className="flex flex-col w-full">
                {/* Hero Section */}
                <section className="hero-section relative overflow-hidden pt-6 pb-12 lg:pb-16 bg-linear-to-b from-surface-container-low via-background to-background">
                    <div
                        aria-hidden="true"
                        className="hero-blob-a pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
                    />
                    <div
                        aria-hidden="true"
                        className="hero-blob-b pointer-events-none absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-secondary-container/50 blur-3xl"
                    />

                    <div className="relative max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            {/* Left Content */}
                            <div className="lg:col-span-7 flex flex-col gap-5">
                                <div className="hero-item inline-flex items-center gap-2 self-start bg-secondary-container/70 border border-primary/20 px-3.5 py-1.5 rounded-full">
                                    <span
                                        className="w-2.5 h-2.5 rounded-full bg-primary"
                                        aria-hidden="true"
                                    />
                                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                        {t.heroBadge}
                                    </span>
                                </div>

                                <h1 className="hero-item text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-[1.15] text-balance">
                                    {t.heroTitlePrefix}{" "}
                                    <span className="text-primary underline decoration-secondary-container decoration-wavy underline-offset-8">
                                        {t.heroTitleAccent}
                                    </span>
                                </h1>

                                <p className="hero-item text-base text-on-surface-variant max-w-xl leading-relaxed">
                                    {t.heroDesc}
                                </p>

                                {/* Dual CTA */}
                                <div className="hero-item flex flex-wrap items-center gap-4 pt-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("tentang-kami")
                                        }
                                        className={`inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-primary-container hover:bg-primary text-on-primary text-sm font-bold shadow-lg shadow-primary-container/30 transition-[background-color,box-shadow] motion-safe:hover:scale-[1.02] motion-safe:active:scale-95 cursor-pointer ${focusRing}`}
                                    >
                                        <Building2
                                            className="w-5 h-5"
                                            aria-hidden="true"
                                        />
                                        {t.heroCtaPrimary}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("produk-kategori", "all")
                                        }
                                        className={`inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-surface-container-lowest border border-outline-variant/60 hover:border-primary text-on-surface text-sm font-bold hover:bg-surface-container transition-colors cursor-pointer ${focusRing}`}
                                    >
                                        <LayoutGrid
                                            className="w-5 h-5 text-primary"
                                            aria-hidden="true"
                                        />
                                        {t.heroCtaSecondary}
                                    </button>
                                </div>

                                {/* Trust chips / tonggak perusahaan */}
                                <dl className="hero-item grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-outline-variant/30">
                                    {trust.map(({ Icon, n, suffix }, i) => (
                                        <div
                                            key={x.trust[i].label}
                                            className="hero-stat flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/20 shadow-sm"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
                                                <Icon
                                                    className="w-5 h-5"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                            <div className="flex flex-col">
                                                <dd className="text-sm font-bold text-on-surface tabular-nums order-first">
                                                    <span data-count={n}>
                                                        {n}
                                                    </span>
                                                    {suffix} {x.trust[i].label}
                                                </dd>
                                                <dt className="text-xs text-on-surface-variant">
                                                    {x.trust[i].sub}
                                                </dt>
                                            </div>
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            {/* Right Hero Visual */}
                            <div className="hero-media lg:col-span-5 relative">
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-surface-container-lowest group h-110">
                                    <div className="parallax-img absolute inset-[-10%]">
                                        <SafeImage
                                            src={HERO_BANNER_URL}
                                            alt={x.heroAlt}
                                            className="w-full h-full object-cover object-center"
                                            fallbackIcon="storefront"
                                            fallbackLabel={x.heroFallback}
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                                    {/* Lencana: Jaminan Mutu */}
                                    <div className="float-card absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/60 shadow-lg flex items-center gap-2.5">
                                        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary">
                                            <Leaf
                                                className="w-5 h-5"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs uppercase tracking-wider font-bold text-primary">
                                                {x.qualityLabel}
                                            </span>
                                            <span className="text-sm font-bold text-on-surface">
                                                {x.qualityValue}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Lencana: Sertifikasi Resmi */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("tentang-kami")
                                        }
                                        className={`absolute bottom-4 right-4 bg-tertiary-container/95 text-on-tertiary-container px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-sm border border-tertiary-fixed motion-safe:hover:scale-105 transition-transform cursor-pointer text-left ${focusRing}`}
                                    >
                                        <ShieldCheck
                                            className="w-6 h-6 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <div>
                                            <p className="text-xs font-bold uppercase leading-tight">
                                                {x.certLabel}
                                            </p>
                                            <p className="text-base font-extrabold leading-tight">
                                                {x.certValue}
                                            </p>
                                        </div>
                                    </button>

                                    {/* Info panen */}
                                    <div className="float-card absolute bottom-4 left-4 text-white text-xs flex items-center gap-2 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full">
                                        <Sprout
                                            className="w-4 h-4 text-primary-fixed"
                                            aria-hidden="true"
                                        />
                                        <span>{x.harvest}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Kategori Belanja Unggulan (Store Departments) */}
                <section className="py-12 bg-surface-container-lowest border-y border-outline-variant/30">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                    {t.categoryKicker}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                    {t.categoryTitle}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() =>
                                    onNavigate("produk-kategori", "all")
                                }
                                className={`group inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-primary hover:text-secondary cursor-pointer self-start md:self-auto rounded ${focusRing}`}
                            >
                                {t.seeAllCategories}
                                <ArrowRight
                                    className="w-5 h-5 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() =>
                                        onNavigate("produk-kategori", cat.id)
                                    }
                                    className={`cat-card group flex flex-col items-center text-center p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-container/40 border border-outline-variant/20 hover:border-primary/40 motion-safe:transition-[background-color,border-color,box-shadow,translate] shadow-sm hover:shadow-md motion-safe:hover:-translate-y-1 cursor-pointer ${focusRing}`}
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary flex items-center justify-center transition-colors mb-2.5">
                                        <AppIcon
                                            name={cat.icon}
                                            className="w-7 h-7"
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors leading-tight">
                                        {language === "id"
                                            ? cat.nameId
                                            : cat.nameEn}
                                    </span>
                                    <span className="text-xs text-on-surface-variant mt-0.5">
                                        {language === "id"
                                            ? cat.subtitleId
                                            : cat.subtitleEn}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Standar Kurasi & Komoditas Unggulan */}
                <section className="py-14 bg-background" id="standar-kurasi">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="reveal flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-outline-variant/30">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-secondary-container text-primary flex items-center justify-center shrink-0">
                                    <BadgeCheck
                                        className="w-6 h-6"
                                        aria-hidden="true"
                                    />
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface">
                                            {t.highlightTitle}
                                        </h2>
                                        <span className="bg-primary text-on-primary text-xs px-2.5 py-0.5 rounded-md font-bold uppercase">
                                            {t.highlightBadge}
                                        </span>
                                    </div>
                                    <p className="text-sm text-on-surface-variant mt-0.5">
                                        {t.highlightSubtitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => onNavigate("tentang-kami")}
                                className={`inline-flex items-center gap-2 min-h-11 bg-surface-container-lowest px-4 rounded-2xl border border-outline-variant/40 shadow-sm text-sm font-bold text-primary hover:border-primary transition-colors self-start lg:self-auto cursor-pointer ${focusRing}`}
                            >
                                <Snowflake
                                    className="w-5 h-5"
                                    aria-hidden="true"
                                />
                                <span>{x.coldChain}</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
                            {featuredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    language={language}
                                    variant="featured"
                                    detailLabel={x.detail}
                                    onSelect={onSelectProduct}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Nilai Keunggulan FreshMart */}
                <section className="py-14 bg-surface-container-low/70">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="reveal text-center max-w-2xl mx-auto mb-10">
                            <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                {t.whyKicker}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1 text-balance">
                                {t.whyTitle}
                            </h2>
                            <p className="text-sm text-on-surface-variant mt-2">
                                {t.whySubtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {x.why.map(({ title, desc }, i) => {
                                const Icon = whyIcons[i];
                                return (
                                    <div
                                        key={title}
                                        className="why-card group bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-300 hover:shadow-lg hover:border-primary/30 motion-safe:hover:-translate-y-1"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center mb-4 shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-3">
                                            <Icon
                                                className="w-6 h-6"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <h3 className="text-lg font-bold text-on-surface mb-2">
                                            {title}
                                        </h3>
                                        <p className="text-sm text-on-surface-variant leading-relaxed">
                                            {desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Etalase Produk Pilihan Keluarga */}
                <section className="py-14 bg-surface-container-lowest">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                    {t.showcaseKicker}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                    {t.showcaseTitle}
                                </h2>
                            </div>

                            {/* Filter Tabs */}
                            <div
                                role="group"
                                aria-label={x.filterLabel}
                                className="inline-flex p-1 bg-surface-container-low rounded-xl border border-outline-variant/30 text-sm font-semibold overflow-x-auto no-scrollbar"
                            >
                                {SHOWCASE_FILTERS.map((tab) => {
                                    const active = activeShowcaseFilter === tab;
                                    return (
                                        <button
                                            key={tab}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() =>
                                                setActiveShowcaseFilter(tab)
                                            }
                                            className={`min-h-10 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${focusRing} ${
                                                active
                                                    ? "bg-primary text-on-primary shadow-sm"
                                                    : "text-on-surface-variant hover:text-primary"
                                            }`}
                                        >
                                            {x.filters[tab]}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredShowcaseProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    language={language}
                                    variant="showcase"
                                    detailLabel={x.profile}
                                    onSelect={onSelectProduct}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Dual Banner Kemitraan Petani & Kunjungi Gerai */}
                <section className="banner-section py-12 bg-background">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Banner 1: Kemitraan Petani Nusantara */}
                            <div className="slide-left relative overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary p-8 md:p-10 flex flex-col justify-between shadow-xl">
                                <div className="relative z-10 max-w-md">
                                    <span className="inline-block bg-secondary-container text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                                        {x.b1Badge}
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-bold leading-snug mb-3">
                                        {x.b1Title}
                                    </h3>
                                    <p className="text-on-primary/90 text-sm leading-relaxed mb-6">
                                        {x.b1Desc}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("tentang-kami")
                                        }
                                        className="group inline-flex items-center gap-2 min-h-11 bg-surface-container-lowest text-primary hover:bg-surface-container text-sm font-bold px-5 rounded-full motion-safe:active:scale-95 transition-colors shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    >
                                        <span>{x.b1Cta}</span>
                                        <ArrowRight
                                            className="w-5 h-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>
                                <div
                                    aria-hidden="true"
                                    className="banner-icon-a absolute -right-12 -bottom-10 opacity-15 pointer-events-none"
                                >
                                    <Sprout className="w-64 h-64 text-white" />
                                </div>
                            </div>

                            {/* Banner 2: Kunjungi Gerai & Layanan Pelanggan */}
                            <div className="slide-right relative overflow-hidden rounded-3xl bg-linear-to-br from-inverse-surface via-inverse-surface/95 to-slate-900 text-surface-container-lowest p-8 md:p-10 flex flex-col justify-between shadow-xl border border-outline/20">
                                <div className="relative z-10 max-w-md">
                                    <span className="inline-block bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                                        {fill(x.b2Badge)}
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-bold leading-snug mb-3">
                                        {x.b2Title}
                                    </h3>
                                    <p className="text-inverse-on-surface/80 text-sm leading-relaxed mb-6">
                                        {x.b2Desc}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onNavigate("lokasi-toko")
                                            }
                                            className={`inline-flex items-center gap-2 min-h-11 bg-primary text-on-primary hover:bg-primary-container text-sm font-bold px-5 rounded-full motion-safe:active:scale-95 transition-colors shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed`}
                                        >
                                            <MapPin
                                                className="w-5 h-5"
                                                aria-hidden="true"
                                            />
                                            <span>{x.b2Cta}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={onOpenInquiryModal}
                                            className="inline-flex items-center gap-1.5 min-h-11 px-2 text-sm text-primary-fixed hover:underline cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
                                        >
                                            <MessageCircle
                                                className="w-4 h-4"
                                                aria-hidden="true"
                                            />
                                            {x.b2Ask}
                                        </button>
                                    </div>
                                </div>
                                <div
                                    aria-hidden="true"
                                    className="banner-icon-b absolute -right-8 -bottom-10 opacity-10 pointer-events-none"
                                >
                                    <Store className="w-60 h-60 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimoni Pelanggan Setia & Google Review */}
                <section className="py-14 bg-surface-container-lowest border-t border-outline-variant/30">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="reveal flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-outline-variant/30">
                            <div>
                                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                    {x.trustKicker}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                    {x.trustTitle}
                                </h2>
                            </div>

                            <div className="flex items-center gap-4 bg-surface-container-low px-5 py-3 rounded-2xl border border-outline-variant/40">
                                <div
                                    role="img"
                                    aria-label={x.ratingAria}
                                    className="flex items-center gap-1 text-tertiary-container"
                                >
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-6 h-6 fill-current"
                                            aria-hidden="true"
                                        />
                                    ))}
                                </div>
                                <div>
                                    <div className="text-base font-extrabold text-on-surface tabular-nums">
                                        4.9 / 5.0
                                    </div>
                                    <div className="text-xs text-on-surface-variant">
                                        {x.ratingBasis}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial marquee; untuk reduced-motion berubah jadi baris yang bisa di-scroll */}
                        <div className="reveal relative overflow-hidden motion-reduce:overflow-x-auto py-4">
                            <div
                                aria-hidden="true"
                                className="absolute inset-y-0 left-0 z-10 w-16 md:w-28 bg-linear-to-r from-surface-container-lowest to-transparent pointer-events-none motion-reduce:hidden"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-y-0 right-0 z-10 w-16 md:w-28 bg-linear-to-l from-surface-container-lowest to-transparent pointer-events-none motion-reduce:hidden"
                            />

                            <ul className="flex w-max animate-marquee motion-reduce:animate-none hover:[animation-play-state:paused]">
                                {[0, 1].map((copyIndex) =>
                                    testimonials.map((item) => (
                                        <li
                                            key={`${copyIndex}-${item.name}`}
                                            aria-hidden={copyIndex === 1}
                                            className={`w-80 md:w-95 min-h-57.5 shrink-0 mr-6 p-6 rounded-2xl bg-surface border border-outline-variant/30 shadow-sm flex flex-col justify-between ${
                                                copyIndex === 1
                                                    ? "motion-reduce:hidden"
                                                    : ""
                                            }`}
                                        >
                                            <div>
                                                <div
                                                    className="flex gap-0.5 text-tertiary-container mb-3"
                                                    aria-hidden="true"
                                                >
                                                    {Array.from({
                                                        length: 5,
                                                    }).map((_, idx) => (
                                                        <Star
                                                            key={idx}
                                                            className="w-5 h-5 fill-current"
                                                        />
                                                    ))}
                                                </div>
                                                <p className="text-sm text-on-surface-variant leading-relaxed italic mb-4">
                                                    &ldquo;{item.quote}&rdquo;
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-3 pt-3 border-t border-outline-variant/20">
                                                <div className="w-10 h-10 rounded-full bg-secondary-container text-primary font-bold flex items-center justify-center text-sm shrink-0">
                                                    {item.initials}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-on-surface">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-on-surface-variant">
                                                        {item.role}
                                                    </p>
                                                </div>
                                            </div>
                                        </li>
                                    )),
                                )}
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
