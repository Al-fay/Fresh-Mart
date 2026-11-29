import { Check, ChevronDown, Mail, MessageCircle, PhoneCall } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Language } from "../types";
import { Head } from "@inertiajs/react";

interface ContactPageProps {
    language: Language;
    onNotify: (msg: string) => void;
    onOpenInquiryModal: () => void;
}

const FAQS = [
    {
        q: "Bagaimana komitmen Garansi 100% Segar 24 Jam di FreshMart?",
        a: "Jika pelanggan menemukan sayur layu, buah memar, atau produk kurang baik setelah berbelanja di gerai kami, cukup tunjukkan struk belanja dan foto produk ke layanan pelanggan dalam 24 jam untuk mendapatkan penggantian produk baru yang segar.",
    },
    {
        q: "Jam berapa seluruh gerai FreshMart beroperasi setiap harinya?",
        a: "Mayoritas cabang FreshMart Swalayan buka setiap hari mulai pukul 07.00 atau 08.00 WIB hingga pukul 22.00 WIB, termasuk hari libur nasional, dengan rak hasil panen subuh yang selalu terisi sejak pagi.",
    },
    {
        q: "Apakah seluruh produk daging dan roti di FreshMart bersertifikat Halal?",
        a: "Ya. Seluruh counter daging sapi, ayam probiotik, seafood, serta produk roti dari In-Store Bakery FreshMart bersertifikat Halal MUI dan diawasi ketat sesuai standar keamanan pangan BPOM.",
    },
];

