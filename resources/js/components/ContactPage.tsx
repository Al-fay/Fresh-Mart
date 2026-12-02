import { useGSAP } from "@gsap/react";
import { Head } from "@inertiajs/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronDown,
    Headset,
    Mail,
    MapPin,
    MessageCircle,
    PhoneCall,
} from "lucide-react";
import {
    FormEvent,
    KeyboardEvent as ReactKeyboardEvent,
    useEffect,
    useRef,
    useState,
} from "react";
import { Language } from "../types";

interface ContactPageProps {
    language: Language;
    onNotify: (msg: string) => void;
    onOpenInquiryModal: () => void;
}

type FormErrors = { name?: string; email?: string; message?: string };

// Daftarkan plugin hanya di browser (aman untuk Inertia SSR)
if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const reduceMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TOPICS = [
    {
        id: "info",
        id_: "Informasi Produk & Gerai",
        en: "Product & Store Information",
    },
    {
        id: "partner",
        id_: "Kerjasama Kemitraan Petani / UMKM",
        en: "Farmer / SME Partnership",
    },
    {
        id: "claim",
        id_: "Klaim Garansi Kesegaran",
        en: "Freshness Guarantee Claim",
    },
    {
        id: "feedback",
        id_: "Masukan Layanan Cabang",
        en: "Branch Service Feedback",
    },
] as const;

const FAQS = {
    id: [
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
    ],
    en: [
        {
            q: "How does the 100% Fresh 24-Hour Guarantee work at FreshMart?",
            a: "If you find wilted vegetables, bruised fruit, or any product in poor condition after shopping at our stores, simply show your receipt and a photo of the product to customer service within 24 hours and we will replace it with a fresh one.",
        },
        {
            q: "What time do FreshMart stores open every day?",
            a: "Most FreshMart Supermarket branches are open daily from 07:00 or 08:00 WIB until 22:00 WIB, including national holidays, with shelves stocked with dawn-harvest produce from early morning.",
        },
        {
            q: "Are all meat and bakery products at FreshMart Halal certified?",
            a: "Yes. All beef, probiotic chicken, and seafood counters, as well as products from the FreshMart In-Store Bakery, are Halal MUI certified and closely monitored under BPOM food safety standards.",
        },
    ],
} as const;

