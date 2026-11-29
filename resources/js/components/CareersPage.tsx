import { Check, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { JOB_OPENINGS } from "../data/freshmartData";
import { JobOpening, Language } from "../types";
import { Head } from "@inertiajs/react";

interface CareersPageProps {
    language: Language;
    onNotify: (msg: string) => void;
}

export function CareersPage({ language, onNotify }: CareersPageProps) {
    const [selectedDept, setSelectedDept] = useState<string>("Semua");
    const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);
    const [applicantName, setApplicantName] = useState("");
    const [applicantPhone, setApplicantPhone] = useState("");
    const [applicantEmail, setApplicantEmail] = useState("");
    const [applicantNote, setApplicantNote] = useState("");

    const departments = [
        "Semua",
        ...Array.from(new Set(JOB_OPENINGS.map((j) => j.department))),
    ];

    const filteredJobs =
        selectedDept === "Semua"
            ? JOB_OPENINGS
            : JOB_OPENINGS.filter((j) => j.department === selectedDept);

    const handleApply = (e: FormEvent) => {
        e.preventDefault();
        if (!applicantName.trim() || !applicantPhone.trim()) {
            onNotify("Mohon isi nama lengkap dan nomor WhatsApp aktif Anda.");
            return;
        }
        onNotify(
            `Lamaran untuk posisi ${applyingJob?.title} atas nama ${applicantName} telah terkirim ke HR FreshMart.`,
        );
        setApplyingJob(null);
        setApplicantName("");
        setApplicantPhone("");
        setApplicantEmail("");
        setApplicantNote("");
    };

    return (
        <>
            <Head title="Carrers" />

            <div className="w-full py-10 bg-background">
                <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-10">
                    {/* Hero Banner */}
                    <div className="bg-linear-to-br from-primary via-primary-container to-secondary text-on-primary rounded-3xl p-8 md:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="max-w-2xl space-y-3">
                            <span className="inline-block bg-secondary-container text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                {language === "id"
                                    ? "Karier & Peluang"
                                    : "Careers & Opportunities"}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
                                Bertumbuh Bersama Keluarga Besar FreshMart
                                Swalayan
                            </h1>
                            <p className="text-sm text-white/90 leading-relaxed">
                                Kami membangun budaya kerja jujur, kolaboratif,
                                dan penuh kepedulian terhadap mutu pangan serta
                                kesejahteraan petani lokal. Tersedia program
                                penuh waktu dan magang mahasiswa.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 shrink-0">
                            {[
                                { label: "Karyawan Aktif", val: "420+" },
                                { label: "Program Magang", val: "Terbuka" },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center"
                                >
                                    <div className="text-xl font-extrabold">
                                        {item.val}
                                    </div>
                                    <div className="text-[11px] text-white/80">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Department Filter */}
                    <div className="flex flex-wrap items-center gap-2">
                        {departments.map((dept) => (
                            <button
                                key={dept}
                                type="button"
                                onClick={() => setSelectedDept(dept)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                    selectedDept === dept
                                        ? "bg-primary text-on-primary shadow-sm"
                                        : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary"
                                }`}
                            >
                                {dept}
                            </button>
                        ))}
                    </div>

                    {/* Job Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredJobs.map((job) => (
                            <div
                                key={job.id}
                                className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-6 shadow-sm flex flex-col justify-between gap-5"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 text-xs text-primary font-bold mb-2">
                                        <span>{job.department}</span>
                                        <span>
                                            {job.type} · {job.location}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-extrabold text-on-surface mb-2">
                                        {job.title}
                                    </h3>
                                    <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                                        {job.summary}
                                    </p>
                                    <div className="space-y-1.5 border-t border-outline-variant/20 pt-3">
                                        <div className="text-[11px] font-bold text-on-surface">
                                            Kualifikasi Utama:
                                        </div>
                                        {job.requirements.map((req) => (
                                            <div
                                                key={req}
                                                className="flex items-start gap-2 text-xs text-outline"
                                            >
                                                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                <span>{req}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setApplyingJob(job)}
                                    className="w-full py-2.5 px-4 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-xs font-bold transition-colors cursor-pointer"
                                >
                                    Lamar Posisi Ini
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Application Modal */}
                {applyingJob && (
                    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
                        <div className="bg-surface-container-lowest rounded-3xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30">
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                        Formulir Lamaran Cepat
                                    </span>
                                    <h3 className="text-lg font-extrabold text-on-surface">
                                        {applyingJob.title}
                                    </h3>
                                    <p className="text-xs text-outline">
                                        {applyingJob.location}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setApplyingJob(null)}
                                    aria-label="Tutup"
                                    className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
                                >
                                    <X className="w-4.5 h-4.5" />
                                </button>
                            </div>

                            <form
                                onSubmit={handleApply}
                                className="space-y-3.5"
                            >
                                <div>
                                    <label className="block text-xs font-semibold text-on-surface mb-1">
                                        Nama Lengkap *
                                    </label>
                                    <input
                                        type="text"
                                        value={applicantName}
                                        onChange={(e) =>
                                            setApplicantName(e.target.value)
                                        }
                                        placeholder="Nama sesuai KTP"
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-on-surface mb-1">
                                        Nomor WhatsApp *
                                    </label>
                                    <input
                                        type="tel"
                                        value={applicantPhone}
                                        onChange={(e) =>
                                            setApplicantPhone(e.target.value)
                                        }
                                        placeholder="08xx-xxxx-xxxx"
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-on-surface mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={applicantEmail}
                                        onChange={(e) =>
                                            setApplicantEmail(e.target.value)
                                        }
                                        placeholder="nama@email.com"
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-on-surface mb-1">
                                        Pengalaman Singkat / Catatan
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={applicantNote}
                                        onChange={(e) =>
                                            setApplicantNote(e.target.value)
                                        }
                                        placeholder="Ceritakan pengalaman relevan Anda secara singkat..."
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low/50 border border-outline-variant/60 text-sm focus:outline-none focus:border-primary"
                                    />
                                </div>
                                <div className="flex items-center gap-2 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setApplyingJob(null)}
                                        className="flex-1 py-2.5 rounded-xl border border-outline-variant text-xs font-bold text-on-surface hover:bg-surface-container-low cursor-pointer"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container cursor-pointer"
                                    >
                                        Kirim Lamaran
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
