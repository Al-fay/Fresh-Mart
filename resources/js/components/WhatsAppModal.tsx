import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
    Building2,
    Check,
    Copy,
    Handshake,
    MessageCircle,
    PackageCheck,
    Send,
    ShieldCheck,
    X,
} from "lucide-react";
import {
    KeyboardEvent as ReactKeyboardEvent,
    useEffect,
    useId,
    useRef,
    useState,
} from "react";
import { Branch, Language } from "../types";

interface WhatsAppModalProps {
    isOpen: boolean;
    onClose: () => void;
    activeBranch: Branch;
    onNotify: (msg: string) => void;
    language?: Language;
}

if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP);
}

const reduceMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FALLBACK_WA = "628112345678";

const toWaNumber = (raw: string): string => {
    const digits = raw.replace(/\D/g, "");
    if (!digits) return FALLBACK_WA;
    if (digits.startsWith("62")) return digits;
    if (digits.startsWith("0")) return `62${digits.slice(1)}`;
    return digits.length >= 9 ? digits : FALLBACK_WA;
};

const TOPICS = [
    {
        id: "stock",
        Icon: PackageCheck,
        id_: "Informasi Ketersediaan Stok Gerai",
        en: "Store Stock Availability",
        descId: "Cek produk dan ketersediaan barang",
        descEn: "Check products and item availability",
    },
    {
        id: "partner",
        Icon: Handshake,
        id_: "Pengajuan Kemitraan Petani & UMKM",
        en: "Farmer & SME Partnership Application",
        descId: "Bergabung sebagai mitra pemasok",
        descEn: "Join as a supplier partner",
    },
    {
        id: "claim",
        Icon: ShieldCheck,
        id_: "Klaim Garansi Kesegaran 24 Jam",
        en: "24-Hour Freshness Guarantee Claim",
        descId: "Pengaduan kualitas produk",
        descEn: "Product quality complaint",
    },
    {
        id: "visit",
        Icon: Building2,
        id_: "Kunjungan Studi & Informasi Perusahaan",
        en: "Study Visit & Company Information",
        descId: "Informasi dan agenda kunjungan",
        descEn: "Visit information and schedule",
    },
] as const;