const copy = {
    id: {
        badge: "Layanan Pelanggan 24 Jam",
        title: "Hubungi Halo FreshMart",
        subtitle:
            "Butuh informasi gerai, kemitraan petani & UMKM, atau klaim garansi kesegaran 24 jam? Tim kami siap melayani setiap hari.",
        online: "Aktif 24 Jam",
        statHours: "Jam layanan call center",
        statChannels: "Saluran kontak",
        statReply: "Respons maksimal",
        replyValue: "1×24 jam",
        callTitle: "Call Center Bebas Pulsa",
        waTitle: "WhatsApp Layanan Pelanggan",
        waAction: "Hubungi Tim Gerai Sekarang",
        mailTitle: "Email & Kantor Pusat",
        active24: "Aktif 24 Jam",
        formTitle: "Kirim Pesan atau Saran",
        formDesc:
            "Kami merespons seluruh pertanyaan pelanggan maupun mitra maksimal dalam 1x24 jam.",
        name: "Nama Lengkap",
        namePh: "Nama Anda",
        email: "Email",
        topic: "Topik",
        message: "Pesan",
        messagePh:
            "Tuliskan pertanyaan, saran, atau informasi kemitraan Anda...",
        messageHint:
            "Sampaikan pesan secara detail agar kami dapat membantu Anda.",
        submit: "Kirim Pesan ke Halo FreshMart",
        errName: "Nama lengkap wajib diisi.",
        errEmail: "Format email belum benar.",
        errEmailReq: "Email wajib diisi.",
        errMessage: "Pesan wajib diisi.",
        sentTitle: "Pesan Anda Telah Dicatat",
        sentDesc:
            "Tim Layanan Pelanggan 24 Jam FreshMart akan merespons maksimal dalam 1x24 jam.",
        again: "Kirim Pesan Lain",
        faqTitle: "Pertanyaan yang Sering Diajukan",
        faqDesc: "Temukan jawaban dari pertanyaan yang sering disampaikan.",
        notify: (name: string, topic: string) =>
            `Terima kasih ${name}. Pesan Anda (${topic}) telah dicatat oleh tim Layanan Pelanggan 24 Jam FreshMart.`,
    },
    en: {
        badge: "24-Hour Customer Care",
        title: "Contact FreshMart Care",
        subtitle:
            "Need store information, farmer & SME partnerships, or a 24-hour freshness guarantee claim? Our team is ready to help every day.",
        online: "Open 24 Hours",
        statHours: "Hours of call center service",
        statChannels: "Contact channels",
        statReply: "Maximum response",
        replyValue: "1×24 hours",
        callTitle: "Toll-Free Call Center",
        waTitle: "Customer Care WhatsApp",
        waAction: "Contact Store Team Now",
        mailTitle: "Email & Head Office",
        active24: "Open 24 Hours",
        formTitle: "Send a Message or Suggestion",
        formDesc:
            "We respond to all customer and partner questions within 1x24 hours at most.",
        name: "Full Name",
        namePh: "Your name",
        email: "Email",
        optional: "optional",
        topic: "Topic",
        message: "Message",
        messagePh: "Write your question, suggestion, or partnership details...",
        messageHint: "Please be detailed so we can help you better.",
        submit: "Send Message to FreshMart Care",
        errName: "Full name is required.",
        errEmail: "Email format looks incorrect.",
        errEmailReq: "Email is required.",
        errMessage: "Message is required.",
        sentTitle: "Your Message Has Been Recorded",
        sentDesc:
            "The FreshMart 24-Hour Customer Care team will respond within 1x24 hours at most.",
        again: "Send Another Message",
        faqTitle: "Frequently Asked Questions",
        faqDesc: "Find answers to the questions we hear most often.",
        notify: (name: string, topic: string) =>
            `Thank you ${name}. Your message (${topic}) has been recorded by the FreshMart 24-Hour Customer Care team.`,
    },
} as const;

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const inputBase =
    "w-full min-h-12 px-4 rounded-xl bg-surface-container-lowest border text-sm text-on-surface placeholder:text-on-surface-variant/60 transition-colors hover:border-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/10";

