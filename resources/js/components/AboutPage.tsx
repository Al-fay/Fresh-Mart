import { useGSAP } from "@gsap/react";
import { Head } from "@inertiajs/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowRight,
    Building2,
    CheckCircle2,
    HeartHandshake,
    Leaf,
    ShieldCheck,
    Snowflake,
    Sprout,
    Sunrise,
    Wheat,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { HERO_BANNER_URL } from "../data/freshmartData";
import { Language, PageId } from "../types";
import { SafeImage } from "./SafeImage";

interface AboutPageProps {
    language: Language;
    onNavigate: (page: PageId) => void;
    onNotify: (msg: string) => void;
    branchesCount: number;
}

type FormErrors = { name?: string; commodity?: string; phone?: string };

// Daftarkan plugin hanya di browser (aman untuk Inertia SSR)
if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
}

// {count} akan diganti dengan jumlah cabang dari database
const copy = {
    id: {
        badge: "Profil Perusahaan • Sejak 2004",
        story: "Berawal dari sebuah toko bahan pangan keluarga di Sleman, Yogyakarta pada tahun 2004, FreshMart tumbuh menjadi jaringan swalayan modern dengan {count} cabang di Yogyakarta dan Jawa Tengah. Kami memadukan standar rantai dingin higienis, sertifikasi Halal MUI & BPOM, serta kemitraan langsung dengan 500+ petani dan pelaku UMKM lokal.",
        imgAlt: "Suasana Gerai FreshMart Swalayan",
        cert: "Tersertifikasi Halal MUI & BPOM",
        stats: [
            { key: "founded", value: "2004", label: "Tahun Berdiri" },
            { key: "branches", value: 0, label: "Cabang Aktif" },
            { key: "partners", value: 500, label: "Petani & UMKM" },
            { key: "harvest", value: "04.00", label: "Jam Panen Subuh" },
        ],
        qualityBadge: "Tata Kelola Mutu",
        qualityTitle: "Dari Lereng Merapi ke Meja Makan dalam 6 Jam",
        steps: [
            {
                num: "01",
                title: "Panen Subuh Terjadwal",
                desc: "Sayuran dan buah dipetik pukul 04.00 WIB oleh kelompok tani binaan di Kopeng, Kaliurang, dan Temanggung saat kadar air alami masih optimal.",
            },
            {
                num: "02",
                title: "Sortir & Rantai Dingin 4°C",
                desc: "Setiap komoditas melalui pencucian higienis bebas residu pestisida, uji mutu QC, lalu didistribusikan dengan truk berpendingin ke tiap cabang.",
            },
            {
                num: "03",
                title: "Rak Segar & Garansi 24 Jam",
                desc: "Produk tiba di rak toko sebelum pukul 07.30 WIB. Bila pelanggan menemukan produk kurang segar, kami ganti baru dalam 24 jam tanpa syarat rumit.",
            },
        ],
        partnerBadge: "Gerakan Petani Berdaya",
        partnerTitle: "Bermitra sebagai Pemasok Tani atau UMKM Lokal",
        partnerDesc:
            "FreshMart membuka kemitraan bagi kelompok tani, peternak, nelayan, dan UMKM olahan pangan di DIY & Jawa Tengah dengan pembayaran tunai cepat serta pendampingan sertifikasi BPOM & Halal MUI. Produk mitra berpeluang masuk ke {count} cabang FreshMart.",
        benefits: [
            "Pembelian langsung tanpa perantara tengkulak dengan kontrak harga adil",
            "Pelatihan pengemasan higienis dan pencatatan standar retail modern",
            "Akses distribusi langsung ke {count} gerai swalayan FreshMart",
        ],
        seeStores: "Lihat Jaringan {count} Cabang FreshMart",
        formTitle: "Formulir Pengajuan Mitra Pemasok",
        formDesc:
            "Tim pengadaan lokal kami akan menghubungi Anda untuk jadwal kurasi produk.",
        name: "Nama Kelompok Tani / UMKM",
        namePh: "Contoh: Kelompok Tani Makmur Kopeng",
        commodity: "Komoditas Utama",
        commodityPh: "Contoh: Sayur Organik / Madu",
        region: "Asal Daerah",
        regionPh: "Contoh: Sleman / Temanggung",
        optional: "opsional",
        phone: "Nomor WhatsApp Aktif",
        phoneHint: "Tim kami menghubungi lewat WhatsApp.",
        submit: "Kirim Pengajuan Mitra",
        errName: "Nama kelompok tani / UMKM wajib diisi.",
        errCommodity: "Komoditas utama wajib diisi.",
        errPhone: "Nomor WhatsApp wajib diisi.",
        errPhoneFormat:
            "Gunakan nomor Indonesia yang valid, contoh 081234567890.",
        successTitle: "Pengajuan Kemitraan Terkirim",
        successDesc:
            "Terima kasih telah mengajukan kemitraan bersama FreshMart Nusantara. Tim kami akan menghubungi Anda via WhatsApp maksimal 2 hari kerja.",
        again: "Ajukan Produk Lain",
        notify: (name: string) =>
            `Pendaftaran mitra "${name}" diterima. Tim Pengadaan FreshMart akan menghubungi dalam 2 hari kerja.`,
    },
    en: {
        badge: "Company Profile • Since 2004",
        story: "Starting as a small family grocery in Sleman, Yogyakarta in 2004, FreshMart has grown into a modern supermarket network with {count} branches across Yogyakarta and Central Java. We combine hygienic cold-chain standards, Halal MUI & BPOM certification, and direct partnerships with 500+ local farmers and small businesses.",
        imgAlt: "Inside a FreshMart Supermarket store",
        cert: "Halal MUI & BPOM Certified",
        stats: [
            { key: "founded", value: "2004", label: "Year Founded" },
            { key: "branches", value: 0, label: "Active Branches" },
            { key: "partners", value: 500, label: "Farmers & SMEs" },
            { key: "harvest", value: "04.00", label: "Dawn Harvest Time" },
        ],
        qualityBadge: "Quality Management",
        qualityTitle: "From the Slopes of Merapi to Your Table in 6 Hours",
        steps: [
            {
                num: "01",
                title: "Scheduled Dawn Harvest",
                desc: "Vegetables and fruit are picked at 04:00 WIB by partner farmer groups in Kopeng, Kaliurang, and Temanggung while natural moisture is at its best.",
            },
            {
                num: "02",
                title: "Sorting & 4°C Cold Chain",
                desc: "Every commodity goes through hygienic, residue-free washing and QC checks, then ships to each branch in refrigerated trucks.",
            },
            {
                num: "03",
                title: "Fresh Shelves & 24-Hour Guarantee",
                desc: "Products reach store shelves before 07:30 WIB. If a customer finds an item less than fresh, we replace it within 24 hours, no hassle.",
            },
        ],
        partnerBadge: "Empowered Farmers Movement",
        partnerTitle: "Partner With Us as a Local Farm or SME Supplier",
        partnerDesc:
            "FreshMart welcomes farmer groups, livestock breeders, fishers, and processed-food SMEs in DIY & Central Java with fast cash payment and support for BPOM & Halal MUI certification. Partner products can reach our {count} FreshMart branches.",
        benefits: [
            "Direct purchasing without middlemen, with fair-price contracts",
            "Training in hygienic packaging and modern retail record-keeping",
            "Direct distribution access to {count} FreshMart stores",
        ],
        seeStores: "View the {count} Branch FreshMart Network",
        formTitle: "Supplier Partnership Application",
        formDesc:
            "Our local procurement team will contact you to schedule a product review.",
        name: "Farmer Group / SME Name",
        namePh: "e.g. Makmur Kopeng Farmers Group",
        commodity: "Main Commodity",
        commodityPh: "e.g. Organic Vegetables / Honey",
        region: "Region",
        regionPh: "e.g. Sleman / Temanggung",
        optional: "optional",
        phone: "Active WhatsApp Number",
        phoneHint: "Our team will reach you via WhatsApp.",
        submit: "Submit Partnership Application",
        errName: "Farmer group / SME name is required.",
        errCommodity: "Main commodity is required.",
        errPhone: "WhatsApp number is required.",
        errPhoneFormat: "Use a valid Indonesian number, e.g. 081234567890.",
        successTitle: "Partnership Application Sent",
        successDesc:
            "Thank you for applying to partner with FreshMart Nusantara. Our team will contact you via WhatsApp within 2 business days.",
        again: "Submit Another Product",
        notify: (name: string) =>
            `Partner application "${name}" received. The FreshMart Procurement team will contact you within 2 business days.`,
    },
} as const;

