import {
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Snowflake,
    Sunrise,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { HERO_BANNER_URL } from "../data/freshmartData";
import { Language, PageId } from "../types";
import { SafeImage } from "./SafeImage";
import { Head } from "@inertiajs/react";

interface AboutPageProps {
    language: Language;
    onNavigate: (page: PageId) => void;
    onNotify: (msg: string) => void;
}

export function AboutPage({ language, onNavigate, onNotify }: AboutPageProps) {
    const [partnerName, setPartnerName] = useState("");
    const [commodity, setCommodity] = useState("");
    const [region, setRegion] = useState("");
    const [phone, setPhone] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!partnerName.trim() || !commodity.trim() || !phone.trim()) {
            onNotify(
                "Mohon lengkapi nama kelompok tani/UMKM, komoditas, dan nomor WhatsApp.",
            );
            return;
        }
        setSubmitted(true);
        onNotify(
            `Pendaftaran mitra "${partnerName}" diterima. Tim Pengadaan FreshMart akan menghubungi dalam 2 hari kerja.`,
        );
        setPartnerName("");
        setCommodity("");
        setRegion("");
        setPhone("");
    };

    return (
        <>
            <Head title="About" />

            <div className="w-full py-10 bg-background">
                <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-12">
                    {/* Story Hero */}
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface-container-lowest rounded-3xl border border-outline-variant/30 p-6 md:p-10 shadow-sm">
                        <div className="lg:col-span-7 space-y-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                {language === "id"
                                    ? "Profil Perusahaan • Sejak 2004"
                                    : "Company Profile • Since 2004"}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface leading-tight">
                                PT FreshMart Swalayan Nusantara
                            </h1>
                            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                                Berawal dari sebuah toko bahan pangan keluarga
                                di Sleman, Yogyakarta pada tahun 2004, FreshMart
                                tumbuh menjadi jaringan swalayan modern dengan
                                15+ cabang di Yogyakarta dan Jawa Tengah. Kami
                                memadukan standar rantai dingin higienis,
                                sertifikasi Halal MUI &amp; BPOM, serta
                                kemitraan langsung dengan 500+ petani dan pelaku
                                UMKM lokal.
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                                {[
                                    { val: "2004", label: "Tahun Berdiri" },
                                    { val: "15+", label: "Cabang Aktif" },
                                    { val: "500+", label: "Petani & UMKM" },
                                    { val: "04.00", label: "Jam Panen Subuh" },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="bg-surface-container-low rounded-2xl p-3 border border-outline-variant/20"
                                    >
                                        <div className="text-xl font-extrabold text-primary tabular-nums">
                                            {stat.val}
                                        </div>
                                        <div className="text-[11px] text-outline font-medium">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-5 h-75 md:h-85 rounded-2xl overflow-hidden border border-outline-variant/30">
                            <SafeImage
                                src={HERO_BANNER_URL}
                                alt="Suasana Gerai FreshMart Swalayan"
                                className="w-full h-full object-cover"
                                fallbackIcon="storefront"
                            />
                        </div>
                    </section>

                    {/* Cold-Chain & Quality Workflow */}
                    <section className="space-y-6">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                Tata Kelola Mutu
                            </span>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface mt-1">
                                Dari Lereng Merapi ke Meja Makan dalam 6 Jam
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    step: "01. Panen Subuh Terjadwal",
                                    Icon: Sunrise,
                                    desc: "Sayuran dan buah dipetik pukul 04.00 WIB oleh kelompok tani binaan di Kopeng, Kaliurang, dan Temanggung saat kadar air alami masih optimal.",
                                },
                                {
                                    step: "02. Sortir & Rantai Dingin 4°C",
                                    Icon: Snowflake,
                                    desc: "Setiap komoditas melalui pencucian higienis bebas residu pestisida, uji mutu QC, lalu didistribusikan dengan truk berpendingin ke tiap cabang.",
                                },
                                {
                                    step: "03. Rak Segar & Garansi 24 Jam",
                                    Icon: ShieldCheck,
                                    desc: "Produk tiba di rak toko sebelum pukul 07.30 WIB. Bila pelanggan menemukan produk kurang segar, kami ganti baru dalam 24 jam tanpa syarat rumit.",
                                },
                            ].map(({ step, Icon, desc }) => (
                                <div
                                    key={step}
                                    className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-3"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary flex items-center justify-center">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-on-surface">
                                        {step}
                                    </h3>
                                    <p className="text-xs text-on-surface-variant leading-relaxed">
                                        {desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Gerakan Petani Berdaya / Supplier Registration */}
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-surface-container-low rounded-3xl border border-outline-variant/30 p-6 md:p-10">
                        <div className="lg:col-span-6 space-y-4">
                            <span className="inline-block bg-secondary-container text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Gerakan Petani Berdaya
                            </span>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface">
                                Bermitra sebagai Pemasok Tani atau UMKM Lokal
                            </h2>
                            <p className="text-sm text-on-surface-variant leading-relaxed">
                                FreshMart membuka pintu selebar-lebarnya bagi
                                kelompok tani, peternak, nelayan, dan pelaku
                                UMKM pangan olahan di DIY &amp; Jawa Tengah
                                dengan sistem pembayaran tunai cepat serta
                                pendampingan sertifikasi BPOM &amp; Halal MUI.
                            </p>
                            <ul className="space-y-2.5 text-xs text-on-surface-variant pt-2">
                                {[
                                    "Pembelian langsung tanpa perantara tengkulak dengan kontrak harga adil",
                                    "Pelatihan pengemasan higienis dan pencatatan standar retail modern",
                                    "Akses distribusi langsung ke 15+ gerai swalayan FreshMart",
                                ].map((benefit) => (
                                    <li
                                        key={benefit}
                                        className="flex items-start gap-2"
                                    >
                                        <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-2">
                                <button
                                    type="button"
                                    onClick={() => onNavigate("lokasi-toko")}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline cursor-pointer"
                                >
                                    <span>
                                        Lihat Jaringan 15+ Cabang FreshMart
                                    </span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm">
                            <h3 className="text-lg font-bold text-on-surface mb-1">
                                Formulir Pengajuan Mitra Pemasok
                            </h3>
                            <p className="text-xs text-outline mb-5">
                                Tim pengadaan lokal kami akan menghubungi Anda
                                untuk jadwal kurasi produk.
                            </p>

                            {submitted ? (
                                <div className="bg-secondary-container/40 border border-primary/20 rounded-2xl p-6 text-center space-y-3">
                                    <CheckCircle2 className="w-10 h-10 text-primary mx-auto" />
                                    <h4 className="text-base font-bold text-on-surface">
                                        Pengajuan Kemitraan Terkirim
                                    </h4>
                                    <p className="text-xs text-on-surface-variant">
                                        Terima kasih telah mengajukan kemitraan
                                        bersama FreshMart Nusantara. Tim kami
                                        akan menghubungi Anda via WhatsApp
                                        maksimal 2 hari kerja.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSubmitted(false)}
                                        className="px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold cursor-pointer"
                                    >
                                        Ajukan Produk Lain
                                    </button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                >
                                    <div>
                                        <label className="block text-xs font-semibold text-on-surface mb-1">
                                            Nama Kelompok Tani / UMKM *
                                        </label>
                                        <input
                                            type="text"
                                            value={partnerName}
                                            onChange={(e) =>
                                                setPartnerName(e.target.value)
                                            }
                                            placeholder="Contoh: Kelompok Tani Makmur Kopeng"
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-on-surface mb-1">
                                                Komoditas Utama *
                                            </label>
                                            <input
                                                type="text"
                                                value={commodity}
                                                onChange={(e) =>
                                                    setCommodity(e.target.value)
                                                }
                                                placeholder="Contoh: Sayur Organik / Madu"
                                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-on-surface mb-1">
                                                Asal Daerah
                                            </label>
                                            <input
                                                type="text"
                                                value={region}
                                                onChange={(e) =>
                                                    setRegion(e.target.value)
                                                }
                                                placeholder="Contoh: Sleman / Temanggung"
                                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-on-surface mb-1">
                                            Nomor WhatsApp Aktif *
                                        </label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) =>
                                                setPhone(e.target.value)
                                            }
                                            placeholder="08xx-xxxx-xxxx"
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-3 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-sm font-bold transition-colors cursor-pointer"
                                    >
                                        Kirim Pengajuan Mitra
                                    </button>
                                </form>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
