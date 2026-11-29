import {
    Building2,
    Check,
    ChevronDown,
    Handshake,
    MessageCircle,
    MessageSquareText,
    PackageCheck,
    Send,
    ShieldCheck,
    X,
} from "lucide-react";
import { useRef, useState } from "react";
import { Branch } from "../types";

interface WhatsAppModalProps {
    isOpen: boolean;
    onClose: () => void;
    activeBranch: Branch;
    onNotify: (msg: string) => void;
}

export function WhatsAppModal({
    isOpen,
    onClose,
    activeBranch,
    onNotify,
}: WhatsAppModalProps) {
    const [topic, setTopic] = useState("Informasi Ketersediaan Stok Gerai");
    const [inquiryNote, setInquiryNote] = useState(
        "Halo tim FreshMart, saya ingin menanyakan ketersediaan produk segar hari ini serta jam operasional gerai.",
    );
    const [topicDropdownOpen, setTopicDropdownOpen] = useState(false);
    const topicDropdownRef = useRef<HTMLDivElement>(null);

    if (!isOpen) return null;

    const fullMessage = `Halo Layanan Pelanggan ${activeBranch.name},\nTopik: ${topic}\n\n${inquiryNote}\n\nTerima kasih.`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(fullMessage);
            onNotify(
                "Pesan pertanyaan berhasil disalin! Siap ditempel ke WhatsApp gerai.",
            );
        } catch {
            onNotify("Nomor WhatsApp gerai: " + activeBranch.whatsapp);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-surface-container-lowest rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-outline-variant/30 space-y-4"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shrink-0">
                            <MessageCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-extrabold text-on-surface">
                                Hubungi Layanan Gerai FreshMart
                            </h3>
                            <p className="text-xs text-outline">
                                {activeBranch.name} · {activeBranch.whatsapp}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup"
                        className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
                    >
                        <X className="w-4.5 h-4.5" />
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Keperluan */}
                    <div className="relative" ref={topicDropdownRef}>
                        <label className="block text-xs font-semibold text-on-surface mb-2">
                            Keperluan Anda
                        </label>

                        {/* Trigger */}
                        <button
                            type="button"
                            onClick={() =>
                                setTopicDropdownOpen((prev) => !prev)
                            }
                            className={`
                flex items-center justify-between gap-3
                w-full px-3.5 py-3
                rounded-xl
                bg-surface-container-lowest
                border
                text-sm text-on-surface
                transition-all duration-200
                ${
                    topicDropdownOpen
                        ? "border-primary ring-4 ring-primary/10"
                        : "border-outline-variant/50 hover:border-primary/50"
                }
            `}
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0">
                                    {topic ===
                                    "Informasi Ketersediaan Stok Gerai" ? (
                                        <PackageCheck size={17} />
                                    ) : topic ===
                                      "Pengajuan Kemitraan Petani & UMKM" ? (
                                        <Handshake size={17} />
                                    ) : topic ===
                                      "Klaim Garansi Kesegaran 24 Jam" ? (
                                        <ShieldCheck size={17} />
                                    ) : (
                                        <Building2 size={17} />
                                    )}
                                </div>

                                <span className="font-medium text-left truncate">
                                    {topic}
                                </span>
                            </div>

                            <ChevronDown
                                size={18}
                                className={`text-muted-foreground shrink-0 transition-transform duration-200 ${
                                    topicDropdownOpen
                                        ? "rotate-180 text-primary"
                                        : ""
                                }`}
                            />
                        </button>

                        {/* Dropdown */}
                        {topicDropdownOpen && (
                            <div className="absolute z-50 top-full left-0 right-0 mt-2 p-1.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 shadow-xl animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-150">
                                {/* Stok */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTopic(
                                            "Informasi Ketersediaan Stok Gerai",
                                        );
                                        setTopicDropdownOpen(false);
                                    }}
                                    className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition-all ${
                                        topic ===
                                        "Informasi Ketersediaan Stok Gerai"
                                            ? "bg-primary/5"
                                            : "hover:bg-surface-container-low"
                                    }`}
                                >
                                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-500/10 text-blue-600 shrink-0">
                                        <PackageCheck size={17} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-on-surface">
                                            Informasi Ketersediaan Stok Gerai
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Cek produk dan ketersediaan barang
                                        </p>
                                    </div>

                                    {topic ===
                                        "Informasi Ketersediaan Stok Gerai" && (
                                        <Check
                                            size={16}
                                            className="text-primary shrink-0"
                                        />
                                    )}
                                </button>

                                {/* Kemitraan */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTopic(
                                            "Pengajuan Kemitraan Petani & UMKM",
                                        );
                                        setTopicDropdownOpen(false);
                                    }}
                                    className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition-all ${
                                        topic ===
                                        "Pengajuan Kemitraan Petani & UMKM"
                                            ? "bg-emerald-500/5"
                                            : "hover:bg-surface-container-low"
                                    }`}
                                >
                                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-600 shrink-0">
                                        <Handshake size={17} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-on-surface">
                                            Pengajuan Kemitraan Petani & UMKM
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Bergabung sebagai mitra pemasok
                                        </p>
                                    </div>

                                    {topic ===
                                        "Pengajuan Kemitraan Petani & UMKM" && (
                                        <Check
                                            size={16}
                                            className="text-emerald-600 shrink-0"
                                        />
                                    )}
                                </button>

                                {/* Garansi */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTopic(
                                            "Klaim Garansi Kesegaran 24 Jam",
                                        );
                                        setTopicDropdownOpen(false);
                                    }}
                                    className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition-all ${
                                        topic ===
                                        "Klaim Garansi Kesegaran 24 Jam"
                                            ? "bg-amber-500/5"
                                            : "hover:bg-surface-container-low"
                                    }`}
                                >
                                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500/10 text-amber-600 shrink-0">
                                        <ShieldCheck size={17} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-on-surface">
                                            Klaim Garansi Kesegaran 24 Jam
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Pengaduan kualitas produk
                                        </p>
                                    </div>

                                    {topic ===
                                        "Klaim Garansi Kesegaran 24 Jam" && (
                                        <Check
                                            size={16}
                                            className="text-amber-600 shrink-0"
                                        />
                                    )}
                                </button>

                                {/* Kunjungan */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTopic(
                                            "Kunjungan Studi & Informasi Perusahaan",
                                        );
                                        setTopicDropdownOpen(false);
                                    }}
                                    className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition-all ${
                                        topic ===
                                        "Kunjungan Studi & Informasi Perusahaan"
                                            ? "bg-violet-500/5"
                                            : "hover:bg-surface-container-low"
                                    }`}
                                >
                                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-violet-500/10 text-violet-600 shrink-0">
                                        <Building2 size={17} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-on-surface">
                                            Kunjungan Studi & Informasi
                                            Perusahaan
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Informasi dan agenda kunjungan
                                        </p>
                                    </div>

                                    {topic ===
                                        "Kunjungan Studi & Informasi Perusahaan" && (
                                        <Check
                                            size={16}
                                            className="text-violet-600 shrink-0"
                                        />
                                    )}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Pesan */}
                    <div>
                        <label className="block text-xs font-semibold text-on-surface mb-2">
                            Pesan untuk Tim Gerai
                        </label>

                        <div className="relative">
                            <textarea
                                rows={4}
                                value={inquiryNote}
                                onChange={(e) => setInquiryNote(e.target.value)}
                                placeholder="Tuliskan pertanyaan, kebutuhan, atau informasi tambahan Anda di sini..."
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

                            <div className="absolute bottom-3 right-3 pointer-events-none">
                                <MessageSquareText
                                    size={15}
                                    className="text-muted-foreground/50"
                                />
                            </div>
                        </div>

                        <p className="text-[11px] text-muted-foreground mt-1.5">
                            Sampaikan detail agar tim kami dapat membantu dengan
                            lebih tepat.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-bold border border-outline-variant/50 cursor-pointer"
                    >
                        Salin Pesan
                    </button>
                    <a
                        href={`https://wa.me/628112345678?text=${encodeURIComponent(fullMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                            onNotify("Membuka WhatsApp Halo FreshMart...")
                        }
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-bold text-center flex items-center justify-center gap-1.5"
                    >
                        <Send className="w-4.25 h-4.25" />
                        <span>Chat WhatsApp</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
