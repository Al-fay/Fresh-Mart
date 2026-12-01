import { useGSAP } from "@gsap/react";
import { Head, usePage } from "@inertiajs/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Apple,
    ArrowRight,
    Carrot,
    Check,
    ChevronDown,
    Search,
    SearchX,
    ShieldCheck,
    SlidersHorizontal,
    Wheat,
    X,
} from "lucide-react";
import {
    KeyboardEvent as ReactKeyboardEvent,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import {
    CategoryId,
    CategoryItem,
    CertificationItem,
    Language,
    Product,
} from "../types";
import { AppIcon } from "./AppIcon";
import { SafeImage } from "./SafeImage";

interface CatalogPageProps {
    language: Language;
    selectedCategory: CategoryId;
    onCategoryChange: (cat: CategoryId) => void;
    onSelectProduct: (product: Product) => void;
}

// Props yang dikirim HomeController lewat Inertia
type CatalogProps = {
    categories: CategoryItem[];
    certifications: CertificationItem[];
    products: Product[];
};

// Daftarkan plugin hanya di browser (aman untuk Inertia SSR)
if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const reduceMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const copy = {
    id: {
        badge: "Etalase Departemen Swalayan",
        title: "Ragam Produk & Standar Mutu",
        subtitle:
            "Kenali sumber asal petani, peternak, dan standar higienitas komoditas yang tersedia di gerai FreshMart Swalayan.",
        statProducts: "Komoditas",
        statCategories: "Kategori",
        statStandards: "Standar Mutu",
        searchLabel: "Cari komoditas",
        searchPh: "Cari komoditas atau asal daerah...",
        clearSearch: "Hapus pencarian",
        qualityLabel: "Standar Mutu",
        allQuality: "Semua Standar Mutu",
        allQualityDesc: "Tampilkan semua produk",
        productsUnit: "produk",
        categoryGroup: "Filter kategori",
        allCategories: "Semua Kategori",
        showing: (n: number) => `Menampilkan ${n} komoditas pilihan`,
        reset: "Reset filter",
        emptyTitle: "Komoditas tidak ditemukan",
        emptyDesc:
            "Coba ubah kata kunci pencarian atau pilih departemen swalayan lainnya.",
        detail: "Detail Mutu",
    },
    en: {
        badge: "Store Departments Showcase",
        title: "Product Range & Quality Standards",
        subtitle:
            "Explore the farm origins, local cooperatives, and hygiene certifications behind every department at FreshMart.",
        statProducts: "Products",
        statCategories: "Categories",
        statStandards: "Quality Standards",
        searchLabel: "Search products",
        searchPh: "Search item or local origin...",
        clearSearch: "Clear search",
        qualityLabel: "Quality Standard",
        allQuality: "All Quality Standards",
        allQualityDesc: "Show all products",
        productsUnit: "products",
        categoryGroup: "Filter by category",
        allCategories: "All Categories",
        showing: (n: number) =>
            `Showing ${n} selected product${n === 1 ? "" : "s"}`,
        reset: "Reset filters",
        emptyTitle: "No products found",
        emptyDesc:
            "Try changing your search keywords or choose another store department.",
        detail: "Quality Details",
    },
} as const;

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function CatalogPage({
    language,
    selectedCategory,
    onCategoryChange,
    onSelectProduct,
}: CatalogPageProps) {
    const { categories, certifications, products } =
        usePage<CatalogProps>().props;
    const t = copy[language === "id" ? "id" : "en"];

    const [searchQuery, setSearchQuery] = useState("");
    // "all" atau slug sertifikasi dari model Certification
    const [certFilter, setCertFilter] = useState<string>("all");
    const [certDropdownOpen, setCertDropdownOpen] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const certDropdownRef = useRef<HTMLDivElement>(null);
    const certTriggerRef = useRef<HTMLButtonElement>(null);
    const certListRef = useRef<HTMLDivElement>(null);

    // Tutup dropdown: klik di luar atau tombol Esc
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                certDropdownRef.current &&
                !certDropdownRef.current.contains(event.target as Node)
            ) {
                setCertDropdownOpen(false);
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setCertDropdownOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Saat dropdown terbuka, fokus ke opsi yang sedang terpilih
    useEffect(() => {
        if (!certDropdownOpen) return;
        const selected =
            certListRef.current?.querySelector<HTMLButtonElement>(
                '[aria-selected="true"]',
            ) ??
            certListRef.current?.querySelector<HTMLButtonElement>("button");
        selected?.focus();
    }, [certDropdownOpen]);

    const handleListKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
        const items = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>(
                '[role="option"]',
            ),
        );
        if (items.length === 0) return;
        const idx = items.indexOf(document.activeElement as HTMLButtonElement);

        if (e.key === "ArrowDown") {
            e.preventDefault();
            items[(idx + 1) % items.length].focus();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            items[(idx - 1 + items.length) % items.length].focus();
        } else if (e.key === "Home") {
            e.preventDefault();
            items[0].focus();
        } else if (e.key === "End") {
            e.preventDefault();
            items[items.length - 1].focus();
        } else if (e.key === "Escape") {
            certTriggerRef.current?.focus();
        }
    };

    const selectCert = (slug: string) => {
        setCertFilter(slug);
        setCertDropdownOpen(false);
        certTriggerRef.current?.focus();
    };

    const selectedCert = certifications.find((c) => c.slug === certFilter);

    const countByCategory = useMemo(() => {
        const map: Record<string, number> = { all: products.length };
        products.forEach((p) => {
            map[p.category] = (map[p.category] ?? 0) + 1;
        });
        return map;
    }, [products]);

    const filteredProducts = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return products.filter((p) => {
            if (selectedCategory !== "all" && p.category !== selectedCategory)
                return false;
            if (selectedCert && !p.certifications.includes(selectedCert.nameId))
                return false;
            if (query) {
                const haystack =
                    `${p.name} ${p.nameEn} ${p.origin} ${p.description}`.toLowerCase();
                if (!haystack.includes(query)) return false;
            }
            return true;
        });
    }, [products, selectedCategory, selectedCert, searchQuery]);

    const hasFilters =
        searchQuery.trim() !== "" ||
        !!selectedCert ||
        selectedCategory !== "all";

    const resetFilters = () => {
        setSearchQuery("");
        setCertFilter("all");
        onCategoryChange("all");
    };

    const certLabel = (c: CertificationItem) =>
        language === "id" ? c.nameId : c.nameEn;

    // Tinggi halaman berubah saat hasil filter berubah: hitung ulang posisi trigger
    useEffect(() => {
        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(id);
    }, [filteredProducts.length]);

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

                // 3) Parallax blob hero (konten interaktif sengaja tidak digeser)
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

                // 5) Reveal bar filter kategori
                const reveals = gsap.utils.toArray<HTMLElement>(".reveal");
                gsap.set(reveals, { opacity: 0, y: 28 });
                ScrollTrigger.batch(reveals, {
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

    // Kartu produk: reveal bertahap saat kategori/standar mutu berganti.
    // Sengaja tidak ikut pencarian agar tidak berkedip setiap ketikan.
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const cards = gsap.utils.toArray<HTMLElement>(".product-card");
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
                            stagger: 0.06,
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
            dependencies: [selectedCategory, certFilter, products],
            revertOnUpdate: true,
        },
    );

    // Dropdown standar mutu: animasi buka
    useGSAP(
        () => {
            if (!certDropdownOpen || reduceMotion() || !certListRef.current)
                return;
            gsap.from(certListRef.current, {
                y: -8,
                opacity: 0,
                duration: 0.2,
                ease: "power2.out",
                clearProps: "all",
            });
            gsap.from(certListRef.current.querySelectorAll('[role="option"]'), {
                y: -6,
                opacity: 0,
                duration: 0.2,
                stagger: 0.03,
                delay: 0.04,
                ease: "power2.out",
                clearProps: "all",
            });
        },
        {
            scope: rootRef,
            dependencies: [certDropdownOpen],
            revertOnUpdate: true,
        },
    );

    return (
        <>
            <Head title="Product Catalog" />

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
                        className="bg-float absolute top-[30%] right-2 text-primary/10"
                    >
                        <Carrot className="w-28 h-28" />
                    </div>
                    <div
                        data-speed="0.8"
                        className="bg-float absolute top-[55%] left-2 text-secondary/15"
                    >
                        <Wheat className="w-32 h-32" />
                    </div>
                    <div
                        data-speed="0.35"
                        className="bg-float absolute top-[80%] right-6 text-primary/10"
                    >
                        <Apple className="w-24 h-24" />
                    </div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-8">
                    {/* Hero + pencarian & filter */}
                    {/* z-20 agar dropdown selalu berada di atas kartu produk di bawahnya */}
                    <section className="hero-section relative z-20 bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary rounded-3xl p-6 md:p-10 shadow-xl">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none"
                        >
                            <div className="hero-blob-a absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
                            <div className="hero-blob-b absolute -bottom-32 -left-16 w-72 h-72 rounded-full bg-secondary-container/20 blur-3xl" />
                        </div>

                        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                            <div className="lg:col-span-7 space-y-5">
                                <span className="hero-item inline-flex items-center gap-2 bg-secondary-container text-on-secondary-fixed-variant px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                    <ShieldCheck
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

                                <dl className="grid grid-cols-3 gap-3 max-w-md pt-1">
                                    {[
                                        {
                                            n: products.length,
                                            label: t.statProducts,
                                        },
                                        {
                                            n: categories.length,
                                            label: t.statCategories,
                                        },
                                        {
                                            n: certifications.length,
                                            label: t.statStandards,
                                        },
                                    ].map((s) => (
                                        <div
                                            key={s.label}
                                            className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-3.5"
                                        >
                                            <dd
                                                className="text-2xl font-extrabold tabular-nums"
                                                data-count={s.n}
                                            >
                                                {s.n}
                                            </dd>
                                            <dt className="text-xs text-on-primary/85 mt-0.5">
                                                {s.label}
                                            </dt>
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            {/* Panel kontrol */}
                            <div className="hero-stat lg:col-span-5 rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4 space-y-3">
                                {/* Search */}
                                <div className="relative" role="search">
                                    <label
                                        htmlFor="catalog-search"
                                        className="sr-only"
                                    >
                                        {t.searchLabel}
                                    </label>
                                    <Search
                                        className="w-4.5 h-4.5 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="catalog-search"
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                        placeholder={t.searchPh}
                                        autoComplete="off"
                                        className="w-full h-12 pl-11 pr-12 rounded-xl bg-white text-sm text-on-surface placeholder:text-on-surface-variant/70 shadow-sm transition-shadow focus:outline-none focus:ring-4 focus:ring-white/40"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchQuery("")}
                                            aria-label={t.clearSearch}
                                            className={`absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer ${focusRing}`}
                                        >
                                            <X size={16} aria-hidden="true" />
                                        </button>
                                    )}
                                </div>

                                {/* Filter standar mutu (data dari model Certification) */}
                                <div className="relative" ref={certDropdownRef}>
                                    <button
                                        ref={certTriggerRef}
                                        type="button"
                                        onClick={() =>
                                            setCertDropdownOpen((p) => !p)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "ArrowDown") {
                                                e.preventDefault();
                                                setCertDropdownOpen(true);
                                            }
                                        }}
                                        aria-haspopup="listbox"
                                        aria-expanded={certDropdownOpen}
                                        className={`flex items-center justify-between gap-3 w-full min-h-12 px-4 rounded-xl bg-white text-on-surface shadow-sm transition-shadow cursor-pointer ${focusRing} ${
                                            certDropdownOpen
                                                ? "ring-4 ring-white/40"
                                                : ""
                                        }`}
                                    >
                                        <span className="flex items-center gap-3 min-w-0">
                                            <span className="w-8 h-8 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                                {selectedCert ? (
                                                    <ShieldCheck
                                                        size={17}
                                                        aria-hidden="true"
                                                    />
                                                ) : (
                                                    <SlidersHorizontal
                                                        size={17}
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </span>
                                            <span className="flex flex-col items-start min-w-0 text-left">
                                                <span className="text-xs leading-none text-on-surface-variant font-medium">
                                                    {t.qualityLabel}
                                                </span>
                                                <span className="text-sm font-semibold truncate mt-1 max-w-full">
                                                    {selectedCert
                                                        ? certLabel(
                                                              selectedCert,
                                                          )
                                                        : t.allQuality}
                                                </span>
                                            </span>
                                        </span>
                                        <ChevronDown
                                            size={18}
                                            aria-hidden="true"
                                            className={`shrink-0 text-on-surface-variant transition-transform duration-200 ${
                                                certDropdownOpen
                                                    ? "rotate-180 text-primary"
                                                    : ""
                                            }`}
                                        />
                                    </button>

                                    {certDropdownOpen && (
                                        <div
                                            ref={certListRef}
                                            role="listbox"
                                            aria-label={t.qualityLabel}
                                            onKeyDown={handleListKeyDown}
                                            className="absolute z-50 top-full left-0 right-0 mt-2 p-1.5 max-h-80 overflow-y-auto rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant/50 shadow-2xl"
                                        >
                                            <button
                                                type="button"
                                                role="option"
                                                aria-selected={
                                                    certFilter === "all"
                                                }
                                                onClick={() =>
                                                    selectCert("all")
                                                }
                                                className={`flex items-center gap-3 w-full min-h-11 p-2.5 rounded-lg text-left transition-colors cursor-pointer ${focusRing} ${
                                                    certFilter === "all"
                                                        ? "bg-primary/10"
                                                        : "hover:bg-surface-container-low"
                                                }`}
                                            >
                                                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0">
                                                    <SlidersHorizontal
                                                        size={17}
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                                <span className="flex-1 min-w-0">
                                                    <span className="block text-sm font-semibold">
                                                        {t.allQuality}
                                                    </span>
                                                    <span className="block text-xs text-on-surface-variant mt-0.5">
                                                        {t.allQualityDesc}
                                                    </span>
                                                </span>
                                                {certFilter === "all" && (
                                                    <Check
                                                        size={16}
                                                        className="text-primary shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </button>

                                            {/* Opsi dari database */}
                                            {certifications.map((cert) => {
                                                const active =
                                                    certFilter === cert.slug;
                                                return (
                                                    <button
                                                        key={cert.id}
                                                        type="button"
                                                        role="option"
                                                        aria-selected={active}
                                                        onClick={() =>
                                                            selectCert(
                                                                cert.slug,
                                                            )
                                                        }
                                                        className={`flex items-center gap-3 w-full min-h-11 p-2.5 rounded-lg text-left transition-colors cursor-pointer ${focusRing} ${
                                                            active
                                                                ? "bg-primary/10"
                                                                : "hover:bg-surface-container-low"
                                                        }`}
                                                    >
                                                        <span className="flex-1 min-w-0">
                                                            <span className="block text-sm font-semibold truncate">
                                                                {certLabel(
                                                                    cert,
                                                                )}
                                                            </span>
                                                            <span className="block text-xs text-on-surface-variant mt-0.5">
                                                                {
                                                                    cert.productsCount
                                                                }{" "}
                                                                {t.productsUnit}
                                                            </span>
                                                        </span>
                                                        {active && (
                                                            <Check
                                                                size={16}
                                                                className="text-primary shrink-0"
                                                                aria-hidden="true"
                                                            />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Kategori */}
                    <div className="reveal flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div
                            role="group"
                            aria-label={t.categoryGroup}
                            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
                        >
                            <button
                                type="button"
                                aria-pressed={selectedCategory === "all"}
                                onClick={() => onCategoryChange("all")}
                                className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${focusRing} ${
                                    selectedCategory === "all"
                                        ? "bg-primary text-on-primary shadow-sm"
                                        : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary hover:border-primary/40"
                                }`}
                            >
                                {t.allCategories}
                                <span
                                    className={`min-w-5 px-1.5 rounded-full text-xs font-bold text-center ${
                                        selectedCategory === "all"
                                            ? "bg-white/20"
                                            : "bg-surface-container text-on-surface-variant"
                                    }`}
                                >
                                    {countByCategory.all}
                                </span>
                            </button>
                            {categories.map((cat) => {
                                const active = selectedCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => onCategoryChange(cat.id)}
                                        className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${focusRing} ${
                                            active
                                                ? "bg-primary text-on-primary shadow-sm"
                                                : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary hover:border-primary/40"
                                        }`}
                                    >
                                        <AppIcon
                                            name={cat.icon}
                                            className="w-4 h-4"
                                        />
                                        <span>
                                            {language === "id"
                                                ? cat.nameId
                                                : cat.nameEn}
                                        </span>
                                        <span
                                            className={`min-w-5 px-1.5 rounded-full text-xs font-bold text-center ${
                                                active
                                                    ? "bg-white/20"
                                                    : "bg-surface-container text-on-surface-variant"
                                            }`}
                                        >
                                            {countByCategory[cat.id] ?? 0}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                            <span
                                className="text-sm text-on-surface-variant font-medium"
                                aria-live="polite"
                            >
                                {t.showing(filteredProducts.length)}
                            </span>
                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className={`min-h-11 px-3 rounded-lg text-sm font-bold text-primary hover:bg-primary/10 transition-colors cursor-pointer ${focusRing}`}
                                >
                                    {t.reset}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Product Showcase Grid (Zero Prices) */}
                    {filteredProducts.length === 0 ? (
                        <div className="bg-surface-container-lowest rounded-3xl border border-dashed border-outline-variant/60 p-12 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-secondary-container/50 text-primary flex items-center justify-center mx-auto mb-4">
                                <SearchX
                                    className="w-8 h-8"
                                    aria-hidden="true"
                                />
                            </div>
                            <h2 className="text-lg font-bold text-on-surface mb-1">
                                {t.emptyTitle}
                            </h2>
                            <p className="text-sm text-on-surface-variant mb-5">
                                {t.emptyDesc}
                            </p>
                            <button
                                type="button"
                                onClick={resetFilters}
                                className={`min-h-11 px-6 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer ${focusRing}`}
                            >
                                {t.reset}
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <article
                                    key={product.id}
                                    className="product-card group relative bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-4 shadow-sm flex flex-col justify-between motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-200 hover:shadow-xl hover:border-primary/40 motion-safe:hover:-translate-y-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary"
                                >
                                    <div>
                                        <div className="w-full h-44 rounded-xl overflow-hidden bg-surface-container-low mb-3 relative">
                                            <SafeImage
                                                src={product.imageUrl}
                                                alt={product.name}
                                                className="w-full h-full object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
                                                fallbackIcon={
                                                    product.fallbackIcon
                                                }
                                                fallbackLabel={product.name}
                                            />
                                            {product.badge && (
                                                <span
                                                    className={`absolute top-2.5 left-2.5 text-xs font-extrabold px-2.5 py-1 rounded-full shadow-sm ${
                                                        product.badgeTone ===
                                                        "tertiary"
                                                            ? "bg-tertiary-container text-on-tertiary-container"
                                                            : product.badgeTone ===
                                                                "secondary"
                                                              ? "bg-secondary text-on-secondary"
                                                              : "bg-primary text-on-primary"
                                                    }`}
                                                >
                                                    {product.badge}
                                                </span>
                                            )}
                                            <div className="absolute bottom-2 left-2 bg-black/65 text-white text-xs px-2 py-0.5 rounded">
                                                {product.origin}
                                            </div>
                                        </div>

                                        <div className="text-xs font-semibold text-primary mb-1">
                                            {product.certifications.join(" · ")}
                                        </div>

                                        <h3 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                                            {/* Tombol "stretched": seluruh kartu bisa diklik dan fokus keyboard tetap benar */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onSelectProduct(product)
                                                }
                                                className="text-left cursor-pointer focus:outline-none after:absolute after:inset-0 after:content-['']"
                                            >
                                                {language === "id"
                                                    ? product.name
                                                    : product.nameEn}
                                                <span className="sr-only">
                                                    {" "}
                                                    — {t.detail}
                                                </span>
                                            </button>
                                        </h3>
                                        <p className="text-sm text-on-surface-variant mt-1 line-clamp-2 min-h-10">
                                            {language === "id"
                                                ? product.description
                                                : product.descriptionEn}
                                        </p>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-2 text-sm">
                                        <span className="text-on-surface-variant font-medium truncate">
                                            {product.unitLabel}
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="font-bold text-primary inline-flex items-center gap-1 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                                        >
                                            {t.detail}
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
