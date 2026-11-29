import {
    Clock,
    Map as MapIcon,
    MapPin,
    MessageCircle,
    Phone,
    Star,
} from "lucide-react";
import { useMemo, useState } from "react";
import { BRANCHES } from "../data/freshmartData";
import { Branch, Language } from "../types";
import { Head } from "@inertiajs/react";

interface StoresPageProps {
    language: Language;
    activeBranch: Branch;
    onSelectBranch: (branch: Branch) => void;
    onOpenInquiryModal: () => void;
}

export function StoresPage({
    language,
    activeBranch,
    onSelectBranch,
    onOpenInquiryModal,
}: StoresPageProps) {
    const [selectedCity, setSelectedCity] = useState<string>("Semua");

    const cities = [
        "Semua",
        ...Array.from(new Set(BRANCHES.map((b) => b.city))),
    ];

    const filteredBranches = useMemo(() => {
        if (selectedCity === "Semua") return BRANCHES;
        return BRANCHES.filter((b) => b.city === selectedCity);
    }, [selectedCity]);

    return (
        <>
            <Head title="Location" />

            <div className="w-full py-10 bg-background">
                <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg space-y-8">
                    {/* Header */}
                    <div className="bg-surface-container-low rounded-3xl p-6 md:p-8 border border-outline-variant/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                {language === "id"
                                    ? "Jaringan Gerai Swalayan"
                                    : "Store Network"}
                            </span>
                            <h1 className="text-2xl md:text-4xl font-extrabold text-on-surface mt-1">
                                {language === "id"
                                    ? "Lokasi Gerai FreshMart"
                                    : "FreshMart Store Locations"}
                            </h1>
                            <p className="text-sm text-on-surface-variant mt-2 max-w-xl">
                                Kunjungi gerai FreshMart terdekat untuk
                                merasakan pengalaman belanja keluarga yang
                                bersih, nyaman, dan penuh pilihan bahan pangan
                                segar setiap hari.
                            </p>
                        </div>

                        <div className="bg-surface-container-lowest rounded-2xl p-4 border border-primary/25 shadow-sm shrink-0">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                Gerai Pilihan Anda
                            </div>
                            <div className="text-sm font-extrabold text-on-surface mt-0.5">
                                {activeBranch.name}
                            </div>
                            <div className="text-xs text-outline mt-0.5">
                                {activeBranch.hours}
                            </div>
                        </div>
                    </div>

                    {/* City Filter */}
                    <div className="flex flex-wrap items-center gap-2">
                        {cities.map((city) => {
                            const active = selectedCity === city;
                            return (
                                <button
                                    key={city}
                                    type="button"
                                    onClick={() => setSelectedCity(city)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                        active
                                            ? "bg-primary text-on-primary shadow-sm"
                                            : "bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant hover:text-primary"
                                    }`}
                                >
                                    {city}
                                </button>
                            );
                        })}
                    </div>

                    {/* Branch Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredBranches.map((branch) => {
                            const isSelected = branch.id === activeBranch.id;
                            return (
                                <div
                                    key={branch.id}
                                    className={`rounded-2xl p-6 border transition-all flex flex-col justify-between bg-surface-container-lowest ${
                                        isSelected
                                            ? "border-primary ring-2 ring-primary/15 shadow-lg"
                                            : "border-outline-variant/30 shadow-sm hover:shadow-md"
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <div>
                                                <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                                                    {branch.city}
                                                </span>
                                                <h3 className="text-lg font-extrabold text-on-surface mt-0.5">
                                                    {branch.name}
                                                </h3>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs font-bold text-on-surface bg-surface-container-low px-2.5 py-1 rounded-lg shrink-0 tabular-nums">
                                                <Star className="w-4 h-4 text-tertiary-container fill-current" />
                                                <span>{branch.rating}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-xs text-on-surface-variant mb-4">
                                            <div className="flex items-start gap-2">
                                                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                <span>{branch.address}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-primary shrink-0" />
                                                <span>
                                                    Buka Setiap Hari:{" "}
                                                    {branch.hours}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Phone className="w-4 h-4 text-primary shrink-0" />
                                                <span>
                                                    {branch.phone} · WA{" "}
                                                    {branch.whatsapp}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapIcon className="w-4 h-4 text-primary shrink-0" />
                                                <span>
                                                    Area Layanan:{" "}
                                                    {branch.serviceArea}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-[11px] text-outline border-t border-outline-variant/20 pt-3 mb-5">
                                            <span className="font-semibold text-on-surface">
                                                Fasilitas Gerai:{" "}
                                            </span>
                                            {branch.facilities.join(" · ")}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onSelectBranch(branch)
                                            }
                                            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                                isSelected
                                                    ? "bg-secondary-container text-on-secondary-fixed-variant"
                                                    : "bg-primary text-on-primary hover:bg-primary-container"
                                            }`}
                                        >
                                            {isSelected
                                                ? "Gerai Dipilih"
                                                : "Tandai sebagai Gerai Utama"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                onSelectBranch(branch);
                                                onOpenInquiryModal();
                                            }}
                                            aria-label={`Hubungi ${branch.name}`}
                                            className="w-10 h-10 rounded-xl bg-[#25D366]/15 text-[#128C7E] hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                                        >
                                            <MessageCircle className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
}