export function ContactPage({
    language,
    onNotify,
    onOpenInquiryModal,
}: ContactPageProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [topic, setTopic] = useState("Informasi Produk & Gerai");
    const [message, setMessage] = useState("");
    const [openFaq, setOpenFaq] = useState<number>(0);
    const [contactTopicDropdownOpen, setContactTopicDropdownOpen] =
        useState(false);
    const contactTopicDropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                contactTopicDropdownRef.current &&
                !contactTopicDropdownRef.current.contains(event.target as Node)
            ) {
                setContactTopicDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !message.trim()) {
            onNotify("Mohon isi nama dan pesan Anda terlebih dahulu.");
            return;
        }
        onNotify(
            `Terima kasih ${name}. Pesan Anda (${topic}) telah dicatat oleh tim Layanan Pelanggan 24 Jam FreshMart.`,
        );
        setName("");
        setEmail("");
        setMessage("");
    };

    return (
        <>
            <Head title="Contact" />

            <div className="w-full py-10 bg-background">
                <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-10">
                    {/* Header */}
                    <div className="bg-surface-container-low rounded-3xl p-6 md:p-8 border border-outline-variant/30">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">
                            {language === "id"
                                ? "Layanan Pelanggan 24 Jam"
                                : "24-Hour Customer Care"}
                        </span>
                        <h1 className="text-2xl md:text-4xl font-extrabold text-on-surface mt-1">
                            {language === "id"
                                ? "Hubungi Halo FreshMart"
                                : "Contact FreshMart Care"}
                        </h1>
                        <p className="text-sm text-on-surface-variant mt-2 max-w-2xl">
                            Butuh informasi gerai, kemitraan petani &amp; UMKM,
                            atau klaim garansi kesegaran 24 jam? Tim kami siap
                            melayani setiap hari.
                        </p>
                    </div>

                    {/* Contact Channels */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-2">
                            <div className="w-11 h-11 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
                                <PhoneCall className="w-6 h-6" />
                            </div>
                            <h3 className="text-base font-bold text-on-surface">
                                Call Center Bebas Pulsa
                            </h3>
                            <p className="text-lg font-extrabold text-primary">
                                0800-1-FRESH
                            </p>
                            <p className="text-xs text-outline">
                                (0274) 889-123 · Aktif 24 Jam
                            </p>
                        </div>

                        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-2">
                            <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 text-[#128C7E] flex items-center justify-center">
                                <MessageCircle className="w-6 h-6" />
                            </div>
                            <h3 className="text-base font-bold text-on-surface">
                                WhatsApp Layanan Pelanggan
                            </h3>
                            <p className="text-lg font-extrabold text-primary">
                                +62 811-2345-678
                            </p>
                            <button
                                type="button"
                                onClick={onOpenInquiryModal}
                                className="text-xs font-bold text-primary hover:underline cursor-pointer"
                            >
                                Hubungi Tim Gerai Sekarang →
                            </button>
                        </div>

                        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-2">
                            <div className="w-11 h-11 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="text-base font-bold text-on-surface">
                                Email &amp; Kantor Pusat
                            </h3>
                            <p className="text-lg font-extrabold text-primary">
                                cs@freshmart.co.id
                            </p>
                            <p className="text-xs text-outline">
                                Jl. Kaliurang Km 8.5, Sleman, Yogyakarta
                            </p>
                        </div>
                    </div>

                    {/* Form & FAQ */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                        {/* Contact Form */}
                        <div className="lg:col-span-6 bg-surface-container-lowest rounded-3xl p-5 sm:p-6 md:p-8 border border-outline-variant/30 shadow-sm">
                            <div className="mb-6">
                                <h2 className="text-xl font-extrabold text-on-surface mb-2">
                                    Kirim Pesan atau Saran
                                </h2>

                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Kami merespons seluruh pertanyaan pelanggan
                                    maupun mitra maksimal dalam 1x24 jam.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Nama */}
                                <div>
                                    <label className="block text-sm font-semibold text-on-surface mb-2">
                                        Nama Lengkap{" "}
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        placeholder="Nama Anda"
                                        required
                                        className="
                        w-full h-12 px-4
                        rounded-xl
                        bg-surface-container-lowest
                        border border-outline-variant/50
                        text-sm text-on-surface
                        placeholder:text-muted-foreground
                        transition-all duration-200
                        hover:border-primary/40
                        focus:outline-none
                        focus:border-primary
                        focus:ring-4 focus:ring-primary/10
                    "
                                    />
                                </div>

                                {/* Email & Topik */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-semibold text-on-surface mb-2">
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            placeholder="email@anda.com"
                                            className="
                            w-full h-12 px-4
                            rounded-xl
                            bg-surface-container-lowest
                            border border-outline-variant/50
                            text-sm text-on-surface
                            placeholder:text-muted-foreground
                            transition-all duration-200
                            hover:border-primary/40
                            focus:outline-none
                            focus:border-primary
                            focus:ring-4 focus:ring-primary/10
                        "
                                        />
                                    </div>

                                    {/* Topik Custom Dropdown */}
                                    <div
                                        className="relative"
                                        ref={contactTopicDropdownRef}
                                    >
                                        <label className="block text-sm font-semibold text-on-surface mb-2">
                                            Topik
                                        </label>

                                        {/* Trigger */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setContactTopicDropdownOpen(
                                                    (prev) => !prev,
                                                )
                                            }
                                            aria-expanded={
                                                contactTopicDropdownOpen
                                            }
                                            className={`
                            flex items-center justify-between gap-3
                            w-full h-12 px-4
                            rounded-xl
                            bg-surface-container-lowest
                            border
                            text-sm text-on-surface
                            transition-all duration-200
                            ${
                                contactTopicDropdownOpen
                                    ? "border-primary ring-4 ring-primary/10"
                                    : "border-outline-variant/50 hover:border-primary/40"
                            }
                        `}
                                        >
                                            <span className="truncate text-left font-medium">
                                                {topic}
                                            </span>

                                            <ChevronDown
                                                size={17}
                                                className={`
                                shrink-0 text-muted-foreground
                                transition-transform duration-200
                                ${
                                    contactTopicDropdownOpen
                                        ? "rotate-180 text-primary"
                                        : ""
                                }
                            `}
                                            />
                                        </button>

                                        {/* Dropdown Content */}
                                        {contactTopicDropdownOpen && (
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
                                                {[
                                                    "Informasi Produk & Gerai",
                                                    "Kerjasama Kemitraan Petani / UMKM",
                                                    "Klaim Garansi Kesegaran",
                                                    "Masukan Layanan Cabang",
                                                ].map((item) => (
                                                    <button
                                                        key={item}
                                                        type="button"
                                                        onClick={() => {
                                                            setTopic(item);
                                                            setContactTopicDropdownOpen(
                                                                false,
                                                            );
                                                        }}
                                                        className={`
                                        flex items-center justify-between
                                        w-full px-3 py-3
                                        rounded-lg
                                        text-left text-sm
                                        transition-all duration-150
                                        ${
                                            topic === item
                                                ? "bg-primary/5 text-primary font-semibold"
                                                : "text-on-surface hover:bg-surface-container-low"
                                        }
                                    `}
                                                    >
                                                        <span className="pr-2">
                                                            {item}
                                                        </span>

                                                        {topic === item && (
                                                            <Check
                                                                size={16}
                                                                className="text-primary shrink-0"
                                                            />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Pesan */}
                                <div>
                                    <label className="block text-sm font-semibold text-on-surface mb-2">
                                        Pesan{" "}
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <textarea
                                        rows={4}
                                        value={message}
                                        onChange={(e) =>
                                            setMessage(e.target.value)
                                        }
                                        placeholder="Tuliskan pertanyaan, saran, atau informasi kemitraan Anda..."
                                        required
                                        className="
                        w-full px-4 py-3
                        rounded-xl
                        bg-surface-container-lowest
                        border border-outline-variant/50
                        text-sm text-on-surface
                        placeholder:text-muted-foreground
                        leading-relaxed
                        resize-y
                        transition-all duration-200
                        hover:border-primary/40
                        focus:outline-none
                        focus:border-primary
                        focus:ring-4 focus:ring-primary/10
                    "
                                    />

                                    <p className="text-xs text-muted-foreground mt-2">
                                        Sampaikan pesan secara detail agar kami
                                        dapat membantu Anda.
                                    </p>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="
                    w-full h-12
                    rounded-xl
                    bg-primary
                    hover:bg-primary/90
                    text-on-primary
                    text-sm font-bold
                    transition-all duration-200
                    hover:shadow-lg hover:shadow-primary/20
                    active:scale-[0.98]
                    cursor-pointer
                "
                                >
                                    Kirim Pesan ke Halo FreshMart
                                </button>
                            </form>
                        </div>

                        {/* FAQ */}
                        <div className="lg:col-span-6 space-y-4">
                            <div className="mb-6">
                                <h2 className="text-xl font-extrabold text-on-surface mb-2">
                                    Pertanyaan yang Sering Diajukan
                                </h2>

                                <p className="text-sm text-muted-foreground">
                                    Temukan jawaban dari pertanyaan yang sering
                                    disampaikan.
                                </p>
                            </div>

                            {FAQS.map((item, idx) => {
                                const isOpen = openFaq === idx;

                                return (
                                    <div
                                        key={item.q}
                                        className="
                        bg-surface-container-lowest
                        rounded-2xl
                        border border-outline-variant/30
                        overflow-hidden
                        transition-all duration-200
                        hover:border-outline-variant/60
                        hover:shadow-sm
                    "
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenFaq(isOpen ? -1 : idx)
                                            }
                                            className="
                            w-full px-5 py-4
                            flex items-center justify-between gap-4
                            text-left
                            text-sm font-semibold text-on-surface
                            transition-colors
                            hover:bg-surface-container-low/50
                            cursor-pointer
                        "
                                        >
                                            <span className="leading-relaxed">
                                                {item.q}
                                            </span>

                                            <ChevronDown
                                                className={`
                                w-5 h-5 shrink-0 text-primary
                                transition-transform duration-200
                                ${isOpen ? "rotate-180" : ""}
                            `}
                                            />
                                        </button>

                                        {isOpen && (
                                            <div
                                                className="
                                px-5 pb-5 pt-3
                                text-sm text-on-surface-variant
                                leading-relaxed
                                border-t border-outline-variant/20
                                animate-in fade-in slide-in-from-top-1
                                duration-200
                            "
                                            >
                                                {item.a}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
