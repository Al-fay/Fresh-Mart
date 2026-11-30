import gsap from "gsap";
import { useRef } from "react";
import { BadgeCheck, Headset, Menu, PhoneCall, Store, X } from "lucide-react";
import { useEffect, useState } from "react";
import { COPY, FRESHMART_LOGO_URL } from "../data/freshmartData";
import { Branch, Language, PageId } from "../types";
import { SafeImage } from "./SafeImage";

interface HeaderProps {
    currentPage: PageId;
    onNavigate: (page: PageId) => void;
    language: Language;
    onLanguageChange: (lang: Language) => void;
    onOpenInquiryModal: () => void;
    activeBranch: Branch;
}

export function Header({
    currentPage,
    onNavigate,
    language,
    onLanguageChange,
    onOpenInquiryModal,
    activeBranch,
}: HeaderProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navbarRef = useRef<HTMLDivElement>(null);

    const t = COPY[language];

    useEffect(() => {
        const navbar = navbarRef.current;
        if (!navbar) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                navbar,
                {
                    y: -25,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: "power3.out",
                    delay: 0.15,
                },
            );
        }, navbar);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems: Array<{ id: PageId; label: string }> = [
        { id: "home", label: t.nav.home },
        { id: "tentang-kami", label: t.nav.about },
        { id: "produk-kategori", label: t.nav.catalog },
        { id: "lokasi-toko", label: t.nav.stores },
        { id: "karier", label: t.nav.careers },
        { id: "kontak", label: t.nav.contact },
    ];

    const handleNavClick = (page: PageId) => {
        onNavigate(page);
        setMobileMenuOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
            {/* Top Corporate Utility Bar */}
            <div className="bg-primary text-on-primary pointer-events-auto">
                <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg h-9 flex items-center justify-between text-xs font-semibold gap-4">
                    <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                        <BadgeCheck className="w-4 h-4 text-tertiary-fixed shrink-0" />
                        <p className="truncate font-medium">
                            {t.topInfoBanner}
                        </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 text-[11px]">
                        <button
                            type="button"
                            onClick={() => handleNavClick("kontak")}
                            className="hidden sm:flex items-center gap-1 hover:text-tertiary-fixed transition-colors cursor-pointer whitespace-nowrap"
                        >
                            <Headset className="w-3.5 h-3.5" />
                            <span>{t.support247}</span>
                        </button>
                        <div className="flex items-center gap-1 bg-on-primary-fixed-variant/40 px-2 py-0.5 rounded-full font-bold">
                            <button
                                type="button"
                                onClick={() => onLanguageChange("id")}
                                className={`cursor-pointer hover:underline ${
                                    language === "id"
                                        ? "text-tertiary-fixed"
                                        : "opacity-80 hover:text-on-primary"
                                }`}
                            >
                                ID
                            </button>
                            <span className="opacity-60">|</span>
                            <button
                                type="button"
                                onClick={() => onLanguageChange("en")}
                                className={`cursor-pointer hover:underline ${
                                    language === "en"
                                        ? "text-tertiary-fixed"
                                        : "opacity-80 hover:text-on-primary"
                                }`}
                            >
                                EN
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Glass Navbar */}
            <div
                id="navbar-wrapper"
                className={`max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isScrolled ? "pt-1.5" : "pt-3"
                }`}
            >
                <div
                    ref={navbarRef}
                    id="floating-navbar"
                    className={`pointer-events-auto px-4 sm:px-6 rounded-2xl border border-outline-variant/30 flex items-center justify-between gap-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
                        isScrolled
                            ? "h-16 bg-surface-container-lowest backdrop-blur-xl shadow-2xl"
                            : "h-20 bg-surface-container-lowest/95 backdrop-blur-md shadow-xl"
                    }`}
                >
                    <div className="flex items-center gap-6">
                        <button
                            type="button"
                            onClick={() => handleNavClick("home")}
                            className="flex items-center gap-3 shrink-0 cursor-pointer text-left"
                        >
                            <div className="h-8 w-8 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                                <SafeImage
                                    src={FRESHMART_LOGO_URL}
                                    alt="FreshMart Swalayan Logo"
                                    className="h-8 w-auto object-contain"
                                    fallbackIcon="eco"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[20px] leading-none text-primary tracking-tight font-extrabold whitespace-nowrap">
                                    FreshMart
                                </span>
                                <span className="text-[10px] leading-3.5 text-tertiary tracking-wider font-semibold uppercase mt-0.5 whitespace-nowrap">
                                    {t.tagline}
                                </span>
                            </div>
                        </button>

                        <nav className="hidden xl:flex items-center gap-1.5 text-sm font-semibold">
                            {navItems.map((item) => {
                                const isActive = currentPage === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => handleNavClick(item.id)}
                                        aria-current={
                                            isActive ? "page" : undefined
                                        }
                                        className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                            isActive
                                                ? "text-primary font-bold bg-secondary-container/50"
                                                : "text-on-surface-variant hover:text-primary"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
                        <button
                            type="button"
                            onClick={onOpenInquiryModal}
                            title={`Hubungi ${activeBranch.name}`}
                            className="hidden lg:flex items-center gap-2 bg-surface-container-low hover:bg-secondary-container/40 px-3 py-1.5 rounded-full text-on-surface-variant transition-colors cursor-pointer"
                        >
                            <PhoneCall className="w-4.5 h-4.5 text-primary" />
                            <div className="flex flex-col text-left">
                                <span className="text-[10px] font-bold text-outline leading-none">
                                    Halo FreshMart
                                </span>
                                <span className="text-xs text-primary font-bold leading-tight">
                                    0800-1-FRESH
                                </span>
                            </div>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleNavClick("lokasi-toko")}
                            className="inline-flex items-center gap-1.5 bg-primary-container text-on-primary text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full hover:bg-primary transition-transform active:scale-95 shadow-[0_2px_8px_rgba(21,128,61,0.25)] cursor-pointer whitespace-nowrap"
                        >
                            <Store className="w-4.5 h-4.5" />
                            <span className="hidden sm:inline">{t.navCta}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            aria-label="Toggle Menu Navigasi"
                            className="xl:hidden w-9 h-9 rounded-xl bg-surface-container-low text-on-surface flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile / Tablet Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="xl:hidden pointer-events-auto mt-2 bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-2xl p-4 flex flex-col gap-1">
                        {navItems.map((item) => {
                            const isActive = currentPage === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleNavClick(item.id)}
                                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                                        isActive
                                            ? "bg-secondary-container/60 text-primary font-bold"
                                            : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                        <div className="pt-2 mt-2 border-t border-outline-variant/20 flex items-center justify-between text-xs text-outline px-2">
                            <span>{activeBranch.name}</span>
                            <button
                                type="button"
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    onOpenInquiryModal();
                                }}
                                className="text-primary font-bold cursor-pointer"
                            >
                                Hubungi Gerai
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
