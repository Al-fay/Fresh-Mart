import {
    BadgeCheck,
    Briefcase,
    Camera,
    Clock,
    Globe,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    PlaySquare,
    ShieldCheck,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { FRESHMART_LOGO_URL } from "../data/freshmartData";
import { Language, PageId } from "../types";
import { SafeImage } from "./SafeImage";

interface FooterProps {
    onNavigate: (page: PageId) => void;
    language: Language;
    onNotify: (msg: string) => void;
}

export function Footer({ onNavigate, language, onNotify }: FooterProps) {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: FormEvent) => {
        e.preventDefault();
        if (!email.trim() || !email.includes("@")) {
            onNotify(
                language === "id"
                    ? "Mohon masukkan alamat email yang valid."
                    : "Please enter a valid email address.",
            );
            return;
        }
        setSubscribed(true);
        setEmail("");
        onNotify(
            language === "id"
                ? "Terima kasih! Buletin kabar terbaru & kisah petani FreshMart akan dikirim ke email Anda."
                : "Subscribed! FreshMart news & farmer stories will be sent to your inbox.",
        );
    };

    return (
        <footer className="w-full bg-inverse-surface text-inverse-on-surface pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <button
                            type="button"
                            onClick={() => {
                                onNavigate("home");
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="flex items-center gap-3 self-start text-left cursor-pointer"
                        >
                            <div className="h-10 w-10 rounded-xl bg-surface-container-lowest p-1.5 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                                <SafeImage
                                    src={FRESHMART_LOGO_URL}
                                    alt="FreshMart Swalayan Logo"
                                    className="h-full w-full object-contain"
                                    fallbackIcon="eco"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[20px] leading-none font-extrabold text-surface-container-lowest tracking-tight">
                                    FreshMart
                                </span>
                                <span className="text-[10px] leading-3.5 text-tertiary-fixed tracking-wider font-semibold uppercase mt-0.5">
                                    {language === "id"
                                        ? "Pilihan Segar Keluarga"
                                        : "Family's Fresh Choice"}
                                </span>
                            </div>
                        </button>
                        <p className="text-xs text-surface-variant/80 leading-relaxed">
                            PT FreshMart Swalayan Nusantara - Jaringan
                            supermarket modern terpercaya menghadirkan aneka
                            sayuran segar, buah nusantara, kebutuhan pokok halal
                            &amp; berkualitas sejak 2004.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                            {[
                                { label: "Instagram", Icon: Camera },
                                { label: "Website", Icon: Globe },
                                { label: "YouTube", Icon: PlaySquare },
                                { label: "LinkedIn", Icon: Briefcase },
                            ].map(({ label, Icon }) => (
                                <button
                                    key={label}
                                    type="button"
                                    aria-label={label}
                                    onClick={() =>
                                        onNotify(
                                            `FreshMart Official ${label}: @freshmart.swalayan`,
                                        )
                                    }
                                    className="w-9 h-9 rounded-full bg-inverse-surface border border-outline/30 flex items-center justify-center text-inverse-on-surface hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                                >
                                    <Icon className="w-4.25 h-4.25" />
                                </button>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest/20 border border-outline-variant/30 text-surface-container-lowest text-[10px] font-bold">
                                <BadgeCheck className="w-3.5 h-3.5 text-primary-fixed" />
                                <span>Halal MUI Certified</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest/20 border border-outline-variant/30 text-surface-container-lowest text-[10px] font-bold">
                                <ShieldCheck className="w-3.5 h-3.5 text-primary-fixed" />
                                <span>BPOM Verified</span>
                            </div>
                        </div>
                    </div>

                    {/* Menu Cepat */}
                    <div className="lg:col-span-2 flex flex-col gap-4">
                        <h4 className="text-[18px] font-bold text-surface-container-lowest">
                            Menu Cepat
                        </h4>
                        <ul className="flex flex-col gap-2 text-xs text-surface-variant/80">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("home")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Beranda
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("tentang-kami")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Profil Perusahaan
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() =>
                                        onNavigate("produk-kategori")
                                    }
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Etalase Produk
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onNavigate("home");
                                        setTimeout(() => {
                                            document
                                                .getElementById(
                                                    "standar-kurasi",
                                                )
                                                ?.scrollIntoView({
                                                    behavior: "smooth",
                                                });
                                        }, 80);
                                    }}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Standar Kurasi Mutu
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("tentang-kami")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Mitra Pemasok Lokal
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("lokasi-toko")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Lokasi Cabang
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Karier & Peluang */}
                    <div className="lg:col-span-3 flex flex-col gap-4">
                        <h4 className="text-[18px] font-bold text-surface-container-lowest">
                            Karier &amp; Peluang
                        </h4>
                        <ul className="flex flex-col gap-2 text-xs text-surface-variant/80">
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("karier")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Info Lowongan Kerja
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("karier")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Budaya Kerja
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("karier")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Magang Mahasiswa
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("tentang-kami")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Hubungan Kemitraan
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={() => onNavigate("kontak")}
                                    className="hover:text-primary-fixed transition-colors cursor-pointer"
                                >
                                    Berita &amp; Siaran Pers
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Layanan & Kontak */}
                    <div className="lg:col-span-3 flex flex-col gap-4">
                        <h4 className="text-[18px] font-bold text-surface-container-lowest">
                            Layanan &amp; Kontak
                        </h4>
                        <div className="flex flex-col gap-2 text-xs text-surface-variant/80">
                            <div className="flex items-start gap-1.5">
                                <MapPin className="w-4.25 h-4.25 text-primary-fixed shrink-0 mt-0.5" />
                                <span>
                                    Jl. Kaliurang Km 8.5, Sleman, D.I.
                                    Yogyakarta
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Phone className="w-4.25 h-4.25 text-primary-fixed shrink-0" />
                                <span>(0274) 889-123</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <MessageCircle className="w-4.25 h-4.25 text-primary-fixed shrink-0" />
                                <span>WA: +62 811-2345-678</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Mail className="w-4.25 h-4.25 text-primary-fixed shrink-0" />
                                <span>cs@freshmart.co.id</span>
                            </div>
                            <div className="flex items-center gap-1.5 pt-1 text-tertiary-fixed font-medium">
                                <Clock className="w-4.25 h-4.25 shrink-0" />
                                <span>Jam Toko: 08.00 - 22.00 WIB</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <p className="text-xs font-semibold text-surface-container-lowest mb-2">
                                Buletin Kabar &amp; Kisah Petani Segar
                            </p>
                            <form
                                className="flex flex-col gap-2.5"
                                onSubmit={handleSubscribe}
                            >
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={
                                        subscribed
                                            ? "Terdaftar di Buletin FreshMart"
                                            : "Masukkan email Anda"
                                    }
                                    className="w-full bg-surface-container-lowest/10 border border-outline-variant/30 text-surface-container-lowest placeholder:text-outline-variant/70 text-xs px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-primary-fixed"
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-primary-container hover:bg-primary text-on-primary text-xs font-bold px-3.5 py-2.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer text-center"
                                >
                                    Langganan
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="border-t border-outline-variant/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-surface-variant/70 text-xs">
                    <div>
                        © 2025 PT FreshMart Swalayan Nusantara. Hak Cipta
                        Dilindungi Undang-Undang.
                    </div>
                    <div className="flex items-center gap-4 font-semibold">
                        <button
                            type="button"
                            onClick={() =>
                                onNotify(
                                    "Kebijakan Privasi FreshMart: Data pengunjung dilindungi enkripsi standar.",
                                )
                            }
                            className="hover:text-surface-container-lowest transition-colors cursor-pointer"
                        >
                            Kebijakan Privasi
                        </button>
                        <span>•</span>
                        <button
                            type="button"
                            onClick={() =>
                                onNotify(
                                    "Syarat & Ketentuan: Garansi kesegaran berlaku 24 jam sejak transaksi gerai.",
                                )
                            }
                            className="hover:text-surface-container-lowest transition-colors cursor-pointer"
                        >
                            Syarat &amp; Ketentuan
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
