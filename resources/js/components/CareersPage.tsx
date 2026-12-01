import { Head, usePage } from "@inertiajs/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Apple,
    ArrowRight,
    Briefcase,
    Check,
    GraduationCap,
    HeartHandshake,
    Leaf,
    MapPin,
    Search,
    ShieldCheck,
    Sprout,
    Wheat,
    X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { JobOpening, Language } from "../types";

interface CareersPageProps {
    language: Language;
    onNotify: (msg: string) => void;
}

// Props yang dikirim HomeController lewat Inertia
type CareersProps = {
    jobOpenings: JobOpening[];
};

type FormErrors = { name?: string; phone?: string; email?: string };

const copy = {
    id: {
        all: "Semua",
        badge: "Karier & Peluang",
        title: "Bertumbuh Bersama Keluarga Besar FreshMart Swalayan",
        subtitle:
            "Kami membangun budaya kerja jujur, kolaboratif, dan penuh kepedulian terhadap mutu pangan serta kesejahteraan petani lokal. Tersedia program penuh waktu dan magang mahasiswa.",
        cta: "Lihat Lowongan",
        statOpenings: "Posisi dibuka",
        statDepts: "Departemen",
        valuesTitle: "Nilai yang Kami Pegang",
        valuesSub:
            "Budaya kerja yang membuat tim kami bertahan dan berkembang.",
        values: [
            {
                title: "Jujur & Transparan",
                desc: "Integritas dalam melayani pelanggan dan mitra.",
            },
            {
                title: "Kolaboratif",
                desc: "Bekerja sebagai satu keluarga lintas cabang.",
            },
            {
                title: "Peduli Mutu Pangan",
                desc: "Standar kesegaran dan keamanan produk yang konsisten.",
            },
            {
                title: "Mendukung Petani Lokal",
                desc: "Tumbuh bersama petani dan pemasok sekitar kita.",
            },
        ],
        listTitle: "Lowongan Terbuka",
        filterLabel: "Filter departemen",
        showing: (n: number) => `Menampilkan ${n} posisi`,
        empty: "Belum ada lowongan yang dibuka saat ini.",
        emptyHint: "Silakan cek kembali dalam beberapa waktu.",
        requirements: "Kualifikasi Utama",
        apply: "Lamar Posisi Ini",
        formBadge: "Formulir Lamaran Cepat",
        close: "Tutup",
        name: "Nama Lengkap",
        namePh: "Nama sesuai KTP",
        phone: "Nomor WhatsApp",
        phoneHint: "Kami menghubungi kandidat lewat WhatsApp.",
        email: "Email",
        optional: "opsional",
        note: "Pengalaman Singkat / Catatan",
        notePh: "Ceritakan pengalaman relevan Anda secara singkat...",
        cancel: "Batal",
        submit: "Kirim Lamaran",
        errName: "Nama lengkap wajib diisi.",
        errPhone: "Nomor WhatsApp wajib diisi.",
        errPhoneFormat:
            "Gunakan nomor Indonesia yang valid, contoh 081234567890.",
        errEmail: "Format email belum benar.",
        sent: (job: string, name: string) =>
            `Lamaran untuk posisi ${job} atas nama ${name} telah terkirim ke HR FreshMart.`,
    },
    en: {
        all: "All",
        badge: "Careers & Opportunities",
        title: "Grow Together with the FreshMart Supermarket Family",
        subtitle:
            "We build an honest, collaborative work culture that cares about food quality and the wellbeing of local farmers. Full-time roles and student internships are available.",
        cta: "View Openings",
        statOpenings: "Open positions",
        statDepts: "Departments",
        valuesTitle: "Values We Live By",
        valuesSub: "A culture that helps our team stay and grow.",
        values: [
            {
                title: "Honest & Transparent",
                desc: "Integrity toward customers and partners.",
            },
            {
                title: "Collaborative",
                desc: "One family working across every branch.",
            },
            {
                title: "Food Quality First",
                desc: "Consistent freshness and product safety standards.",
            },
            {
                title: "Backing Local Farmers",
                desc: "Growing together with nearby farmers and suppliers.",
            },
        ],
        listTitle: "Open Positions",
        filterLabel: "Filter by department",
        showing: (n: number) => `Showing ${n} position${n === 1 ? "" : "s"}`,
        empty: "There are no open positions right now.",
        emptyHint: "Please check back again soon.",
        requirements: "Key Requirements",
        apply: "Apply for This Role",
        formBadge: "Quick Application",
        close: "Close",
        name: "Full Name",
        namePh: "Name as on your ID",
        phone: "WhatsApp Number",
        phoneHint: "We contact candidates via WhatsApp.",
        email: "Email",
        optional: "optional",
        note: "Short Experience / Notes",
        notePh: "Briefly tell us about your relevant experience...",
        cancel: "Cancel",
        submit: "Submit Application",
        errName: "Full name is required.",
        errPhone: "WhatsApp number is required.",
        errPhoneFormat: "Use a valid Indonesian number, e.g. 081234567890.",
        errEmail: "Email format looks incorrect.",
        sent: (job: string, name: string) =>
            `Your application for ${job} as ${name} has been sent to FreshMart HR.`,
    },
} as const;

