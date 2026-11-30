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
import { useState } from "react";
import {
    CATEGORIES,
    COPY,
    FEATURED_HIGHLIGHT_PRODUCTS,
    HERO_BANNER_URL,
    SHOWCASE_PRODUCTS,
    testimonials,
} from "../data/freshmartData";
import {
    CategoryId,
    Language,
    PageId,
    Product,
    ShowcaseFilter,
} from "../types";
import { AppIcon } from "./AppIcon";
import { SafeImage } from "./SafeImage";
import { Head } from "@inertiajs/react";
import { useGsapScroll } from "../hooks/useGsapScroll";
import gsap from "gsap";
import { useEffect, useRef } from "react";

interface HomePageProps {
    language: Language;
    onNavigate: (page: PageId, category?: CategoryId) => void;
    onSelectProduct: (product: Product) => void;
    onOpenInquiryModal: () => void;
}

export function HomePage({
    language,
    onNavigate,
    onSelectProduct,
    onOpenInquiryModal,
}: HomePageProps) {
    const [activeShowcaseFilter, setActiveShowcaseFilter] =
        useState<ShowcaseFilter>("Semua");
    const pageRef = useGsapScroll();
    const heroRef = useRef<HTMLDivElement>(null);

    const t = COPY[language];

    useEffect(() => {
        const hero = heroRef.current;
        if (!hero) return;

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const timeline = gsap.timeline({
                    defaults: {
                        ease: "power3.out",
                    },
                });

                timeline
                    .from(".hero-badge", {
                        y: 20,
                        opacity: 0,
                        duration: 0.6,
                    })
                    .from(
                        ".hero-title",
                        {
                            y: 40,
                            opacity: 0,
                            duration: 0.85,
                        },
                        "-=0.3",
                    )
                    .from(
                        ".hero-description",
                        {
                            y: 25,
                            opacity: 0,
                            duration: 0.7,
                        },
                        "-=0.5",
                    )
                    .from(
                        ".hero-actions",
                        {
                            y: 20,
                            opacity: 0,
                            duration: 0.65,
                        },
                        "-=0.4",
                    )
                    .from(
                        ".hero-stats",
                        {
                            y: 25,
                            opacity: 0,
                            duration: 0.7,
                        },
                        "-=0.35",
                    )
                    .from(
                        ".hero-visual",
                        {
                            x: 50,
                            opacity: 0,
                            scale: 0.96,
                            duration: 1,
                        },
                        "-=0.9",
                    );
            });

            return () => mm.revert();
        }, hero);

        return () => ctx.revert();
    }, []);

    const filteredShowcaseProducts =
        activeShowcaseFilter === "Semua"
            ? SHOWCASE_PRODUCTS
            : SHOWCASE_PRODUCTS.filter((p) =>
                  p.tags.includes(activeShowcaseFilter),
              );

    const getBadgeClasses = (tone?: Product["badgeTone"]) => {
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

    return (
        <>
            <Head title="Home" />

            <div ref={pageRef} className="flex flex-col w-full">
                {/* Hero Section */}
                <section
                    ref={heroRef}
                    className="relative overflow-hidden pt-4 pb-12 lg:pb-16 bg-linear-to-b from-surface-container-low via-background to-background"
                >
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            {/* Left Content */}
                            <div className="lg:col-span-7 flex flex-col gap-5">
                                <div className="inline-flex items-center gap-2 self-start bg-secondary-container/70 border border-primary/20 px-3.5 py-1.5 rounded-full">
                                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                        {t.heroBadge}
                                    </span>
                                </div>

                                <h1 className="text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-[1.15] text-balance">
                                    {t.heroTitlePrefix}{" "}
                                    <span className="text-primary underline decoration-secondary-container decoration-wavy underline-offset-8">
                                        {t.heroTitleAccent}
                                    </span>
                                </h1>

                                <p className="text-base text-on-surface-variant max-w-xl leading-relaxed">
                                    {t.heroDesc}
                                </p>

                                {/* Dual CTA */}
                                <div className="flex flex-wrap items-center gap-4 pt-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("tentang-kami")
                                        }
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-sm font-bold shadow-lg shadow-primary-container/30 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                                    >
                                        <Building2 className="w-5 h-5" />
                                        {t.heroCtaPrimary}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("produk-kategori", "all")
                                        }
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-lowest border border-outline-variant/60 hover:border-primary text-on-surface text-sm font-bold hover:bg-surface-container transition-all cursor-pointer"
                                    >
                                        <LayoutGrid className="w-5 h-5 text-primary" />
                                        {t.heroCtaSecondary}
                                    </button>
                                </div>

                                {/* Trust Chips / Company Milestones */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-outline-variant/30">
                                    {[
                                        {
                                            Icon: History,
                                            title: "20+ Tahun",
                                            sub: "Melayani",
                                        },
                                        {
                                            Icon: Store,
                                            title: "15+ Cabang",
                                            sub: "Swalayan",
                                        },
                                        {
                                            Icon: Sprout,
                                            title: "500+ Petani",
                                            sub: "& Mitra UMKM",
                                        },
                                        {
                                            Icon: BadgeCheck,
                                            title: "100% Segar",
                                            sub: "Bergaransi",
                                        },
                                    ].map(({ Icon, title, sub }) => (
                                        <div
                                            key={title}
                                            className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/20 shadow-sm"
                                        >
                                            <div className="w-9 h-9 rounded-lg bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold text-on-surface">
                                                    {title}
                                                </span>
                                                <span className="text-[11px] text-outline">
                                                    {sub}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Hero Visual */}
                            <div className="lg:col-span-5 relative hero-visual">
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-surface-container-lowest group h-110">
                                    <div className="absolute inset-[-10%] gsap-parallax">
                                        <SafeImage
                                            src={HERO_BANNER_URL}
                                            alt="Lorong Sayur dan Buah Segar Swalayan FreshMart"
                                            className="w-full h-full object-cover object-center"
                                            fallbackIcon="storefront"
                                            fallbackLabel="Lorong Sayur & Buah Segar FreshMart"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                                    {/* Floating Badge: Jaminan Mutu */}
                                    <div className="gsap-float absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/60 shadow-lg flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
                                            <Leaf className="w-4.5 h-4.5" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[11px] uppercase tracking-wider font-bold text-primary">
                                                Jaminan Mutu
                                            </span>
                                            <span className="text-xs font-bold text-on-surface">
                                                Organik &amp; Higienis
                                            </span>
                                        </div>
                                    </div>

                                    {/* Floating Badge: Official Certification */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("tentang-kami")
                                        }
                                        className="absolute bottom-4 right-4 bg-tertiary-container/95 text-on-tertiary-container px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-sm border border-tertiary-fixed hover:scale-105 transition-transform cursor-pointer text-left"
                                    >
                                        <ShieldCheck className="w-6 h-6 shrink-0" />
                                        <div>
                                            <p className="text-[11px] font-bold uppercase leading-tight">
                                                Sertifikasi Resmi
                                            </p>
                                            <p className="text-base font-extrabold leading-tight">
                                                Halal MUI &amp; BPOM
                                            </p>
                                        </div>
                                    </button>

                                    {/* Mini Harvest Info badge */}
                                    <div className="absolute bottom-4 left-4 text-white text-xs flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full">
                                        <Sprout className="w-4 h-4 text-primary-fixed" />
                                        <span>Panen Subuh Petani Lokal</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Kategori Belanja Unggulan (8 Store Departments) */}
                <section className="py-12 bg-surface-container-lowest border-y border-outline-variant/30 gsap-reveal">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                    {t.categoryKicker}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-on-surface mt-1">
                                    {t.categoryTitle}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() =>
                                    onNavigate("produk-kategori", "all")
                                }
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-secondary group cursor-pointer self-start md:self-auto"
                            >
                                {t.seeAllCategories}
                                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 gsap-stagger">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() =>
                                        onNavigate("produk-kategori", cat.id)
                                    }
                                    className="gsap-card group flex flex-col items-center text-center p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-container/40 border border-outline-variant/20 hover:border-primary/40 transition-all shadow-sm hover:shadow-md cursor-pointer"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary flex items-center justify-center transition-colors mb-2.5">
                                        <AppIcon
                                            name={cat.icon}
                                            className="w-7 h-7"
                                        />
                                    </div>
                                    <span className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors leading-tight">
                                        {language === "id"
                                            ? cat.nameId
                                            : cat.nameEn}
                                    </span>
                                    <span className="text-[11px] text-outline mt-0.5">
                                        {language === "id"
                                            ? cat.subtitleId
                                            : cat.subtitleEn}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Standar Kurasi & Komoditas Unggulan (No Prices, Pure Quality Introduction) */}
                <section className="py-14 bg-background" id="standar-kurasi">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-outline-variant/30">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-secondary-container text-primary flex items-center justify-center shrink-0">
                                    <BadgeCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface">
                                            {t.highlightTitle}
                                        </h2>
                                        <span className="bg-primary text-on-primary text-[10px] px-2.5 py-0.5 rounded-md font-bold uppercase">
                                            {t.highlightBadge}
                                        </span>
                                    </div>
                                    <p className="text-xs text-outline mt-0.5">
                                        {t.highlightSubtitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => onNavigate("tentang-kami")}
                                className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2.5 rounded-2xl border border-outline-variant/40 shadow-sm text-xs font-bold text-primary hover:border-primary transition-colors self-start lg:self-auto cursor-pointer"
                            >
                                <Snowflake className="w-4.5 h-4.5" />
                                <span>Pelajari Proses Rantai Dingin Kami</span>
                            </button>
                        </div>

                        {/* 4 Featured Commodity Cards — Zero Prices */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
                            {FEATURED_HIGHLIGHT_PRODUCTS.map((product) => (
                                <div
                                    key={product.id}
                                    onClick={() => onSelectProduct(product)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === "Enter" ||
                                            e.key === " "
                                        ) {
                                            e.preventDefault();
                                            onSelectProduct(product);
                                        }
                                    }}
                                    className="group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-4 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden cursor-pointer"
                                >
                                    {product.badge && (
                                        <div
                                            className={`absolute top-3 left-3 text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md z-10 ${getBadgeClasses(
                                                product.badgeTone,
                                            )}`}
                                        >
                                            {product.badge}
                                        </div>
                                    )}

                                    <div>
                                        <div className="w-full h-44 rounded-xl overflow-hidden bg-surface-container-low mb-4 relative">
                                            <SafeImage
                                                src={product.imageUrl}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                fallbackIcon={
                                                    product.fallbackIcon
                                                }
                                                fallbackLabel={product.name}
                                            />
                                            <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[11px] px-2 py-0.5 rounded">
                                                {product.origin}
                                            </div>
                                        </div>

                                        <div className="text-[11px] font-semibold text-primary mb-1">
                                            {product.certifications.join(" · ")}
                                        </div>
                                        <h3 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                                            {language === "id"
                                                ? product.name
                                                : product.nameEn}
                                        </h3>
                                        <p className="text-xs text-on-surface-variant mt-1 line-clamp-2 leading-relaxed">
                                            {language === "id"
                                                ? product.description
                                                : product.descriptionEn}
                                        </p>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs">
                                        <span className="text-outline font-medium">
                                            {product.unitLabel}
                                        </span>
                                        <span className="font-bold text-primary inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                                            Detail Mutu
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Nilai Keunggulan FreshMart (4 Card Feature) */}
                <section className="py-14 bg-surface-container-low/70">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="text-center max-w-2xl mx-auto mb-10">
                            <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                {t.whyKicker}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                {t.whyTitle}
                            </h2>
                            <p className="text-sm text-outline mt-2">
                                {t.whySubtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    Icon: Snowflake,
                                    title: "Panen Subuh & Rantai Dingin",
                                    desc: "Komoditas dipetik pukul 04.00 subuh dan dikirim dengan armada berpendingin khusus agar vitamin dan tekstur tetap prima.",
                                },
                                {
                                    Icon: Handshake,
                                    title: "Kemitraan Adil Petani Lokal",
                                    desc: "Bermitra langsung dengan ratusan kelompok tani lokal tanpa perantara berlebih, menjaga kesejahteraan petani dan kualitas pasokan.",
                                },
                                {
                                    Icon: ShieldCheck,
                                    title: "Garansi 100% Segar Baru",
                                    desc: "Komitmen mutu tanpa kompromi: apabila ditemukan produk kurang segar di gerai kami, kami ganti baru dalam 24 jam.",
                                },
                                {
                                    Icon: Store,
                                    title: "Swalayan Nyaman & Higienis",
                                    desc: "Tata ruang gerai luas, bersih, ramah keluarga, dilengkapi In-Store Bakery hangat dan counter daging bersertifikat Halal MUI.",
                                },
                            ].map(({ Icon, title, desc }) => (
                                <div
                                    key={title}
                                    className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm hover:-translate-y-1 transition-transform"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center mb-4">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-on-surface mb-2">
                                        {title}
                                    </h3>
                                    <p className="text-xs text-on-surface-variant leading-relaxed">
                                        {desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Etalase Produk Pilihan Keluarga (No Prices) */}
                <section className="py-14 bg-surface-container-lowest">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                    {t.showcaseKicker}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                    {t.showcaseTitle}
                                </h2>
                            </div>

                            {/* Filter Tabs */}
                            <div className="inline-flex p-1 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs font-semibold overflow-x-auto no-scrollbar">
                                {(
                                    [
                                        "Semua",
                                        "Favorit Keluarga",
                                        "Organik Lokal",
                                        "Pilihan Ibu Bijak",
                                    ] as ShowcaseFilter[]
                                ).map((tab) => {
                                    const active = activeShowcaseFilter === tab;
                                    return (
                                        <button
                                            key={tab}
                                            type="button"
                                            onClick={() =>
                                                setActiveShowcaseFilter(tab)
                                            }
                                            className={`px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                                                active
                                                    ? "bg-primary text-on-primary shadow-sm"
                                                    : "text-on-surface-variant hover:text-primary"
                                            }`}
                                        >
                                            {tab}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Product Showcase Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredShowcaseProducts.map((product) => (
                                <div
                                    key={product.id}
                                    onClick={() => onSelectProduct(product)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === "Enter" ||
                                            e.key === " "
                                        ) {
                                            e.preventDefault();
                                            onSelectProduct(product);
                                        }
                                    }}
                                    className="group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-4 hover:border-primary/50 hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer"
                                >
                                    <div>
                                        <div className="w-full h-40 rounded-xl overflow-hidden bg-surface-container-low mb-3 relative">
                                            <SafeImage
                                                src={product.imageUrl}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                fallbackIcon={
                                                    product.fallbackIcon
                                                }
                                                fallbackLabel={product.name}
                                            />
                                            {product.badge && (
                                                <span
                                                    className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${getBadgeClasses(
                                                        product.badgeTone,
                                                    )}`}
                                                >
                                                    {product.badge}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[11px] text-outline">
                                            {product.origin}
                                        </p>
                                        <h4 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                                            {language === "id"
                                                ? product.name
                                                : product.nameEn}
                                        </h4>
                                        <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                                            {language === "id"
                                                ? product.description
                                                : product.descriptionEn}
                                        </p>
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-2 text-[11px]">
                                        <span className="text-outline font-medium truncate">
                                            {product.certifications.join(" · ")}
                                        </span>
                                        <span className="font-bold text-primary shrink-0 inline-flex items-center gap-0.5">
                                            Profil Produk
                                            <ChevronRight className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Dual Banner Kemitraan Petani & Kunjungi Gerai */}
                <section className="py-12 bg-background">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Banner 1: Kemitraan Petani Nusantara */}
                            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary p-8 md:p-10 flex flex-col justify-between shadow-xl">
                                <div className="relative z-10 max-w-md">
                                    <span className="inline-block bg-secondary-container text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                                        Gerakan Petani Berdaya
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-bold leading-snug mb-3">
                                        Tumbuh Bersama 500+ Petani &amp; UMKM
                                        Lokal
                                    </h3>
                                    <p className="text-white/90 text-sm leading-relaxed mb-6">
                                        Setiap langkah belanja Anda di gerai
                                        FreshMart turut mendukung kesejahteraan
                                        keluarga petani di lereng Merapi,
                                        Temanggung, dan Kopeng secara
                                        berkelanjutan.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onNavigate("tentang-kami")
                                        }
                                        className="inline-flex items-center gap-2 bg-surface-container-lowest text-primary hover:bg-surface-container text-sm font-bold px-5 py-2.5 rounded-full transition-transform active:scale-95 shadow-md cursor-pointer"
                                    >
                                        <span>Program Kemitraan</span>
                                        <ArrowRight className="w-4.5 h-4.5" />
                                    </button>
                                </div>
                                <div className="absolute -right-12 -bottom-10 opacity-15 pointer-events-none">
                                    <Sprout className="w-64 h-64 text-white" />
                                </div>
                            </div>

                            {/* Banner 2: Kunjungi Gerai & Layanan Pelanggan */}
                            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-inverse-surface via-inverse-surface/95 to-slate-900 text-surface-container-lowest p-8 md:p-10 flex flex-col justify-between shadow-xl border border-outline/20">
                                <div className="relative z-10 max-w-md">
                                    <span className="inline-block bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                                        Jaringan 15+ Gerai Swalayan
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-bold leading-snug mb-3">
                                        Temukan Gerai FreshMart Terdekat dari
                                        Rumah Anda
                                    </h3>
                                    <p className="text-surface-variant/80 text-sm leading-relaxed mb-6">
                                        Hadir di Yogyakarta, Solo, Magelang, dan
                                        Semarang dengan fasilitas lengkap,
                                        parkir luas, serta layanan informasi
                                        stok via Halo FreshMart.
                                    </p>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onNavigate("lokasi-toko")
                                            }
                                            className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-container text-sm font-bold px-5 py-2.5 rounded-full transition-transform active:scale-95 shadow-md cursor-pointer"
                                        >
                                            <MapPin className="w-5 h-5" />
                                            <span>Lihat Lokasi Cabang</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={onOpenInquiryModal}
                                            className="text-xs text-primary-fixed hover:underline flex items-center gap-1 cursor-pointer"
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            Tanya Stok Cabang
                                        </button>
                                    </div>
                                </div>
                                <div className="absolute -right-8 -bottom-10 opacity-10 pointer-events-none">
                                    <Store className="w-60 h-60 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimoni Pelanggan Setia & Google Review */}
                <section className="py-14 bg-surface-container-lowest border-t border-outline-variant/30">
                    <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-outline-variant/30">
                            <div>
                                <span className="text-xs text-primary font-bold uppercase tracking-wider">
                                    Kepercayaan Keluarga
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                    Dicintai Ribuan Keluarga Tiap Hari
                                </h2>
                            </div>

                            <div className="flex items-center gap-4 bg-surface-container-low px-5 py-3 rounded-2xl border border-outline-variant/40">
                                <div className="flex items-center gap-1 text-tertiary-container">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-6 h-6 fill-current"
                                        />
                                    ))}
                                </div>
                                <div>
                                    <div className="text-base font-extrabold text-on-surface tabular-nums">
                                        4.9 / 5.0
                                    </div>
                                    <div className="text-[12px] text-outline">
                                        Berdasarkan 12.000+ Ulasan Google Maps
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial Marquee */}
                        <div className="relative overflow-hidden py-4">
                            <div className="absolute inset-y-0 left-0 z-10 w-16 md:w-28 bg-linear-to-r from-surface to-transparent pointer-events-none" />
                            <div className="absolute inset-y-0 right-0 z-10 w-16 md:w-28 bg-linear-to-l from-surface to-transparent pointer-events-none" />

                            <div className="flex w-max animate-marquee motion-reduce:[animation-duration:120s] hover:[animation-play-state:paused]">
                                {[...testimonials, ...testimonials].map(
                                    (item, index) => (
                                        <div
                                            key={`${item.name}-${index}`}
                                            className="w-80 md:w-95 min-h-57.5 shrink-0 mr-6 p-6 rounded-2xl bg-surface border border-outline-variant/30 shadow-sm flex flex-col justify-between"
                                        >
                                            <div>
                                                <div className="flex gap-0.5 text-tertiary-container mb-3">
                                                    {Array.from({
                                                        length: 5,
                                                    }).map((_, idx) => (
                                                        <Star
                                                            key={idx}
                                                            className="w-4.5 h-4.5 fill-current"
                                                        />
                                                    ))}
                                                </div>

                                                <p className="text-sm text-on-surface-variant leading-relaxed italic mb-4">
                                                    {item.quote}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-3 pt-3 border-t border-outline-variant/20">
                                                <div className="w-10 h-10 rounded-full bg-secondary-container text-primary font-bold flex items-center justify-center text-sm shrink-0">
                                                    {item.initials}
                                                </div>

                                                <div>
                                                    <h5 className="text-xs font-bold text-on-surface">
                                                        {item.name}
                                                    </h5>
                                                    <p className="text-[11px] text-outline">
                                                        {item.role}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
