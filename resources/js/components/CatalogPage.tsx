import {
    ArrowRight,
    Check,
    ChevronDown,
    Leaf,
    Search,
    SearchX,
    ShieldCheck,
    SlidersHorizontal,
    X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_PRODUCTS, CATEGORIES } from "../data/freshmartData";
import { CategoryId, Language, Product } from "../types";
import { AppIcon } from "./AppIcon";
import { SafeImage } from "./SafeImage";
import { Head } from "@inertiajs/react";

interface CatalogPageProps {
    language: Language;
    selectedCategory: CategoryId;
    onCategoryChange: (cat: CategoryId) => void;
    onSelectProduct: (product: Product) => void;
}

export function CatalogPage({
    language,
    selectedCategory,
    onCategoryChange,
    onSelectProduct,
}: CatalogPageProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [certFilter, setCertFilter] = useState<
        "all" | "Halal MUI" | "Organik Lokal"
    >("all");

    const [certDropdownOpen, setCertDropdownOpen] = useState(false);

    const certDropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                certDropdownRef.current &&
                !certDropdownRef.current.contains(event.target as Node)
            ) {
                setCertDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const filteredProducts = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return ALL_PRODUCTS.filter((p) => {
            if (selectedCategory !== "all" && p.category !== selectedCategory)
                return false;
            if (
                certFilter === "Halal MUI" &&
                !p.certifications.some((c) => c.includes("Halal"))
            ) {
                return false;
            }
            if (
                certFilter === "Organik Lokal" &&
                !p.tags.includes("Organik Lokal") &&
                !p.certifications.some((c) => c.includes("Organik"))
            ) {
                return false;
            }
            if (query) {
                const haystack =
                    `${p.name} ${p.nameEn} ${p.origin} ${p.description}`.toLowerCase();
                if (!haystack.includes(query)) return false;
            }
            return true;
        });
    }, [selectedCategory, certFilter, searchQuery]);

    return (
        <>
            <Head title="Catalog Product" />

            <div className="w-full py-10 bg-background">
                <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                    {/* Page Header */}
                    <div className="bg-surface-container-low rounded-3xl p-6 md:p-8 border border-outline-variant/30 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                {language === "id"
                                    ? "Etalase Departemen Swalayan"
                                    : "Store Departments Showcase"}
                            </span>
                            <h1 className="text-2xl md:text-4xl font-extrabold text-on-surface mt-1">
                                {language === "id"
                                    ? "Ragam Produk & Standar Mutu"
                                    : "Product Range & Quality Standards"}
                            </h1>
                            <p className="text-sm text-on-surface-variant mt-2 max-w-xl">
                                {language === "id"
                                    ? "Kenali sumber asal petani, peternak, dan standar higienitas komoditas yang tersedia di gerai FreshMart Swalayan."
                                    : "Explore the farm origins, local cooperatives, and hygiene certifications behind every department at FreshMart."}
                            </p>
                        </div>

                        {/* search & select */}

                        {/* Search & Certification Filter */}
                        <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full lg:w-auto">
                            {/* Search */}
                            <div className="relative w-full sm:w-75">
                                <Search
                                    className="
                w-4.5 h-4.5
                text-muted-foreground
                absolute left-4 top-1/2 -translate-y-1/2
                pointer-events-none
            "
                                />

                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder={
                                        language === "id"
                                            ? "Cari komoditas atau asal daerah..."
                                            : "Search item or local origin..."
                                    }
                                    className="
                w-full h-12
                pl-11 pr-10
                rounded-xl
                bg-surface-container-lowest
                border border-outline-variant/50
                text-sm text-on-surface
                placeholder:text-muted-foreground
                shadow-sm
                transition-all duration-200
                hover:border-primary/40
                focus:outline-none
                focus:border-primary
                focus:ring-4 focus:ring-primary/10
            "
                                />

                                {/* Clear Search */}
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery("")}
                                        aria-label="Hapus pencarian"
                                        className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    flex items-center justify-center
                    w-7 h-7 rounded-lg
                    text-muted-foreground
                    hover:bg-surface-container-high
                    hover:text-on-surface
                    transition-all
                "
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>

                            {/* Certification Filter */}
                            <div
                                className="relative w-full sm:w-65 shrink-0"
                                ref={certDropdownRef}
                            >
                                {/* Trigger */}
                                <button
                                    type="button"
                                    onClick={() =>
                                        setCertDropdownOpen((prev) => !prev)
                                    }
                                    aria-expanded={certDropdownOpen}
                                    className={`
                flex items-center justify-between gap-3
                w-full h-12 px-3
                rounded-xl
                bg-surface-container-lowest
                border
                shadow-sm
                transition-all duration-200
                ${
                    certDropdownOpen
                        ? "border-primary ring-4 ring-primary/10"
                        : "border-outline-variant/50 hover:border-primary/50"
                }
            `}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        {/* Selected Icon */}
                                        <div
                                            className={`
                        flex items-center justify-center
                        w-8 h-8 rounded-lg shrink-0
                        ${
                            certFilter === "Halal MUI"
                                ? "bg-emerald-500/10 text-emerald-600"
                                : certFilter === "Organik Lokal"
                                  ? "bg-green-500/10 text-green-600"
                                  : "bg-primary/10 text-primary"
                        }
                    `}
                                        >
                                            {certFilter === "Halal MUI" ? (
                                                <ShieldCheck size={17} />
                                            ) : certFilter ===
                                              "Organik Lokal" ? (
                                                <Leaf size={17} />
                                            ) : (
                                                <SlidersHorizontal size={17} />
                                            )}
                                        </div>

                                        {/* Selected Label */}
                                        <div className="flex flex-col items-start min-w-0">
                                            <span className="text-[10px] leading-none text-muted-foreground font-medium">
                                                Standar Mutu
                                            </span>

                                            <span className="text-xs font-semibold text-on-surface truncate mt-1">
                                                {certFilter === "all"
                                                    ? "Semua Standar Mutu"
                                                    : certFilter === "Halal MUI"
                                                      ? "Halal MUI"
                                                      : "Organik & Lokal"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Chevron */}
                                    <ChevronDown
                                        size={17}
                                        className={`
                    shrink-0 text-muted-foreground
                    transition-transform duration-200
                    ${certDropdownOpen ? "rotate-180 text-primary" : ""}
                `}
                                    />
                                </button>

                                {/* Dropdown */}
                                {certDropdownOpen && (
                                    <div
                                        className="
                    absolute z-50 top-full left-0 right-0 mt-2
                    p-1.5
                    rounded-xl
                    bg-surface-container-lowest
                    border border-outline-variant/50
                    shadow-xl shadow-black/5
                    animate-in fade-in zoom-in-95 slide-in-from-top-2
                    duration-150
                "
                                    >
                                        {/* All */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCertFilter("all");
                                                setCertDropdownOpen(false);
                                            }}
                                            className={`
                        flex items-center gap-3
                        w-full p-2.5
                        rounded-lg text-left
                        transition-all duration-150
                        ${
                            certFilter === "all"
                                ? "bg-primary/5"
                                : "hover:bg-surface-container-low"
                        }
                    `}
                                        >
                                            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0">
                                                <SlidersHorizontal size={17} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold text-on-surface">
                                                    Semua Standar Mutu
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    Tampilkan semua produk
                                                </p>
                                            </div>

                                            {certFilter === "all" && (
                                                <Check
                                                    size={16}
                                                    className="text-primary shrink-0"
                                                />
                                            )}
                                        </button>

                                        {/* Halal */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCertFilter("Halal MUI");
                                                setCertDropdownOpen(false);
                                            }}
                                            className={`
                        flex items-center gap-3
                        w-full p-2.5
                        rounded-lg text-left
                        transition-all duration-150
                        ${
                            certFilter === "Halal MUI"
                                ? "bg-emerald-500/5"
                                : "hover:bg-surface-container-low"
                        }
                    `}
                                        >
                                            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 shrink-0">
                                                <ShieldCheck size={17} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold text-on-surface">
                                                    Bersertifikat Halal MUI
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    Produk terjamin halal
                                                </p>
                                            </div>

                                            {certFilter === "Halal MUI" && (
                                                <Check
                                                    size={16}
                                                    className="text-emerald-600 shrink-0"
                                                />
                                            )}
                                        </button>

                                        {/* Organic */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCertFilter("Organik Lokal");
                                                setCertDropdownOpen(false);
                                            }}
                                            className={`
                        flex items-center gap-3
                        w-full p-2.5
                        rounded-lg text-left
                        transition-all duration-150
                        ${
                            certFilter === "Organik Lokal"
                                ? "bg-green-500/5"
                                : "hover:bg-surface-container-low"
                        }
                    `}
                                        >
                                            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-green-500/10 text-green-600 shrink-0">
                                                <Leaf size={17} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold text-on-surface">
                                                    Organik & Petani Lokal
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    Produk alami dan lokal
                                                </p>
                                            </div>

                                            {certFilter === "Organik Lokal" && (
                                                <Check
                                                    size={16}
                                                    className="text-green-600 shrink-0"
                                                />
                                            )}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Category Pills */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                            <button
                                type="button"
                                onClick={() => onCategoryChange("all")}
                                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                                    selectedCategory === "all"
                                        ? "bg-primary text-on-primary shadow-sm"
                                        : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary"
                                }`}
                            >
                                {language === "id"
                                    ? "Semua Kategori"
                                    : "All Categories"}{" "}
                                ({ALL_PRODUCTS.length})
                            </button>
                            {CATEGORIES.map((cat) => {
                                const active = selectedCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => onCategoryChange(cat.id)}
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                                            active
                                                ? "bg-primary text-on-primary shadow-sm"
                                                : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary"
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
                                    </button>
                                );
                            })}
                        </div>

                        <span className="text-xs text-outline font-medium shrink-0">
                            Menampilkan {filteredProducts.length} komoditas
                            pilihan
                        </span>
                    </div>

                    {/* Product Showcase Grid (Zero Prices) */}
                    {filteredProducts.length === 0 ? (
                        <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/30 p-12 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-secondary-container/50 text-primary flex items-center justify-center mx-auto mb-4">
                                <SearchX className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-on-surface mb-1">
                                Komoditas tidak ditemukan
                            </h3>
                            <p className="text-sm text-outline mb-5">
                                Coba ubah kata kunci pencarian atau pilih
                                departemen swalayan lainnya.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery("");
                                    setCertFilter("all");
                                    onCategoryChange("all");
                                }}
                                className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors cursor-pointer"
                            >
                                Reset Filter
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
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
                                    className="group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-4 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all flex flex-col justify-between cursor-pointer"
                                >
                                    <div>
                                        <div className="w-full h-44 rounded-xl overflow-hidden bg-surface-container-low mb-3 relative">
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
                                                    className={`absolute top-2.5 left-2.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-sm ${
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
                                            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[11px] px-2 py-0.5 rounded">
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
                                        <p className="text-xs text-outline mt-1 line-clamp-2 min-h-[32px]">
                                            {language === "id"
                                                ? product.description
                                                : product.descriptionEn}
                                        </p>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-2 text-xs">
                                        <span className="text-outline font-medium truncate">
                                            {product.unitLabel}
                                        </span>
                                        <span className="font-bold text-primary inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                                            Detail Mutu
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