export function ContactPage({
    language,
    onNotify,
    onOpenInquiryModal,
}: ContactPageProps) {
    const lang = language === "id" ? "id" : "en";
    const t = copy[lang];
    const faqs = FAQS[lang];

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [topicId, setTopicId] = useState<string>(TOPICS[0].id);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [sent, setSent] = useState(false);
    const [openFaq, setOpenFaq] = useState<number>(0);
    const [topicOpen, setTopicOpen] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const topicWrapRef = useRef<HTMLDivElement>(null);
    const topicTriggerRef = useRef<HTMLButtonElement>(null);
    const topicListRef = useRef<HTMLDivElement>(null);
    const sentRef = useRef<HTMLDivElement>(null);
    const faqFirstRun = useRef(true);

    const topicLabel = (tp: (typeof TOPICS)[number]) =>
        lang === "id" ? tp.id_ : tp.en;
    const currentTopic = TOPICS.find((x) => x.id === topicId) ?? TOPICS[0];

    // Tutup dropdown: klik di luar atau tombol Esc
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                topicWrapRef.current &&
                !topicWrapRef.current.contains(event.target as Node)
            ) {
                setTopicOpen(false);
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setTopicOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Saat dropdown terbuka, fokus ke opsi terpilih
    useEffect(() => {
        if (!topicOpen) return;
        topicListRef.current
            ?.querySelector<HTMLButtonElement>('[aria-selected="true"]')
            ?.focus();
    }, [topicOpen]);

    // Pindahkan fokus ke pesan sukses
    useEffect(() => {
        if (sent) sentRef.current?.focus();
    }, [sent]);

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
            topicTriggerRef.current?.focus();
        }
    };

    const selectTopic = (id: string) => {
        setTopicId(id);
        setTopicOpen(false);
        topicTriggerRef.current?.focus();
    };

    const validate = (): FormErrors => {
        const next: FormErrors = {};
        if (!name.trim()) next.name = t.errName;
        if (!email.trim()) next.email = t.errEmailReq;
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
            next.email = t.errEmail;
        if (!message.trim()) next.message = t.errMessage;
        return next;
    };

    const SHEET_URL =
        "https://script.google.com/macros/s/AKfycbxo34cS58nWa2P8DZ7wkkOf8lupDY1o5hiPzbvc87E5N6vgyBNuGc_EbAIuVhMLBn_ncA/exec";

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        try {
            await fetch(SHEET_URL, {
                method: "POST",
                mode: "no-cors",
                body: new URLSearchParams({
                    nama: name.trim(),
                    email: email.trim(),
                    topik: topicLabel(currentTopic),
                    pesan: message.trim(),
                }),
            });
        } catch {
            onNotify("Gagal mengirim, coba lagi.");
            return;
        }

        onNotify(t.notify(name.trim(), topicLabel(currentTopic)));
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
    };

    const clearError = (key: keyof FormErrors) => {
        if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
    };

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

                // Titik status "aktif" berdenyut
                gsap.to(".pulse-dot", {
                    scale: 1.8,
                    opacity: 0.25,
                    duration: 1.1,
                    ease: "sine.out",
                    repeat: -1,
                });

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

                // 5) Reveal kartu kontak
                const reveals =
                    gsap.utils.toArray<HTMLElement>(".channel-card");
                gsap.set(reveals, { opacity: 0, y: 40 });
                ScrollTrigger.batch(reveals, {
                    start: "top 90%",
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

                // 6) Form dari kiri, FAQ dari kanan
                const split = {
                    trigger: ".split-section",
                    start: "top 78%",
                    once: true,
                };
                gsap.from(".slide-left", {
                    x: -56,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: split,
                });
                gsap.from(".slide-right", {
                    x: 56,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: split,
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

    // FAQ accordion: tinggi dianimasikan GSAP. React tidak menyentuh style panel
    // sehingga animasi tutup/buka tidak ditimpa saat render ulang.
    useGSAP(
        () => {
            const panels = gsap.utils.toArray<HTMLElement>(".faq-panel");
            const instant = faqFirstRun.current || reduceMotion();
            panels.forEach((panel, i) => {
                const open = i === openFaq;
                const vars = {
                    height: open ? "auto" : 0,
                    autoAlpha: open ? 1 : 0,
                };
                if (instant) {
                    gsap.set(panel, vars);
                } else {
                    gsap.to(panel, {
                        ...vars,
                        duration: 0.35,
                        ease: "power2.out",
                        overwrite: true,
                    });
                }
            });
            faqFirstRun.current = false;
        },
        { scope: rootRef, dependencies: [openFaq] },
    );

    // Dropdown topik: animasi buka
    useGSAP(
        () => {
            if (!topicOpen || reduceMotion() || !topicListRef.current) return;
            gsap.from(topicListRef.current, {
                y: -8,
                opacity: 0,
                duration: 0.2,
                ease: "power2.out",
                clearProps: "all",
            });
            gsap.from(
                topicListRef.current.querySelectorAll('[role="option"]'),
                {
                    y: -6,
                    opacity: 0,
                    duration: 0.2,
                    stagger: 0.04,
                    delay: 0.04,
                    ease: "power2.out",
                    clearProps: "all",
                },
            );
        },
        { scope: rootRef, dependencies: [topicOpen], revertOnUpdate: true },
    );

    // Panel sukses: animasi masuk
    useGSAP(
        () => {
            if (!sent || reduceMotion()) return;
            gsap.from(".sent-panel", {
                scale: 0.92,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(1.6)",
                clearProps: "all",
            });
            gsap.from(".sent-icon", {
                scale: 0,
                rotation: -90,
                duration: 0.6,
                delay: 0.15,
                ease: "back.out(2)",
                clearProps: "all",
            });
        },
        { scope: rootRef, dependencies: [sent], revertOnUpdate: true },
    );

    return (
        <>
            <Head title="Contact" />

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
                        className="bg-float absolute top-[32%] left-2 text-primary/10"
                    >
                        <Headset className="w-28 h-28" />
                    </div>
                    <div
                        data-speed="0.8"
                        className="bg-float absolute top-[58%] right-3 text-secondary/15"
                    >
                        <MessageCircle className="w-32 h-32" />
                    </div>
                    <div
                        data-speed="0.35"
                        className="bg-float absolute top-[82%] left-6 text-primary/10"
                    >
                        <Mail className="w-24 h-24" />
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
                                <div className="hero-item flex flex-wrap items-center gap-3">
                                    <span className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-fixed-variant px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                        <Headset
                                            className="w-3.5 h-3.5"
                                            aria-hidden="true"
                                        />
                                        {t.badge}
                                    </span>
                                    <span className="inline-flex items-center gap-2 bg-white/15 border border-white/25 px-3 py-1.5 rounded-full text-xs font-semibold">
                                        <span
                                            className="relative flex w-2.5 h-2.5"
                                            aria-hidden="true"
                                        >
                                            <span className="pulse-dot absolute inset-0 rounded-full bg-emerald-300" />
                                            <span className="relative w-2.5 h-2.5 rounded-full bg-emerald-300" />
                                        </span>
                                        {t.online}
                                    </span>
                                </div>
                                <h1 className="hero-item text-3xl md:text-5xl font-extrabold leading-tight text-balance">
                                    {t.title}
                                </h1>
                                <p className="hero-item text-base text-on-primary/90 leading-relaxed max-w-xl">
                                    {t.subtitle}
                                </p>
                            </div>

                            <dl className="hero-stats grid grid-cols-3 gap-3 sm:gap-4 lg:min-w-96">
                                <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                    <dd
                                        className="text-3xl font-extrabold tabular-nums"
                                        data-count={24}
                                    >
                                        24
                                    </dd>
                                    <dt className="text-xs text-on-primary/85 mt-1">
                                        {t.statHours}
                                    </dt>
                                </div>
                                <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                    <dd
                                        className="text-3xl font-extrabold tabular-nums"
                                        data-count={3}
                                    >
                                        3
                                    </dd>
                                    <dt className="text-xs text-on-primary/85 mt-1">
                                        {t.statChannels}
                                    </dt>
                                </div>
                                <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                    <dd className="text-xl sm:text-2xl font-extrabold leading-9">
                                        {t.replyValue}
                                    </dd>
                                    <dt className="text-xs text-on-primary/85 mt-1">
                                        {t.statReply}
                                    </dt>
                                </div>
                            </dl>
                        </div>
                    </section>

                    {/* Contact Channels */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <article className="channel-card group bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-3 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-200 hover:shadow-lg hover:border-primary/30 motion-safe:hover:-translate-y-0.5">
                            <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
                                <PhoneCall
                                    className="w-6 h-6"
                                    aria-hidden="true"
                                />
                            </div>
                            <h2 className="text-base font-bold text-on-surface">
                                {t.callTitle}
                            </h2>
                            <a
                                href="tel:0800137374"
                                className={`block text-xl font-extrabold text-primary hover:underline rounded ${focusRing}`}
                            >
                                0800-1-FRESH
                            </a>
                            <p className="text-sm text-on-surface-variant">
                                <a
                                    href="tel:0274889123"
                                    className={`hover:underline rounded ${focusRing}`}
                                >
                                    (0274) 889-123
                                </a>{" "}
                                · {t.active24}
                            </p>
                        </article>

                        <article className="channel-card group bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-3 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-200 hover:shadow-lg hover:border-primary/30 motion-safe:hover:-translate-y-0.5">
                            <div className="w-12 h-12 rounded-xl bg-[#25D366]/15 text-[#0f766e] flex items-center justify-center">
                                <MessageCircle
                                    className="w-6 h-6"
                                    aria-hidden="true"
                                />
                            </div>
                            <h2 className="text-base font-bold text-on-surface">
                                {t.waTitle}
                            </h2>
                            <p className="text-xl font-extrabold text-primary tabular-nums">
                                +62 811-2345-678
                            </p>
                            <button
                                type="button"
                                onClick={onOpenInquiryModal}
                                className={`group/btn inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-primary hover:underline cursor-pointer rounded ${focusRing}`}
                            >
                                {t.waAction}
                                <ArrowRight
                                    className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/btn:translate-x-1"
                                    aria-hidden="true"
                                />
                            </button>
                        </article>

                        <article className="channel-card group bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-3 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-200 hover:shadow-lg hover:border-primary/30 motion-safe:hover:-translate-y-0.5">
                            <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
                                <Mail className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <h2 className="text-base font-bold text-on-surface">
                                {t.mailTitle}
                            </h2>
                            <a
                                href="mailto:cs@freshmart.co.id"
                                className={`block text-xl font-extrabold text-primary hover:underline rounded break-all ${focusRing}`}
                            >
                                cs@freshmart.co.id
                            </a>
                            <p className="flex items-start gap-1.5 text-sm text-on-surface-variant">
                                <MapPin
                                    className="w-4 h-4 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                />
                                Jl. Kaliurang Km 8.5, Sleman, Yogyakarta
                            </p>
                        </article>
                    </section>

                    {/* Form & FAQ */}
                    <section className="split-section grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {/* Contact Form */}
                        <div className="slide-left relative z-10 lg:col-span-6 bg-surface-container-lowest rounded-3xl p-5 sm:p-6 md:p-8 border border-outline-variant/30 shadow-lg">
                            <div className="mb-6">
                                <h2 className="text-2xl font-extrabold text-on-surface mb-2">
                                    {t.formTitle}
                                </h2>
                                <p className="text-sm text-on-surface-variant leading-relaxed">
                                    {t.formDesc}
                                </p>
                            </div>

                            {sent ? (
                                <div
                                    ref={sentRef}
                                    tabIndex={-1}
                                    role="status"
                                    aria-live="polite"
                                    className="sent-panel bg-secondary-container/40 border border-primary/20 rounded-2xl p-6 text-center space-y-3 focus:outline-none"
                                >
                                    <CheckCircle2
                                        className="sent-icon w-12 h-12 text-primary mx-auto"
                                        aria-hidden="true"
                                    />
                                    <h3 className="text-lg font-bold text-on-surface">
                                        {t.sentTitle}
                                    </h3>
                                    <p className="text-sm text-on-surface-variant leading-relaxed">
                                        {t.sentDesc}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSent(false)}
                                        className={`min-h-11 px-5 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer ${focusRing}`}
                                    >
                                        {t.again}
                                    </button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    noValidate
                                    className="space-y-5"
                                >
                                    {/* Nama */}
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="block text-sm font-semibold text-on-surface mb-2"
                                        >
                                            {t.name}{" "}
                                            <span
                                                className="text-error"
                                                aria-hidden="true"
                                            >
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            autoComplete="name"
                                            required
                                            aria-required="true"
                                            aria-invalid={!!errors.name}
                                            aria-describedby={
                                                errors.name
                                                    ? "contact-name-error"
                                                    : undefined
                                            }
                                            value={name}
                                            onChange={(e) => {
                                                setName(e.target.value);
                                                clearError("name");
                                            }}
                                            placeholder={t.namePh}
                                            className={`${inputBase} ${
                                                errors.name
                                                    ? "border-error"
                                                    : "border-outline-variant/50 focus:border-primary"
                                            }`}
                                        />
                                        {errors.name && (
                                            <p
                                                id="contact-name-error"
                                                role="alert"
                                                className="text-xs text-error mt-1.5"
                                            >
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email & Topik */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label
                                                htmlFor="contact-email"
                                                className="block text-sm font-semibold text-on-surface mb-2"
                                            >
                                                {t.email}{" "}
                                                <span
                                                    className="text-error"
                                                    aria-hidden="true"
                                                >
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                required
                                                aria-required="true"
                                                autoComplete="email"
                                                aria-invalid={!!errors.email}
                                                aria-describedby={
                                                    errors.email
                                                        ? "contact-email-error"
                                                        : undefined
                                                }
                                                value={email}
                                                onChange={(e) => {
                                                    setEmail(e.target.value);
                                                    clearError("email");
                                                }}
                                                placeholder="email@anda.com"
                                                className={`${inputBase} ${
                                                    errors.email
                                                        ? "border-error"
                                                        : "border-outline-variant/50 focus:border-primary"
                                                }`}
                                            />
                                            {errors.email && (
                                                <p
                                                    id="contact-email-error"
                                                    role="alert"
                                                    className="text-xs text-error mt-1.5"
                                                >
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        {/* Topik: dropdown kustom dengan pola listbox */}
                                        <div
                                            className="relative"
                                            ref={topicWrapRef}
                                        >
                                            <span
                                                id="contact-topic-label"
                                                className="block text-sm font-semibold text-on-surface mb-2"
                                            >
                                                {t.topic}
                                            </span>
                                            <button
                                                ref={topicTriggerRef}
                                                type="button"
                                                onClick={() =>
                                                    setTopicOpen((p) => !p)
                                                }
                                                onKeyDown={(e) => {
                                                    if (e.key === "ArrowDown") {
                                                        e.preventDefault();
                                                        setTopicOpen(true);
                                                    }
                                                }}
                                                aria-haspopup="listbox"
                                                aria-expanded={topicOpen}
                                                aria-labelledby="contact-topic-label contact-topic-value"
                                                className={`flex items-center justify-between gap-3 w-full min-h-12 px-4 rounded-xl bg-surface-container-lowest border text-sm text-on-surface transition-colors cursor-pointer ${focusRing} ${
                                                    topicOpen
                                                        ? "border-primary ring-4 ring-primary/10"
                                                        : "border-outline-variant/50 hover:border-primary/40"
                                                }`}
                                            >
                                                <span
                                                    id="contact-topic-value"
                                                    className="truncate text-left font-medium"
                                                >
                                                    {topicLabel(currentTopic)}
                                                </span>
                                                <ChevronDown
                                                    size={18}
                                                    aria-hidden="true"
                                                    className={`shrink-0 text-on-surface-variant transition-transform duration-200 ${
                                                        topicOpen
                                                            ? "rotate-180 text-primary"
                                                            : ""
                                                    }`}
                                                />
                                            </button>

                                            {topicOpen && (
                                                <div
                                                    ref={topicListRef}
                                                    role="listbox"
                                                    aria-labelledby="contact-topic-label"
                                                    onKeyDown={
                                                        handleListKeyDown
                                                    }
                                                    className="absolute z-50 top-full left-0 right-0 mt-2 p-1.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 shadow-2xl"
                                                >
                                                    {TOPICS.map((item) => {
                                                        const active =
                                                            item.id === topicId;
                                                        return (
                                                            <button
                                                                key={item.id}
                                                                type="button"
                                                                role="option"
                                                                aria-selected={
                                                                    active
                                                                }
                                                                onClick={() =>
                                                                    selectTopic(
                                                                        item.id,
                                                                    )
                                                                }
                                                                className={`flex items-center justify-between gap-2 w-full min-h-11 px-3 py-2.5 rounded-lg text-left text-sm transition-colors cursor-pointer ${focusRing} ${
                                                                    active
                                                                        ? "bg-primary/10 text-primary font-semibold"
                                                                        : "text-on-surface hover:bg-surface-container-low"
                                                                }`}
                                                            >
                                                                <span>
                                                                    {topicLabel(
                                                                        item,
                                                                    )}
                                                                </span>
                                                                {active && (
                                                                    <Check
                                                                        size={
                                                                            16
                                                                        }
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

                                    {/* Pesan */}
                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="block text-sm font-semibold text-on-surface mb-2"
                                        >
                                            {t.message}{" "}
                                            <span
                                                className="text-error"
                                                aria-hidden="true"
                                            >
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            rows={4}
                                            required
                                            aria-required="true"
                                            aria-invalid={!!errors.message}
                                            aria-describedby={
                                                errors.message
                                                    ? "contact-message-error"
                                                    : "contact-message-hint"
                                            }
                                            value={message}
                                            onChange={(e) => {
                                                setMessage(e.target.value);
                                                clearError("message");
                                            }}
                                            placeholder={t.messagePh}
                                            className={`${inputBase} py-3 leading-relaxed resize-y ${
                                                errors.message
                                                    ? "border-error"
                                                    : "border-outline-variant/50 focus:border-primary"
                                            }`}
                                        />
                                        {errors.message ? (
                                            <p
                                                id="contact-message-error"
                                                role="alert"
                                                className="text-xs text-error mt-1.5"
                                            >
                                                {errors.message}
                                            </p>
                                        ) : (
                                            <p
                                                id="contact-message-hint"
                                                className="text-xs text-on-surface-variant mt-1.5"
                                            >
                                                {t.messageHint}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        className={`w-full min-h-12 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container hover:shadow-lg hover:shadow-primary/20 motion-safe:active:scale-[0.98] transition-[background-color,box-shadow] cursor-pointer ${focusRing}`}
                                    >
                                        {t.submit}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* FAQ */}
                        <div className="slide-right lg:col-span-6 space-y-4">
                            <div className="mb-2">
                                <h2 className="text-2xl font-extrabold text-on-surface mb-2">
                                    {t.faqTitle}
                                </h2>
                                <p className="text-sm text-on-surface-variant">
                                    {t.faqDesc}
                                </p>
                            </div>

                            {faqs.map((item, idx) => {
                                const isOpen = openFaq === idx;
                                return (
                                    <div
                                        key={item.q}
                                        className={`bg-surface-container-lowest rounded-2xl border overflow-hidden transition-[border-color,box-shadow] duration-200 ${
                                            isOpen
                                                ? "border-primary/40 shadow-md"
                                                : "border-outline-variant/30 hover:border-outline-variant/60 hover:shadow-sm"
                                        }`}
                                    >
                                        <h3>
                                            <button
                                                id={`faq-btn-${idx}`}
                                                type="button"
                                                aria-expanded={isOpen}
                                                aria-controls={`faq-panel-${idx}`}
                                                onClick={() =>
                                                    setOpenFaq(
                                                        isOpen ? -1 : idx,
                                                    )
                                                }
                                                className={`w-full min-h-14 px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-on-surface hover:bg-surface-container-low/50 transition-colors cursor-pointer ${focusRing} focus-visible:-outline-offset-2`}
                                            >
                                                <span className="leading-relaxed">
                                                    {item.q}
                                                </span>
                                                <ChevronDown
                                                    aria-hidden="true"
                                                    className={`w-5 h-5 shrink-0 text-primary transition-transform duration-300 ${
                                                        isOpen
                                                            ? "rotate-180"
                                                            : ""
                                                    }`}
                                                />
                                            </button>
                                        </h3>
                                        <div
                                            id={`faq-panel-${idx}`}
                                            role="region"
                                            aria-labelledby={`faq-btn-${idx}`}
                                            aria-hidden={!isOpen}
                                            className="faq-panel overflow-hidden"
                                        >
                                            <div className="px-5 pb-5 pt-3 text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/20">
                                                {item.a}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
