export interface Testimonial {
    quote: string;
    initials: string;
    name: string;
    role: string;
}

export interface CertificationItem {
    id: number;
    slug: string;
    nameId: string;
    nameEn: string;
    productsCount: number;
}

export type PageId =
    | "home"
    | "tentang-kami"
    | "produk-kategori"
    | "lokasi-toko"
    | "karier"
    | "kontak";

export type Language = "id" | "en";

export type CategoryId =
    | "all"
    | "sayur-buah"
    | "daging-halal"
    | "ikan-segar"
    | "sembako"
    | "susu-telur"
    | "roti-olahan"
    | "bumbu-dapur"
    | "minuman-sehat";

export type ShowcaseFilter =
    | "Semua"
    | "Favorit Keluarga"
    | "Organik Lokal"
    | "Pilihan Ibu Bijak";

export interface CategoryItem {
    id: Exclude<CategoryId, "all">;
    nameId: string;
    nameEn: string;
    subtitleId: string;
    subtitleEn: string;
    icon: string;
}

export interface Product {
    id: string;
    name: string;
    nameEn: string;
    category: Exclude<CategoryId, "all">;
    origin: string;
    badge?: string;
    badgeTone?: "primary" | "secondary" | "tertiary" | "primary-container";
    description: string;
    descriptionEn: string;
    nutritionNote: string;
    storageNote: string;
    rating: number;
    imageUrl?: string;
    fallbackIcon: string;
    isFeaturedHighlight?: boolean;
    tags: Array<"Favorit Keluarga" | "Organik Lokal" | "Pilihan Ibu Bijak">;
    unitLabel: string;
    certifications: string[];
}

export interface Branch {
    id: string;
    name: string;
    city: string;
    address: string;
    phone: string;
    whatsapp: string;
    hours: string;
    serviceArea: string;
    rating: number;
    reviewCount: number;
    facilities: string[];
    isFlagship?: boolean;
}

export interface JobOpening {
    id: string;
    title: string;
    department:
        | "Operasional Toko"
        | "Rantai Dingin & Gudang"
        | "Bakery & Fresh"
        | "Layanan Pelanggan";
    location: string;
    type: "Penuh Waktu" | "Paruh Waktu" | "Magang";
    summary: string;
    requirements: string[];
}
