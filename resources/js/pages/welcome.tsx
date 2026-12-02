import { CheckCircle2 } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { AboutPage } from "./../components/AboutPage";
import { CareersPage } from "./../components/CareersPage";
import { CatalogPage } from "./../components/CatalogPage";
import { ContactPage } from "./../components/ContactPage";
import { Footer } from "./../components/Footer";
import { Header } from "./../components/Header";
import { HomePage } from "./../components/HomePage";
import { ProductModal } from "./../components/ProductModal";
import { StoresPage } from "./../components/StoresPage";
import { WhatsAppModal } from "./../components/WhatsAppModal";
import { Branch, CategoryId, Language, PageId, Product } from "./../types";

const BRANCH_STORAGE_KEY = "freshmart_branch_v1";

type AppProps = {
    branches: Branch[];
    branchesCount: number;
};

const scrollToTopInstant = () => {
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prev;
};

export default function App({ branches, branchesCount }: AppProps) {
    const getPageFromPath = (): PageId => {
        const path = window.location.pathname.replace(/\/$/, "");

        const routes: Record<string, PageId> = {
            "/": "home",
            "/tentang-kami": "tentang-kami",
            "/produk-kategori": "produk-kategori",
            "/lokasi-toko": "lokasi-toko",
            "/karier": "karier",
            "/kontak": "kontak",
        };

        return routes[path] || "home";
    };

    const [currentPage, setCurrentPage] = useState<PageId>(getPageFromPath);
    const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
    const [language, setLanguage] = useState<Language>("id");

    // Gerai aktif disimpan sebagai ID di localStorage, objeknya diambil dari data database
    const [activeBranchId, setActiveBranchId] = useState<string | null>(() => {
        try {
            return localStorage.getItem(BRANCH_STORAGE_KEY);
        } catch {
            return null;
        }
    });

    const activeBranch: Branch =
        branches.find((b) => b.id === activeBranchId) ?? branches[0];

    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(
        null,
    );
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    useLayoutEffect(() => {
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
    }, []);

    useLayoutEffect(() => {
        scrollToTopInstant();
    }, [currentPage]);

    useEffect(() => {
        if (!activeBranchId) return;
        try {
            localStorage.setItem(BRANCH_STORAGE_KEY, activeBranchId);
        } catch {
            // Ignore storage quota errors
        }
    }, [activeBranchId]);

    useEffect(() => {
        const handlePopState = () => {
            setCurrentPage(getPageFromPath());
            // window.scrollTo({ top: 0, behavior: "smooth" });
        };

        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    useEffect(() => {
        if (!toastMessage) return;
        const id = window.setTimeout(() => setToastMessage(null), 3200);
        return () => window.clearTimeout(id);
    }, [toastMessage]);

    const showToast = (msg: string) => {
        setToastMessage(msg);
    };

    const handleNavigate = (page: PageId, category?: CategoryId) => {
        if (category) {
            setSelectedCategory(category);
        } else if (
            page === "produk-kategori" &&
            currentPage !== "produk-kategori"
        ) {
            setSelectedCategory("all");
        }

        const routes: Record<PageId, string> = {
            home: "/",
            "tentang-kami": "/tentang-kami",
            "produk-kategori": "/produk-kategori",
            "lokasi-toko": "/lokasi-toko",
            karier: "/karier",
            kontak: "/kontak",
        };

        window.history.pushState({}, "", routes[page]);

        setCurrentPage(page);
        // window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleSelectBranch = (branch: Branch) => {
        setActiveBranchId(branch.id);
        showToast(`Gerai pilihan diubah ke ${branch.name}`);
    };

    if (!activeBranch) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background text-on-surface text-sm">
                Data gerai belum tersedia.
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background text-on-surface">
            <Header
                currentPage={currentPage}
                onNavigate={handleNavigate}
                language={language}
                onLanguageChange={(lang) => {
                    setLanguage(lang);
                    showToast(
                        lang === "id"
                            ? "Bahasa diatur ke Indonesia"
                            : "Language switched to English",
                    );
                }}
                onOpenInquiryModal={() => setIsInquiryOpen(true)}
                activeBranch={activeBranch}
            />

            <main className="w-full pt-32 bg-background flex-1">
                {currentPage === "home" && (
                    <HomePage
                        language={language}
                        onNavigate={handleNavigate}
                        onSelectProduct={setSelectedProduct}
                        onOpenInquiryModal={() => setIsInquiryOpen(true)}
                    />
                )}

                {currentPage === "produk-kategori" && (
                    <CatalogPage
                        language={language}
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        onSelectProduct={setSelectedProduct}
                    />
                )}

                {currentPage === "tentang-kami" && (
                    <AboutPage
                        language={language}
                        onNavigate={handleNavigate}
                        onNotify={showToast}
                        branchesCount={branchesCount}
                    />
                )}

                {currentPage === "lokasi-toko" && (
                    <StoresPage
                        language={language}
                        activeBranch={activeBranch}
                        onSelectBranch={handleSelectBranch}
                        onOpenInquiryModal={() => setIsInquiryOpen(true)}
                    />
                )}

                {currentPage === "karier" && (
                    <CareersPage language={language} onNotify={showToast} />
                )}

                {currentPage === "kontak" && (
                    <ContactPage
                        language={language}
                        onNotify={showToast}
                        onOpenInquiryModal={() => setIsInquiryOpen(true)}
                    />
                )}
            </main>

            <Footer
                onNavigate={handleNavigate}
                language={language}
                onNotify={showToast}
            />

            {/* Company Profile Detail & Inquiry Modals */}
            <ProductModal
                product={selectedProduct}
                language={language}
                onClose={() => setSelectedProduct(null)}
                onNavigate={handleNavigate}
            />

            <WhatsAppModal
                isOpen={isInquiryOpen}
                onClose={() => setIsInquiryOpen(false)}
                activeBranch={activeBranch}
                onNotify={showToast}
            />

            {/* Toast Notification */}
            {toastMessage && (
                <div
                    role="status"
                    aria-live="polite"
                    className="fixed bottom-5 right-5 z-60 max-w-sm bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-2xl shadow-2xl border border-primary-fixed/30 flex items-center gap-3 text-xs font-semibold"
                >
                    <CheckCircle2 className="w-5 h-5 text-primary-fixed shrink-0" />
                    <span className="leading-snug">{toastMessage}</span>
                </div>
            )}
        </div>
    );
}