// Daftarkan plugin hanya di browser (aman untuk Inertia SSR)
if (typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const reduceMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const valueIcons = [ShieldCheck, HeartHandshake, GraduationCap, Sprout];

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const inputBase =
    "w-full min-h-11 px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border text-sm text-on-surface placeholder:text-on-surface-variant/60 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30";

export function CareersPage({ language, onNotify }: CareersPageProps) {
    const { jobOpenings } = usePage<CareersProps>().props;
    const t = copy[language === "id" ? "id" : "en"];

    const [selectedDept, setSelectedDept] = useState<string>("all");
    const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);
    const [applicantName, setApplicantName] = useState("");
    const [applicantPhone, setApplicantPhone] = useState("");
    const [applicantEmail, setApplicantEmail] = useState("");
    const [applicantNote, setApplicantNote] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});

    const listRef = useRef<HTMLElement>(null);
    const nameInputRef = useRef<HTMLInputElement>(null);
    const lastTriggerRef = useRef<HTMLElement | null>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const closingRef = useRef(false);

    const departments = useMemo(
        () => Array.from(new Set(jobOpenings.map((j) => j.department))),
        [jobOpenings],
    );

    const countByDept = useMemo(() => {
        const map: Record<string, number> = { all: jobOpenings.length };
        jobOpenings.forEach((j) => {
            map[j.department] = (map[j.department] ?? 0) + 1;
        });
        return map;
    }, [jobOpenings]);

    const filteredJobs =
        selectedDept === "all"
            ? jobOpenings
            : jobOpenings.filter((j) => j.department === selectedDept);

    const resetForm = () => {
        setApplicantName("");
        setApplicantPhone("");
        setApplicantEmail("");
        setApplicantNote("");
        setErrors({});
    };

    const closeModal = () => {
        setApplyingJob(null);
        resetForm();
        // Kembalikan fokus ke tombol yang membuka modal
        lastTriggerRef.current?.focus();
    };

    // Tutup modal dengan animasi keluar singkat
    const requestClose = () => {
        if (closingRef.current) return;
        if (reduceMotion() || !panelRef.current || !backdropRef.current) {
            closeModal();
            return;
        }
        closingRef.current = true;
        gsap.to(panelRef.current, {
            y: 32,
            scale: 0.97,
            opacity: 0,
            duration: 0.22,
            ease: "power2.in",
        });
        gsap.to(backdropRef.current, {
            opacity: 0,
            duration: 0.22,
            ease: "power1.in",
            onComplete: () => {
                closingRef.current = false;
                closeModal();
            },
        });
    };

    const openModal = (job: JobOpening, trigger: HTMLElement) => {
        lastTriggerRef.current = trigger;
        setApplyingJob(job);
    };

    // Modal: Esc untuk menutup, kunci scroll body, fokus ke input pertama
    useEffect(() => {
        if (!applyingJob) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") requestClose();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKeyDown);
        nameInputRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [applyingJob]);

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
                            stagger: 0.12,
                            clearProps: "all",
                        },
                        "-=0.5",
                    );

                // 2) Count-up angka statistik (ubah text node yang sama agar aman bagi React)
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

                // 3) Parallax hero: tiap layer bergerak dengan kecepatan berbeda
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
                    yPercent: -16,
                    ease: "none",
                    scrollTrigger: { ...heroScroll, scrub: 0.6 },
                });

                // 4) Parallax ikon dekoratif di latar halaman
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

                // 5) Reveal saat scroll: judul section dan kartu nilai
                const reveals = gsap.utils.toArray<HTMLElement>(
                    ".reveal, .value-card",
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

    // Kartu lowongan: reveal bertahap, diulang setiap filter berubah
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const cards = gsap.utils.toArray<HTMLElement>(".job-card");
                if (cards.length === 0) return;
                gsap.set(cards, { opacity: 0, y: 48 });
                ScrollTrigger.batch(cards, {
                    start: "top 92%",
                    once: true,
                    onEnter: (batch) =>
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.7,
                            stagger: 0.12,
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
            dependencies: [selectedDept, jobOpenings],
            revertOnUpdate: true,
        },
    );

    // Modal: animasi masuk
    useGSAP(
        () => {
            if (!applyingJob || reduceMotion()) return;
            gsap.from(backdropRef.current, {
                opacity: 0,
                duration: 0.25,
                ease: "power1.out",
                clearProps: "all",
            });
            gsap.from(panelRef.current, {
                y: 56,
                scale: 0.96,
                opacity: 0,
                duration: 0.45,
                ease: "power3.out",
                clearProps: "all",
            });
            gsap.from(".modal-field", {
                y: 14,
                opacity: 0,
                duration: 0.4,
                stagger: 0.06,
                delay: 0.15,
                ease: "power2.out",
                clearProps: "all",
            });
        },
        { scope: rootRef, dependencies: [applyingJob], revertOnUpdate: true },
    );

    const validate = (): FormErrors => {
        const next: FormErrors = {};
        if (!applicantName.trim()) next.name = t.errName;

        const phone = applicantPhone.replace(/[\s-]/g, "");
        if (!phone) next.phone = t.errPhone;
        else if (!/^(\+62|62|0)8\d{7,12}$/.test(phone))
            next.phone = t.errPhoneFormat;

        if (
            applicantEmail.trim() &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())
        )
            next.email = t.errEmail;

        return next;
    };

    const handleApply = (e: FormEvent) => {
        e.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        onNotify(t.sent(applyingJob?.title ?? "", applicantName.trim()));
        requestClose();
    };

    const scrollToList = () =>
        listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <>
            <Head title="Careers" />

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
                        className="bg-float absolute top-[18%] left-2 text-primary/10"
                    >
                        <Leaf className="w-28 h-28" />
                    </div>
                    <div
                        data-speed="0.8"
                        className="bg-float absolute top-[46%] right-3 text-secondary/15"
                    >
                        <Wheat className="w-32 h-32" />
                    </div>
                    <div
                        data-speed="0.35"
                        className="bg-float absolute top-[74%] left-6 text-primary/10"
                    >
                        <Apple className="w-24 h-24" />
                    </div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-14">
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
                                <span className="hero-item inline-flex items-center gap-2 bg-secondary-container text-on-secondary-fixed-variant px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                    <Briefcase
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
                                <button
                                    type="button"
                                    onClick={scrollToList}
                                    className={`hero-item group inline-flex items-center gap-2 min-h-11 px-6 rounded-xl bg-white text-primary text-sm font-bold shadow-md hover:shadow-lg transition-shadow cursor-pointer ${focusRing}`}
                                >
                                    {t.cta}
                                    <ArrowRight
                                        className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>

                            {/* Stat dari data nyata */}
                            <dl className="hero-stats grid grid-cols-2 gap-3 sm:gap-4 lg:min-w-72">
                                <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                    <dd
                                        className="text-3xl font-extrabold"
                                        data-count={jobOpenings.length}
                                    >
                                        {jobOpenings.length}
                                    </dd>
                                    <dt className="text-xs text-on-primary/85 mt-1">
                                        {t.statOpenings}
                                    </dt>
                                </div>
                                <div className="hero-stat rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 p-4">
                                    <dd
                                        className="text-3xl font-extrabold"
                                        data-count={departments.length}
                                    >
                                        {departments.length}
                                    </dd>
                                    <dt className="text-xs text-on-primary/85 mt-1">
                                        {t.statDepts}
                                    </dt>
                                </div>
                            </dl>
                        </div>
                    </section>

                    {/* Nilai perusahaan */}
                    <section
                        aria-labelledby="values-heading"
                        className="space-y-6"
                    >
                        <div className="reveal max-w-2xl">
                            <h2
                                id="values-heading"
                                className="text-2xl md:text-3xl font-extrabold text-on-surface"
                            >
                                {t.valuesTitle}
                            </h2>
                            <p className="text-sm text-on-surface-variant mt-2">
                                {t.valuesSub}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {t.values.map((v, i) => {
                                const Icon = valueIcons[i];
                                return (
                                    <div
                                        key={v.title}
                                        className="value-card bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 shadow-sm"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                            <Icon
                                                className="w-5 h-5"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <h3 className="text-base font-bold text-on-surface mb-1">
                                            {v.title}
                                        </h3>
                                        <p className="text-sm text-on-surface-variant leading-relaxed">
                                            {v.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Daftar lowongan */}
                    <section
                        ref={listRef}
                        aria-labelledby="jobs-heading"
                        className="space-y-6 scroll-mt-24"
                    >
                        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <h2
                                    id="jobs-heading"
                                    className="text-2xl md:text-3xl font-extrabold text-on-surface"
                                >
                                    {t.listTitle}
                                </h2>
                                <p
                                    className="text-sm text-on-surface-variant mt-1"
                                    aria-live="polite"
                                >
                                    {t.showing(filteredJobs.length)}
                                </p>
                            </div>

                            {/* Filter departemen */}
                            <div
                                role="group"
                                aria-label={t.filterLabel}
                                className="flex flex-wrap items-center gap-2"
                            >
                                {["all", ...departments].map((dept) => {
                                    const active = selectedDept === dept;
                                    return (
                                        <button
                                            key={dept}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() =>
                                                setSelectedDept(dept)
                                            }
                                            className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${focusRing} ${
                                                active
                                                    ? "bg-primary text-on-primary shadow-sm"
                                                    : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary hover:border-primary/40"
                                            }`}
                                        >
                                            {dept === "all" ? t.all : dept}
                                            <span
                                                className={`min-w-5 px-1.5 rounded-full text-xs font-bold text-center ${
                                                    active
                                                        ? "bg-white/20"
                                                        : "bg-surface-container text-on-surface-variant"
                                                }`}
                                            >
                                                {countByDept[dept]}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {filteredJobs.length === 0 ? (
                            <div className="bg-surface-container-lowest rounded-2xl border border-dashed border-outline-variant/60 p-12 text-center">
                                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                                    <Search
                                        className="w-6 h-6"
                                        aria-hidden="true"
                                    />
                                </div>
                                <p className="text-base font-semibold text-on-surface">
                                    {t.empty}
                                </p>
                                <p className="text-sm text-on-surface-variant mt-1">
                                    {t.emptyHint}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {filteredJobs.map((job) => (
                                    <article
                                        key={job.id}
                                        className="job-card group bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-6 shadow-sm flex flex-col justify-between gap-6 motion-safe:transition-[box-shadow,border-color,translate] motion-safe:duration-200 hover:shadow-lg hover:border-primary/30 motion-safe:hover:-translate-y-0.5"
                                    >
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                                                    {job.department}
                                                </span>
                                                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-xs font-semibold">
                                                    {job.type}
                                                </span>
                                            </div>

                                            <h3 className="text-xl font-extrabold text-on-surface mb-1.5">
                                                {job.title}
                                            </h3>
                                            <p className="flex items-center gap-1.5 text-sm text-on-surface-variant mb-3">
                                                <MapPin
                                                    className="w-4 h-4 shrink-0"
                                                    aria-hidden="true"
                                                />
                                                {job.location}
                                            </p>
                                            <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                                                {job.summary}
                                            </p>

                                            <div className="border-t border-outline-variant/20 pt-4">
                                                <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface mb-2.5">
                                                    {t.requirements}
                                                </h4>
                                                <ul className="space-y-2">
                                                    {job.requirements.map(
                                                        (req) => (
                                                            <li
                                                                key={req}
                                                                className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                                                            >
                                                                <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                                                    <Check
                                                                        className="w-3.5 h-3.5"
                                                                        aria-hidden="true"
                                                                    />
                                                                </span>
                                                                <span>
                                                                    {req}
                                                                </span>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={(e) =>
                                                openModal(job, e.currentTarget)
                                            }
                                            aria-label={`${t.apply}: ${job.title}`}
                                            className={`w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer ${focusRing}`}
                                        >
                                            {t.apply}
                                            <ArrowRight
                                                className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                {/* Application Modal */}
                {applyingJob && (
                    <div
                        ref={backdropRef}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
                        onMouseDown={(e) => {
                            if (e.target === e.currentTarget) requestClose();
                        }}
                    >
                        <div
                            ref={panelRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="apply-title"
                            className="bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl border border-outline-variant/30"
                        >
                            <div className="flex items-start justify-between gap-4 mb-5">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                        {t.formBadge}
                                    </span>
                                    <h3
                                        id="apply-title"
                                        className="text-xl font-extrabold text-on-surface mt-0.5"
                                    >
                                        {applyingJob.title}
                                    </h3>
                                    <p className="flex items-center gap-1.5 text-sm text-on-surface-variant mt-1">
                                        <MapPin
                                            className="w-4 h-4"
                                            aria-hidden="true"
                                        />
                                        {applyingJob.location}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={requestClose}
                                    aria-label={t.close}
                                    className={`w-11 h-11 shrink-0 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors cursor-pointer ${focusRing}`}
                                >
                                    <X className="w-5 h-5" aria-hidden="true" />
                                </button>
                            </div>

                            <form
                                onSubmit={handleApply}
                                noValidate
                                className="space-y-4"
                            >
                                {/* Nama */}
                                <div className="modal-field">
                                    <label
                                        htmlFor="applicant-name"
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
                                        ref={nameInputRef}
                                        id="applicant-name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        aria-required="true"
                                        aria-invalid={!!errors.name}
                                        aria-describedby={
                                            errors.name
                                                ? "name-error"
                                                : undefined
                                        }
                                        value={applicantName}
                                        onChange={(e) => {
                                            setApplicantName(e.target.value);
                                            if (errors.name)
                                                setErrors((p) => ({
                                                    ...p,
                                                    name: undefined,
                                                }));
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
                                            id="name-error"
                                            role="alert"
                                            className="text-xs text-error mt-1.5"
                                        >
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* WhatsApp */}
                                <div className="modal-field">
                                    <label
                                        htmlFor="applicant-phone"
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
                                        id="applicant-phone"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        required
                                        aria-required="true"
                                        aria-invalid={!!errors.phone}
                                        aria-describedby={
                                            errors.phone
                                                ? "phone-error"
                                                : "phone-hint"
                                        }
                                        value={applicantPhone}
                                        onChange={(e) => {
                                            setApplicantPhone(e.target.value);
                                            if (errors.phone)
                                                setErrors((p) => ({
                                                    ...p,
                                                    phone: undefined,
                                                }));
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
                                            id="phone-error"
                                            role="alert"
                                            className="text-xs text-error mt-1.5"
                                        >
                                            {errors.phone}
                                        </p>
                                    ) : (
                                        <p
                                            id="phone-hint"
                                            className="text-xs text-on-surface-variant mt-1.5"
                                        >
                                            {t.phoneHint}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}
                                <div className="modal-field">
                                    <label
                                        htmlFor="applicant-email"
                                        className="block text-sm font-semibold text-on-surface mb-1.5"
                                    >
                                        {t.email}{" "}
                                        <span className="text-xs font-normal text-on-surface-variant">
                                            ({t.optional})
                                        </span>
                                    </label>
                                    <input
                                        id="applicant-email"
                                        type="email"
                                        autoComplete="email"
                                        aria-invalid={!!errors.email}
                                        aria-describedby={
                                            errors.email
                                                ? "email-error"
                                                : undefined
                                        }
                                        value={applicantEmail}
                                        onChange={(e) => {
                                            setApplicantEmail(e.target.value);
                                            if (errors.email)
                                                setErrors((p) => ({
                                                    ...p,
                                                    email: undefined,
                                                }));
                                        }}
                                        placeholder="nama@email.com"
                                        className={`${inputBase} ${
                                            errors.email
                                                ? "border-error"
                                                : "border-outline-variant/60 focus:border-primary"
                                        }`}
                                    />
                                    {errors.email && (
                                        <p
                                            id="email-error"
                                            role="alert"
                                            className="text-xs text-error mt-1.5"
                                        >
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Catatan */}
                                <div className="modal-field">
                                    <label
                                        htmlFor="applicant-note"
                                        className="block text-sm font-semibold text-on-surface mb-1.5"
                                    >
                                        {t.note}{" "}
                                        <span className="text-xs font-normal text-on-surface-variant">
                                            ({t.optional})
                                        </span>
                                    </label>
                                    <textarea
                                        id="applicant-note"
                                        rows={3}
                                        value={applicantNote}
                                        onChange={(e) =>
                                            setApplicantNote(e.target.value)
                                        }
                                        placeholder={t.notePh}
                                        className={`${inputBase} border-outline-variant/60 focus:border-primary resize-none`}
                                    />
                                </div>

                                <div className="modal-field flex items-center gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={requestClose}
                                        className={`flex-1 min-h-11 rounded-xl border border-outline-variant text-sm font-bold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer ${focusRing}`}
                                    >
                                        {t.cancel}
                                    </button>
                                    <button
                                        type="submit"
                                        className={`flex-1 min-h-11 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer ${focusRing}`}
                                    >
                                        {t.submit}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