const stepIcons = [Sunrise, Snowflake, ShieldCheck];

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const inputBase =
    "w-full min-h-11 px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border text-sm text-on-surface placeholder:text-on-surface-variant/60 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30";

export function AboutPage({
    language,
    onNavigate,
    onNotify,
    branchesCount,
}: AboutPageProps) {
    const t = copy[language === "id" ? "id" : "en"];

    // Ganti placeholder {count} dengan jumlah cabang dari database
    const fill = (s: string) => s.replaceAll("{count}", String(branchesCount));

    const [partnerName, setPartnerName] = useState("");
    const [commodity, setCommodity] = useState("");
    const [region, setRegion] = useState("");
    const [phone, setPhone] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});

    const rootRef = useRef<HTMLDivElement>(null);
    const successRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (submitted) successRef.current?.focus();
    }, [submitted]);

    const validate = (): FormErrors => {
        const next: FormErrors = {};
        if (!partnerName.trim()) next.name = t.errName;
        if (!commodity.trim()) next.commodity = t.errCommodity;

        const clean = phone.replace(/[\s-]/g, "");
        if (!clean) next.phone = t.errPhone;
        else if (!/^(\+62|62|0)8\d{7,12}$/.test(clean))
            next.phone = t.errPhoneFormat;

        return next;
    };

    const SHEET_URL =
        "https://script.google.com/macros/s/AKfycbw1wrAdmx6oRy5efZ09tbiN-pHUtmR2wisNnYmrnfiqAY323IGYsNizXf5rycYxCxo/exec";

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
                    nama: partnerName.trim(),
                    komoditas: commodity.trim(),
                    daerah: region.trim(),
                    whatsapp: phone.replace(/[\s-]/g, ""),
                }),
            });
        } catch {
            onNotify("Gagal mengirim, coba lagi.");
            return;
        }

        setSubmitted(true);
        onNotify(t.notify(partnerName.trim()));
        setPartnerName("");
        setCommodity("");
        setRegion("");
        setPhone("");
    };

    const clearError = (key: keyof FormErrors) => {
        if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
    };

    // Stat cabang diambil dari database, dikenali lewat key (bukan label)
    const stats = t.stats.map((stat) =>
        stat.key === "branches" ? { ...stat, value: branchesCount } : stat,
    );

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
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
                        ".hero-media",
                        {
                            x: 48,
                            opacity: 0,
                            scale: 0.95,
                            duration: 1,
                            clearProps: "all",
                        },
                        0.2,
                    )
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
                        "-=0.6",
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
                                duration: 1.4,
                                ease: "power2.out",
                                onUpdate: () => {
                                    node.nodeValue = String(
                                        Math.round(state.value),
                                    );
                                },
                            },
                            0.7,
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
                    yPercent: -6,
                    ease: "none",
                    scrollTrigger: { ...heroScroll, scrub: 0.6 },
                });
                gsap.to(".hero-media", {
                    yPercent: -10,
                    ease: "none",
                    scrollTrigger: { ...heroScroll, scrub: 0.6 },
                });

                // 4) Parallax foto di dalam bingkainya (foto bergerak lebih lambat)
                gsap.fromTo(
                    ".parallax-img",
                    { yPercent: -8 },
                    {
                        yPercent: 8,
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".hero-media",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    },
                );

                // Kartu sertifikasi melayang halus
                gsap.to(".float-card", {
                    y: -8,
                    duration: 2.4,
                    ease: "sine.inOut",
                    yoyo: true,
                    repeat: -1,
                });

                // 5) Parallax ikon dekoratif di latar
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

                // 6) Garis alur mutu tergambar mengikuti scroll
                gsap.fromTo(
                    ".flow-line",
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".flow-section",
                            start: "top 70%",
                            end: "bottom 60%",
                            scrub: 0.6,
                        },
                    },
                );

                // 7) Reveal judul, langkah mutu, dan poin manfaat
                const reveals = gsap.utils.toArray<HTMLElement>(
                    ".reveal, .step-card, .benefit",
                );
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

                // 8) Section mitra: kiri dan kanan masuk dari sisi berlawanan
                const partnerTrigger = {
                    trigger: ".partner-section",
                    start: "top 75%",
                    once: true,
                };
                gsap.from(".slide-left", {
                    x: -56,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: partnerTrigger,
                });
                gsap.from(".slide-right", {
                    x: 56,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: partnerTrigger,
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

    // Panel sukses: animasi masuk
    useGSAP(
        () => {
            if (!submitted) return;
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".success-panel", {
                    scale: 0.92,
                    opacity: 0,
                    duration: 0.5,
                    ease: "back.out(1.6)",
                    clearProps: "all",
                });
                gsap.from(".success-icon", {
                    scale: 0,
                    rotation: -90,
                    duration: 0.6,
                    delay: 0.15,
                    ease: "back.out(2)",
                    clearProps: "all",
                });
            });
            return () => mm.revert();
        },
        { scope: rootRef, dependencies: [submitted], revertOnUpdate: true },
    );

    return (
        <>
            <Head title="About" />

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
                        className="bg-float absolute top-[34%] left-2 text-primary/10"
                    >
                        <Leaf className="w-28 h-28" />
                    </div>
                    <div
                        data-speed="0.8"
                        className="bg-float absolute top-[58%] right-3 text-secondary/15"
                    >
                        <Wheat className="w-32 h-32" />
                    </div>
                    <div
                        data-speed="0.35"
                        className="bg-float absolute top-[82%] left-6 text-primary/10"
                    >
                        <Sprout className="w-24 h-24" />
                    </div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-16">
                    {/* Story Hero */}
                    <section className="hero-section relative overflow-hidden bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary rounded-3xl p-6 md:p-12 shadow-xl">
                        <div
                            aria-hidden="true"
                            className="hero-blob-a pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-2xl"
                        />
                        <div
                            aria-hidden="true"
                            className="hero-blob-b pointer-events-none absolute -bottom-32 -left-16 w-72 h-72 rounded-full bg-secondary-container/20 blur-3xl"
                        />

                        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                            <div className="hero-content lg:col-span-7 space-y-5">
                                <span className="hero-item inline-flex items-center gap-2 bg-secondary-container text-on-secondary-fixed-variant px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                    <Building2
                                        className="w-3.5 h-3.5"
                                        aria-hidden="true"
                                    />
                                    {t.badge}
                                </span>
                                <h1 className="hero-item text-3xl md:text-5xl font-extrabold leading-tight text-balance">
                                    PT FreshMart Swalayan Nusantara
                                </h1>
                                <p className="hero-item text-base text-on-primary/90 leading-relaxed">
                                    {fill(t.story)}
                                </p>

                                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                                    {stats.map((stat) => (
                                        <div
                                            key={stat.key}
                                            className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4"
                                        >
                                            <dd className="text-2xl font-extrabold tabular-nums">
                                                {typeof stat.value ===
                                                "number" ? (
                                                    <span
                                                        data-count={stat.value}
                                                    >
                                                        {stat.value}
                                                    </span>
                                                ) : (
                                                    stat.value
                                                )}
                                            </dd>
                                            <dt className="text-xs text-on-primary/85 mt-1">
                                                {stat.label}
                                            </dt>
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            <div className="hero-media lg:col-span-5 relative">
                                <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden border border-white/25 shadow-2xl">
                                    {/* Lapisan foto lebih tinggi dari bingkai agar bisa bergeser */}
                                    <div className="parallax-img absolute inset-x-0 top-[-10%] h-[120%]">
                                        <SafeImage
                                            src={HERO_BANNER_URL}
                                            alt={t.imgAlt}
                                            className="w-full h-full object-cover"
                                            fallbackIcon="storefront"
                                        />
                                    </div>
                                </div>

                                <div className="float-card absolute -bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs flex items-center gap-3 bg-white text-on-surface rounded-2xl px-4 py-3 shadow-xl">
                                    <span className="w-10 h-10 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <ShieldCheck
                                            className="w-5 h-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="text-sm font-bold leading-snug">
                                        {t.cert}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Cold-Chain & Quality Workflow */}
                    <section className="flow-section space-y-8">
                        <div className="reveal max-w-2xl">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                {t.qualityBadge}
                            </span>
                            <h2 className="text-2xl md:text-4xl font-extrabold text-on-surface mt-1 text-balance">
                                {t.qualityTitle}
                            </h2>
                        </div>

                        <div className="relative">
                            {/* Garis penghubung antar langkah (hanya desktop) */}
                            <div
                                aria-hidden="true"
                                className="flow-line origin-left absolute left-[8%] right-[8%] top-12 h-0.5 rounded-full bg-linear-to-r from-primary/30 via-primary to-primary/30 hidden md:block"
                            />

                            <ol className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                                {t.steps.map((step, i) => {
                                    const Icon = stepIcons[i];
                                    return (
                                        <li
                                            key={step.num}
                                            className="step-card relative overflow-hidden bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-3"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="absolute -top-2 right-4 text-7xl font-extrabold text-primary/8 select-none tabular-nums"
                                            >
                                                {step.num}
                                            </span>
                                            <div className="relative w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-md">
                                                <Icon
                                                    className="w-6 h-6"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                            <h3 className="relative text-lg font-bold text-on-surface">
                                                <span className="sr-only">
                                                    {step.num}.{" "}
                                                </span>
                                                {step.title}
                                            </h3>
                                            <p className="relative text-sm text-on-surface-variant leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>
                    </section>

                    {/* Gerakan Petani Berdaya / Supplier Registration */}
                    <section className="partner-section grid grid-cols-1 lg:grid-cols-12 gap-8 bg-surface-container-low rounded-3xl border border-outline-variant/30 p-6 md:p-10">
                        <div className="slide-left lg:col-span-6 space-y-5">
                            <span className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-fixed-variant px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                <HeartHandshake
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                />
                                {t.partnerBadge}
                            </span>
                            <h2 className="text-2xl md:text-4xl font-extrabold text-on-surface text-balance">
                                {t.partnerTitle}
                            </h2>
                            <p className="text-base text-on-surface-variant leading-relaxed">
                                {fill(t.partnerDesc)}
                            </p>

                            <ul className="space-y-3 pt-1">
                                {t.benefits.map((benefit) => (
                                    <li
                                        key={benefit}
                                        className="benefit flex items-start gap-3 text-sm text-on-surface-variant"
                                    >
                                        <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                            <CheckCircle2
                                                className="w-4 h-4"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span>{fill(benefit)}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-2">
                                <button
                                    type="button"
                                    onClick={() => onNavigate("lokasi-toko")}
                                    className={`group inline-flex items-center gap-2 min-h-11 px-5 rounded-xl border border-primary/40 text-sm font-bold text-primary hover:bg-primary/10 transition-colors cursor-pointer ${focusRing}`}
                                >
                                    {fill(t.seeStores)}
                                    <ArrowRight
                                        className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>
                        </div>

                        <div className="slide-right lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 md:p-7 border border-outline-variant/30 shadow-lg">
                            <h3 className="text-xl font-extrabold text-on-surface mb-1">
                                {t.formTitle}
                            </h3>
                            <p className="text-sm text-on-surface-variant mb-6">
                                {t.formDesc}
                            </p>

                            {submitted ? (
                                <div
                                    ref={successRef}
                                    tabIndex={-1}
                                    role="status"
                                    aria-live="polite"
                                    className="success-panel bg-secondary-container/40 border border-primary/20 rounded-2xl p-6 text-center space-y-3 focus:outline-none"
                                >
                                    <CheckCircle2
                                        className="success-icon w-12 h-12 text-primary mx-auto"
                                        aria-hidden="true"
                                    />
                                    <h4 className="text-lg font-bold text-on-surface">
                                        {t.successTitle}
                                    </h4>
                                    <p className="text-sm text-on-surface-variant leading-relaxed">
                                        {t.successDesc}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSubmitted(false)}
                                        className={`min-h-11 px-5 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer ${focusRing}`}
                                    >
                                        {t.again}
                                    </button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    noValidate
                                    className="space-y-4"
                                >
                                    <div>
                                        <label
                                            htmlFor="partner-name"
                                            className="block text-sm font-semibold text-on-surface mb-1.5"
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
                                            id="partner-name"
                                            type="text"
                                            autoComplete="organization"
                                            required
                                            aria-required="true"
                                            aria-invalid={!!errors.name}
                                            aria-describedby={
                                                errors.name
                                                    ? "partner-name-error"
                                                    : undefined
                                            }
                                            value={partnerName}
                                            onChange={(e) => {
                                                setPartnerName(e.target.value);
                                                clearError("name");
                                            }}
                                            placeholder={t.namePh}
                                            className={`${inputBase} ${
                                                errors.name
                                                    ? "border-error"
                                                    : "border-outline-variant/60 focus:border-primary"
                                            }`}
                                        />
                                        {errors.name && (
                                            <p
                                                id="partner-name-error"
                                                role="alert"
                                                className="text-xs text-error mt-1.5"
                                            >
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label
                                                htmlFor="partner-commodity"
                                                className="block text-sm font-semibold text-on-surface mb-1.5"
                                            >
                                                {t.commodity}{" "}
                                                <span
                                                    className="text-error"
                                                    aria-hidden="true"
                                                >
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                id="partner-commodity"
                                                type="text"
                                                required
                                                aria-required="true"
                                                aria-invalid={
                                                    !!errors.commodity
                                                }
                                                aria-describedby={
                                                    errors.commodity
                                                        ? "partner-commodity-error"
                                                        : undefined
                                                }
                                                value={commodity}
                                                onChange={(e) => {
                                                    setCommodity(
                                                        e.target.value,
                                                    );
                                                    clearError("commodity");
                                                }}
                                                placeholder={t.commodityPh}
                                                className={`${inputBase} ${
                                                    errors.commodity
                                                        ? "border-error"
                                                        : "border-outline-variant/60 focus:border-primary"
                                                }`}
                                            />
                                            {errors.commodity && (
                                                <p
                                                    id="partner-commodity-error"
                                                    role="alert"
                                                    className="text-xs text-error mt-1.5"
                                                >
                                                    {errors.commodity}
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="partner-region"
                                                className="block text-sm font-semibold text-on-surface mb-1.5"
                                            >
                                                {t.region}{" "}
                                                <span className="text-xs font-normal text-on-surface-variant">
                                                    ({t.optional})
                                                </span>
                                            </label>
                                            <input
                                                id="partner-region"
                                                type="text"
                                                autoComplete="address-level2"
                                                value={region}
                                                onChange={(e) =>
                                                    setRegion(e.target.value)
                                                }
                                                placeholder={t.regionPh}
                                                className={`${inputBase} border-outline-variant/60 focus:border-primary`}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="partner-phone"
                                            className="block text-sm font-semibold text-on-surface mb-1.5"
                                        >
                                            {t.phone}{" "}
                                            <span
                                                className="text-error"
                                                aria-hidden="true"
                                            >
                                                *
                                            </span>
                                        </label>
                                        <input
                                            id="partner-phone"
                                            type="tel"
                                            inputMode="tel"
                                            autoComplete="tel"
                                            required
                                            aria-required="true"
                                            aria-invalid={!!errors.phone}
                                            aria-describedby={
                                                errors.phone
                                                    ? "partner-phone-error"
                                                    : "partner-phone-hint"
                                            }
                                            value={phone}
                                            onChange={(e) => {
                                                setPhone(e.target.value);
                                                clearError("phone");
                                            }}
                                            placeholder="08xx-xxxx-xxxx"
                                            className={`${inputBase} ${
                                                errors.phone
                                                    ? "border-error"
                                                    : "border-outline-variant/60 focus:border-primary"
                                            }`}
                                        />
                                        {errors.phone ? (
                                            <p
                                                id="partner-phone-error"
                                                role="alert"
                                                className="text-xs text-error mt-1.5"
                                            >
                                                {errors.phone}
                                            </p>
                                        ) : (
                                            <p
                                                id="partner-phone-hint"
                                                className="text-xs text-on-surface-variant mt-1.5"
                                            >
                                                {t.phoneHint}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        className={`w-full min-h-12 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer ${focusRing}`}
                                    >
                                        {t.submit}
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
