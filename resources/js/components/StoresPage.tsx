import { Head, usePage } from "@inertiajs/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Apple,
    Check,
    Clock,
    Leaf,
    Map as MapIcon,
    MapPin,
    MessageCircle,
    Navigation,
    Phone,
    ShoppingBasket,
    Star,
    Store,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Branch, Language } from "../types";

interface StoresPageProps {
    language: Language;
    activeBranch: Branch;
    onSelectBranch: (branch: Branch) => void;
    onOpenInquiryModal: () => void;
}

// Props yang dikirim HomeController lewat Inertia
type StoresProps = {
    branches: Branch[];
};

// Daftarkan plugin hanya di browser (aman untuk Inertia SSR)
if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const copy = {
    id: {
        all: "Semua",
        badge: "Jaringan Gerai Swalayan",
        title: "Lokasi Gerai FreshMart",
        subtitle:
            "Kunjungi gerai FreshMart terdekat untuk merasakan pengalaman belanja keluarga yang bersih, nyaman, dan penuh pilihan bahan pangan segar setiap hari.",
        statBranches: "Gerai",
        statCities: "Kota",
        selected: "Gerai Pilihan Anda",
        listTitle: "Temukan Gerai Terdekat",
        filterLabel: "Filter kota",
        showing: (n: number) => `Menampilkan ${n} gerai`,
        empty: "Belum ada gerai yang terdaftar.",
        openDaily: "Buka setiap hari",
        serviceArea: "Area layanan",
        facilities: "Fasilitas gerai",
        whatsapp: "Hubungi via WhatsApp",
        call: "Telepon",
        directions: "Petunjuk Arah",
        choose: "Jadikan gerai pilihan",
        chosen: "Gerai pilihan",
        contactLabel: (name: string) => `Hubungi ${name} lewat WhatsApp`,
        callLabel: (name: string) => `Telepon ${name}`,
        dirLabel: (name: string) => `Petunjuk arah ke ${name} (tab baru)`,
        chooseLabel: (name: string) => `Jadikan ${name} gerai pilihan`,
    },
    en: {
        all: "All",
        badge: "Store Network",
        title: "FreshMart Store Locations",
        subtitle:
            "Visit your nearest FreshMart store for a clean, comfortable family shopping experience with fresh groceries every day.",
        statBranches: "Stores",
        statCities: "Cities",
        selected: "Your Selected Store",
        listTitle: "Find Your Nearest Store",
        filterLabel: "Filter by city",
        showing: (n: number) => `Showing ${n} store${n === 1 ? "" : "s"}`,
        empty: "No stores are listed yet.",
        openDaily: "Open daily",
        serviceArea: "Service area",
        facilities: "Store facilities",
        whatsapp: "Contact via WhatsApp",
        call: "Call",
        directions: "Directions",
        choose: "Set as my store",
        chosen: "Selected store",
        contactLabel: (name: string) => `Contact ${name} on WhatsApp`,
        callLabel: (name: string) => `Call ${name}`,
        dirLabel: (name: string) => `Directions to ${name} (opens in new tab)`,
        chooseLabel: (name: string) => `Set ${name} as my store`,
    },
} as const;

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function StoresPage({
    language,
    activeBranch,
    onSelectBranch,
    onOpenInquiryModal,
}: StoresPageProps) {
    const { branches } = usePage<StoresProps>().props;
    const t = copy[language === "id" ? "id" : "en"];

    const [selectedCity, setSelectedCity] = useState<string>("all");
    const rootRef = useRef<HTMLDivElement>(null);

    const cities = useMemo(
        () => Array.from(new Set(branches.map((b) => b.city))),
        [branches],
    );

    const countByCity = useMemo(() => {
        const map: Record<string, number> = { all: branches.length };
        branches.forEach((b) => {
            map[b.city] = (map[b.city] ?? 0) + 1;
        });
        return map;
    }, [branches]);

    const filteredBranches = useMemo(() => {
        if (selectedCity === "all") return branches;
        return branches.filter((b) => b.city === selectedCity);
    }, [branches, selectedCity]);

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
                        ".hero-stat",
                        {
                            y: 28,
                            opacity: 0,
                            scale: 0.94,
                            duration: 0.7,
                            stagger: 0.12,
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
                                duration: 1.2,
                                ease: "power2.out",
                                onUpdate: () => {
                                    node.nodeValue = String(
                                        Math.round(state.value),
                                    );
                                },
                            },
                            0.5,
                        );
                    });

                // 3) Parallax hero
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
                gsap.to(".hero-content", {
                    yPercent: -8,
                    ease: "none",
                    scrollTrigger: { ...heroScroll, scrub: 0.6 },
                });
                gsap.to(".hero-stats", {
                    yPercent: -14,
                    ease: "none",
                    scrollTrigger: { ...heroScroll, scrub: 0.6 },
                });

                // 4) Parallax ikon dekoratif di latar
                gsap.utils.toArray<HTMLElement>(".bg-float").forEach((el) => {
                    const speed = Number(el.dataset.speed ?? 0.5);
                    gsap.to(el, {
                        y: -speed * 500,
                        rotation: speed * 40,
                        ease: "none",
                        scrollTrigger: {
                            trigger: rootRef.current,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1,
                        },
                    });
                });

                // 5) Reveal judul section
                const reveals = gsap.utils.toArray<HTMLElement>(".reveal");
                gsap.set(reveals, { opacity: 0, y: 36 });
                ScrollTrigger.batch(reveals, {
                    start: "top 88%",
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

    // Kartu gerai: reveal bertahap, diulang setiap filter kota berubah
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const cards = gsap.utils.toArray<HTMLElement>(".branch-card");
                if (cards.length === 0) return;
                gsap.set(cards, { opacity: 0, y: 48 });
                ScrollTrigger.batch(cards, {
                    start: "top 92%",
                    once: true,
                    onEnter: (batch) =>
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.7,
                            stagger: 0.1,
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
            dependencies: [selectedCity, branches],
            revertOnUpdate: true,
        },
    );

    return (
        <>
            <Head title="Locations" />

            <div
                ref={rootRef}
                className="relative w-full py-8 md:py-12 bg-background overflow-x-clip"
            >
                {/* Ikon dekoratif berparalaks di latar */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden md:block"
                >
                    <div
                        data-speed="0.5"
                        className="bg-float absolute top-[20%] right-2 text-primary/10"
                    >
                        <Leaf className="w-28 h-28" />
                    </div>
                    <div
                        data-speed="0.8"
                        className="bg-float absolute top-[50%] left-2 text-secondary/15"
                    >
                        <ShoppingBasket className="w-32 h-32" />
                    </div>
                    <div
                        data-speed="0.35"
                        className="bg-float absolute top-[78%] right-6 text-primary/10"
                    >
                        <Apple className="w-24 h-24" />
                    </div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-12">
                    {/* Hero */}
                    <section className="hero-section relative overflow-hidden bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary rounded-3xl p-8 md:p-12 shadow-xl">
                        <div
                            aria-hidden="true"
                            className="hero-blob-a pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-2xl"
                        />
                        <div
                            aria-hidden="true"
                            className="hero-blob-b pointer-events-none absolute -bottom-32 -left-16 w-72 h-72 rounded-full bg-secondary-container/20 blur-3xl"
                        />

                        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                            <div className="hero-content max-w-2xl space-y-5">
                                <span className="hero-item inline-flex items-center gap-2 bg-secondary-container text-on-secondary-fixed-variant px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                    <Store
                                        className="w-3.5 h-3.5"
                                        aria-hidden="true"
                                    />
                                    {t.badge}
                                </span>
                                <h1 className="hero-item text-3xl md:text-5xl font-extrabold leading-tight text-balance">
                                    {t.title}
                                </h1>
                                <p className="hero-item text-base text-on-primary/90 leading-relaxed max-w-xl">
                                    {t.subtitle}
                                </p>
                            </div>

                            <div className="hero-stats space-y-3 sm:space-y-4 lg:min-w-80">
                                <dl className="grid grid-cols-2 gap-3 sm:gap-4">
                                    <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                        <dd
                                            className="text-3xl font-extrabold"
                                            data-count={branches.length}
                                        >
                                            {branches.length}
                                        </dd>
                                        <dt className="text-xs text-on-primary/85 mt-1">
                                            {t.statBranches}
                                        </dt>
                                    </div>
                                    <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                        <dd
                                            className="text-3xl font-extrabold"
                                            data-count={cities.length}
                                        >
                                            {cities.length}
                                        </dd>
                                        <dt className="text-xs text-on-primary/85 mt-1">
                                            {t.statCities}
                                        </dt>
                                    </div>
                                </dl>

                                {/* Gerai pilihan */}
                                <div
                                    className="hero-stat rounded-2xl bg-white text-on-surface p-4 shadow-md"
                                    aria-live="polite"
                                >
                                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                                        <MapPin
                                            className="w-3.5 h-3.5"
                                            aria-hidden="true"
                                        />
                                        {t.selected}
                                    </div>
                                    <div className="text-base font-extrabold mt-1">
                                        {activeBranch.name}
                                    </div>
                                    <div className="text-sm text-on-surface-variant mt-0.5">
                                        {activeBranch.hours}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Daftar gerai */}
                    <section
                        aria-labelledby="stores-heading"
                        className="space-y-6"
                    >
                        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <h2
                                    id="stores-heading"
                                    className="text-2xl md:text-3xl font-extrabold text-on-surface"
                                >
                                    {t.listTitle}
                                </h2>
                                <p
                                    className="text-sm text-on-surface-variant mt-1"
                                    aria-live="polite"
                                >
                                    {t.showing(filteredBranches.length)}
                                </p>
                            </div>

                            {/* Filter kota */}
                            <div
                                role="group"
                                aria-label={t.filterLabel}
                                className="flex flex-wrap items-center gap-2"
                            >
                                {["all", ...cities].map((city) => {
                                    const active = selectedCity === city;
                                    return (
                                        <button
                                            key={city}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() =>
                                                setSelectedCity(city)
                                            }
                                            className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${focusRing} ${
                                                active
                                                    ? "bg-primary text-on-primary shadow-sm"
                                                    : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary hover:border-primary/40"
                                            }`}
                                        >
                                            {city === "all" ? t.all : city}
                                            <span
                                                className={`min-w-5 px-1.5 rounded-full text-xs font-bold text-center ${
                                                    active
                                                        ? "bg-white/20"
                                                        : "bg-surface-container text-on-surface-variant"
                                                }`}
                                            >
                                                {countByCity[city]}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {filteredBranches.length === 0 ? (
                            <div className="bg-surface-container-lowest rounded-2xl border border-dashed border-outline-variant/60 p-12 text-center">
                                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                                    <Store
                                        className="w-6 h-6"
                                        aria-hidden="true"
                                    />
                                </div>
                                <p className="text-base font-semibold text-on-surface">
                                    {t.empty}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredBranches.map((branch) => {
                                    const isSelected =
                                        branch.id === activeBranch.id;
                                    const phoneHref = `tel:${branch.phone.replace(/[^\d+]/g, "")}`;
                                    const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                        `${branch.name} ${branch.address}`,
                                    )}`;

                                    return (
                                        <article
                                            key={branch.id}
                                            className={`branch-card relative rounded-2xl p-6 border flex flex-col justify-between gap-6 bg-surface-container-lowest motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 ${
                                                isSelected
                                                    ? "border-primary ring-2 ring-primary/15 shadow-lg"
                                                    : "border-outline-variant/30 shadow-sm hover:shadow-lg hover:border-primary/30"
                                            }`}
                                        >
                                            <div>
                                                <div className="flex items-start justify-between gap-3 mb-4">
                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                                                                {branch.city}
                                                            </span>
                                                            {isSelected && (
                                                                <span className="inline-flex items-center gap-1 bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold">
                                                                    <Check
                                                                        className="w-3.5 h-3.5"
                                                                        aria-hidden="true"
                                                                    />
                                                                    {t.chosen}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <h3 className="text-xl font-extrabold text-on-surface mt-2">
                                                            {branch.name}
                                                        </h3>
                                                    </div>
                                                    <div
                                                        className="flex items-center gap-1 text-sm font-bold text-on-surface bg-surface-container-low px-2.5 py-1 rounded-lg shrink-0 tabular-nums"
                                                        aria-label={`Rating ${branch.rating}`}
                                                    >
                                                        <Star
                                                            className="w-4 h-4 text-tertiary-container fill-current"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {branch.rating}
                                                        </span>
                                                    </div>
                                                </div>

                                                <ul className="space-y-2.5 text-sm text-on-surface-variant">
                                                    <li className="flex items-start gap-2.5">
                                                        <MapPin
                                                            className="w-4 h-4 text-primary shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {branch.address}
                                                        </span>
                                                    </li>
                                                    <li className="flex items-start gap-2.5">
                                                        <Clock
                                                            className="w-4 h-4 text-primary shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {t.openDaily}:{" "}
                                                            {branch.hours}
                                                        </span>
                                                    </li>
                                                    <li className="flex items-start gap-2.5">
                                                        <Phone
                                                            className="w-4 h-4 text-primary shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {branch.phone} · WA{" "}
                                                            {branch.whatsapp}
                                                        </span>
                                                    </li>
                                                    <li className="flex items-start gap-2.5">
                                                        <MapIcon
                                                            className="w-4 h-4 text-primary shrink-0 mt-0.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {t.serviceArea}:{" "}
                                                            {branch.serviceArea}
                                                        </span>
                                                    </li>
                                                </ul>

                                                <div className="border-t border-outline-variant/20 mt-5 pt-4">
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface mb-2.5">
                                                        {t.facilities}
                                                    </h4>
                                                    <ul className="flex flex-wrap gap-1.5">
                                                        {branch.facilities.map(
                                                            (f) => (
                                                                <li
                                                                    key={f}
                                                                    className="bg-surface-container text-on-surface-variant px-2.5 py-1 rounded-full text-xs font-medium"
                                                                >
                                                                    {f}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onSelectBranch(branch);
                                                        onOpenInquiryModal();
                                                    }}
                                                    aria-label={t.contactLabel(
                                                        branch.name,
                                                    )}
                                                    className={`w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-[#0f766e] text-white text-sm font-bold hover:bg-[#115e59] transition-colors cursor-pointer ${focusRing}`}
                                                >
                                                    <MessageCircle
                                                        className="w-4.5 h-4.5"
                                                        aria-hidden="true"
                                                    />
                                                    {t.whatsapp}
                                                </button>

                                                <div className="grid grid-cols-2 gap-2">
                                                    <a
                                                        href={phoneHref}
                                                        aria-label={t.callLabel(
                                                            branch.name,
                                                        )}
                                                        className={`min-h-11 inline-flex items-center justify-center gap-2 px-3 rounded-xl border border-outline-variant text-sm font-bold text-on-surface hover:bg-surface-container-low transition-colors ${focusRing}`}
                                                    >
                                                        <Phone
                                                            className="w-4 h-4"
                                                            aria-hidden="true"
                                                        />
                                                        {t.call}
                                                    </a>
                                                    <a
                                                        href={mapsHref}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={t.dirLabel(
                                                            branch.name,
                                                        )}
                                                        className={`min-h-11 inline-flex items-center justify-center gap-2 px-3 rounded-xl border border-outline-variant text-sm font-bold text-on-surface hover:bg-surface-container-low transition-colors ${focusRing}`}
                                                    >
                                                        <Navigation
                                                            className="w-4 h-4"
                                                            aria-hidden="true"
                                                        />
                                                        {t.directions}
                                                    </a>
                                                </div>

                                                {!isSelected && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            onSelectBranch(
                                                                branch,
                                                            )
                                                        }
                                                        aria-label={t.chooseLabel(
                                                            branch.name,
                                                        )}
                                                        className={`w-full min-h-11 rounded-xl text-sm font-semibold text-primary hover:bg-primary/10 transition-colors cursor-pointer ${focusRing}`}
                                                    >
                                                        {t.choose}
                                                    </button>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </>
    );
}