const copy = {
    id: {
        title: "Hubungi Layanan Gerai FreshMart",
        close: "Tutup",
        topicLegend: "Keperluan Anda",
        noteLabel: "Pesan untuk Tim Gerai",
        notePh: "Tuliskan pertanyaan, kebutuhan, atau informasi tambahan Anda di sini...",
        noteHint:
            "Sampaikan detail agar tim kami dapat membantu dengan lebih tepat.",
        defaultNote:
            "Halo tim FreshMart, saya ingin menanyakan ketersediaan produk segar hari ini serta jam operasional gerai.",
        preview: "Pratinjau pesan WhatsApp",
        copy: "Salin Pesan",
        copied: "Tersalin",
        chat: "Chat WhatsApp",
        chatNote: "Membuka WhatsApp Halo FreshMart...",
        copyOk: "Pesan pertanyaan berhasil disalin! Siap ditempel ke WhatsApp gerai.",
        copyFail: "Nomor WhatsApp gerai: ",
        greeting: (b: string) => `Halo Layanan Pelanggan ${b},`,
        topicWord: "Topik",
        thanks: "Terima kasih.",
    },
    en: {
        title: "Contact FreshMart Store Service",
        close: "Close",
        topicLegend: "What do you need?",
        noteLabel: "Message for the Store Team",
        notePh: "Write your question, needs, or any extra information here...",
        noteHint: "Share details so our team can help you more precisely.",
        defaultNote:
            "Hello FreshMart team, I would like to ask about today's fresh product availability and the store's opening hours.",
        preview: "WhatsApp message preview",
        copy: "Copy Message",
        copied: "Copied",
        chat: "Chat on WhatsApp",
        chatNote: "Opening FreshMart WhatsApp...",
        copyOk: "Message copied! Ready to paste into the store's WhatsApp.",
        copyFail: "Store WhatsApp number: ",
        greeting: (b: string) => `Hello ${b} Customer Service,`,
        topicWord: "Topic",
        thanks: "Thank you.",
    },
} as const;

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function WhatsAppModal({
    isOpen,
    onClose,
    activeBranch,
    onNotify,
    language = "id",
}: WhatsAppModalProps) {
    const lang = language === "id" ? "id" : "en";
    const t = copy[lang];
    const uid = useId();

    const [topicId, setTopicId] = useState<string>(TOPICS[0].id);
    // null = belum diedit pengguna, sehingga mengikuti bahasa aktif
    const [inquiryNote, setInquiryNote] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const backdropRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const lastFocusedRef = useRef<HTMLElement | null>(null);
    const closingRef = useRef(false);

    const requestClose = () => {
        if (closingRef.current) return;

        const panel = panelRef.current;
        const backdrop = backdropRef.current;

        if (reduceMotion() || !panel || !backdrop) {
            onClose();
            return;
        }

        closingRef.current = true;

        gsap.killTweensOf([panel, backdrop]);

        gsap.timeline({
            onComplete: () => {
                closingRef.current = false;
                onClose();
            },
        })
            .to(
                panel,
                {
                    y: 24,
                    scale: 0.98,
                    autoAlpha: 0,
                    duration: 0.2,
                    ease: "power2.in",
                },
                0,
            )
            .to(
                backdrop,
                {
                    autoAlpha: 0,
                    duration: 0.2,
                    ease: "power1.in",
                },
                0,
            );
    };

    // Fokus, kunci scroll, tombol Esc, dan kembalikan fokus saat modal ditutup
    useEffect(() => {
        if (!isOpen) return;

        lastFocusedRef.current = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") requestClose();
        };
        document.addEventListener("keydown", onKeyDown);

        panelRef.current
            ?.querySelector<HTMLInputElement>('input[type="radio"]:checked')
            ?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
            lastFocusedRef.current?.focus();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    useGSAP(
        () => {
            if (!isOpen || reduceMotion()) return;

            const panel = panelRef.current;
            const backdrop = backdropRef.current;

            if (!panel || !backdrop) return;

            const fields = panel.querySelectorAll(".wa-field");

            gsap.set(backdrop, {
                autoAlpha: 0,
            });

            gsap.set(panel, {
                y: 24,
                scale: 0.98,
                autoAlpha: 0,
                force3D: true,
            });

            const tl = gsap.timeline();

            tl.to(backdrop, {
                autoAlpha: 1,
                duration: 0.2,
                ease: "power1.out",
            });

            tl.to(
                panel,
                {
                    y: 0,
                    scale: 1,
                    autoAlpha: 1,
                    duration: 0.35,
                    ease: "power3.out",
                    force3D: true,
                },
                0,
            );

            tl.from(
                fields,
                {
                    y: 8,
                    autoAlpha: 0,
                    duration: 0.25,
                    stagger: 0.04,
                    ease: "power2.out",
                    clearProps: "transform,opacity,visibility",
                },
                0.12,
            );
        },
        {
            dependencies: [isOpen],
            revertOnUpdate: true,
        },
    );

    if (!isOpen) return null;

    const currentTopic = TOPICS.find((x) => x.id === topicId) ?? TOPICS[0];
    const note = inquiryNote ?? t.defaultNote;
    const topicLabel = lang === "id" ? currentTopic.id_ : currentTopic.en;

    const fullMessage = `${t.greeting(activeBranch.name)}\n${t.topicWord}: ${topicLabel}\n\n${note}\n\n${t.thanks}`;
    const waNumber = toWaNumber(activeBranch.whatsapp);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(fullMessage);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
            onNotify(t.copyOk);
        } catch {
            onNotify(t.copyFail + activeBranch.whatsapp);
        }
    };

    // Jebakan fokus: Tab berputar di dalam dialog
    const handlePanelKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "Tab") return;
        const items = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), textarea, input[type="radio"]:checked',
            ),
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
        }
    };

    return (
        <div
            ref={backdropRef}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) requestClose();
            }}
        >
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${uid}-title`}
                onKeyDown={handlePanelKeyDown}
                className="bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-outline-variant/30"
            >
                {/* Header */}
                <div className="relative overflow-hidden bg-linear-to-br from-[#0f766e] to-[#128C7E] text-white p-6">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-12 w-44 h-44 rounded-full bg-white/10 blur-2xl"
                    />
                    <div className="relative flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                                <MessageCircle
                                    className="w-6 h-6"
                                    aria-hidden="true"
                                />
                            </div>
                            <div className="min-w-0">
                                <h2
                                    id={`${uid}-title`}
                                    className="text-lg font-extrabold leading-tight"
                                >
                                    {t.title}
                                </h2>
                                <p className="text-sm text-white/90 mt-0.5 truncate">
                                    {activeBranch.name} ·{" "}
                                    {activeBranch.whatsapp}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={requestClose}
                            aria-label={t.close}
                            className="w-11 h-11 shrink-0 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <X className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-5">
                    {/* Keperluan: radio group (navigasi panah bawaan browser) */}
                    <fieldset className="wa-field">
                        <legend className="text-sm font-semibold text-on-surface mb-2">
                            {t.topicLegend}
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {TOPICS.map((item) => {
                                const checked = item.id === topicId;
                                return (
                                    <label
                                        key={item.id}
                                        className={`relative flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                                            checked
                                                ? "border-primary bg-primary/8 ring-2 ring-primary/15"
                                                : "border-outline-variant/50 hover:border-primary/40 hover:bg-surface-container-low"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name={`${uid}-topic`}
                                            value={item.id}
                                            checked={checked}
                                            onChange={() => setTopicId(item.id)}
                                            className="sr-only"
                                        />
                                        <span
                                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                                checked
                                                    ? "bg-primary text-on-primary"
                                                    : "bg-primary/10 text-primary"
                                            }`}
                                        >
                                            <item.Icon
                                                size={18}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="flex-1 min-w-0">
                                            <span className="block text-sm font-semibold text-on-surface leading-snug">
                                                {lang === "id"
                                                    ? item.id_
                                                    : item.en}
                                            </span>
                                            <span className="block text-xs text-on-surface-variant mt-0.5">
                                                {lang === "id"
                                                    ? item.descId
                                                    : item.descEn}
                                            </span>
                                        </span>
                                        {checked && (
                                            <Check
                                                size={16}
                                                className="text-primary shrink-0 mt-0.5"
                                                aria-hidden="true"
                                            />
                                        )}
                                    </label>
                                );
                            })}
                        </div>
                    </fieldset>

                    {/* Pesan */}
                    <div className="wa-field">
                        <label
                            htmlFor={`${uid}-note`}
                            className="block text-sm font-semibold text-on-surface mb-2"
                        >
                            {t.noteLabel}
                        </label>
                        <textarea
                            id={`${uid}-note`}
                            rows={4}
                            value={note}
                            onChange={(e) => setInquiryNote(e.target.value)}
                            placeholder={t.notePh}
                            aria-describedby={`${uid}-hint`}
                            className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface placeholder:text-on-surface-variant/60 leading-relaxed resize-y transition-colors hover:border-primary/40 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                        />
                        <p
                            id={`${uid}-hint`}
                            className="text-xs text-on-surface-variant mt-1.5"
                        >
                            {t.noteHint}
                        </p>
                    </div>

                    {/* Pratinjau gelembung WhatsApp */}
                    <div className="wa-field">
                        <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                            {t.preview}
                        </p>
                        <div className="rounded-2xl rounded-tl-sm bg-[#d9fdd3] text-[#111b21] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words border border-[#c3ecbc] max-h-40 overflow-y-auto">
                            {fullMessage}
                        </div>
                    </div>

                    {/* Aksi */}
                    <div className="wa-field flex flex-col sm:flex-row items-stretch gap-2 pt-1">
                        <button
                            type="button"
                            onClick={handleCopy}
                            aria-live="polite"
                            className={`flex-1 min-h-12 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-bold border border-outline-variant/50 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${focusRing}`}
                        >
                            {copied ? (
                                <Check
                                    className="w-4.5 h-4.5 text-primary"
                                    aria-hidden="true"
                                />
                            ) : (
                                <Copy
                                    className="w-4.5 h-4.5"
                                    aria-hidden="true"
                                />
                            )}
                            {copied ? t.copied : t.copy}
                        </button>
                        <a
                            href={`https://wa.me/${waNumber}?text=${encodeURIComponent(fullMessage)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => onNotify(t.chatNote)}
                            className={`flex-1 min-h-12 px-4 rounded-xl bg-[#0f766e] hover:bg-[#115e59] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-colors ${focusRing}`}
                        >
                            <Send className="w-4.5 h-4.5" aria-hidden="true" />
                            <span>{t.chat}</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
