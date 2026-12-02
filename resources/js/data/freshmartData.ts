import { Branch, CategoryItem, JobOpening, Product } from "../types";

export const FRESHMART_LOGO_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBTkoR1b2neiUITTkMdGHWLomG9SvZtMU1gEJii-OJClEhAqLnqqGIVaWhcbD_uASAx4x1rNzm19IWVu2XhYuW0aCQ2nVAJL8-cvvV-izBqBcXWVZst1wKDsmM8pL_tVALf2bdSt8LC2xA4gGKqFX8vOPlFymt2QKD4OqUzWgTr-x3LzYNNd8dx1AQ7IZa9JsGtMk-BeHiz0KkDJd0XcExuEY2TDPVMy1goWI-VD7Q";

export const HERO_BANNER_URL =
    "https://lh3.googleusercontent.com/aida/ALJJyrDSUiMdSWi0ikZZlBiJDH-SLSLZabVpgBwtnyQDq49VBPSRtu51qixkmb35OTT_9arlknyKUM_JrVfMBucUDBD-eB90iuT3le4BKCh1WL0_TWxgYRJOnOGcxHUXhk8_PcvO1S6r1NL6iwgI0rY0Y7LnmvEF2-gloMih_GCFe3ucwW1sO8cWPVteU-593Lw7xIUkdP30Hqm-xXoQTc6o95MoUVBtU1c4dluf1D-iMRLi";

export const CATEGORIES: CategoryItem[] = [
    {
        id: "sayur-buah",
        nameId: "Sayur & Buah",
        nameEn: "Fresh Produce",
        subtitleId: "Segar Petani",
        subtitleEn: "Farm Harvest",
        icon: "nutrition",
    },
    {
        id: "daging-halal",
        nameId: "Daging Halal",
        nameEn: "Halal Meat",
        subtitleId: "Sapi & Unggas",
        subtitleEn: "Beef & Poultry",
        icon: "kebab_dining",
    },
    {
        id: "ikan-segar",
        nameId: "Ikan Segar",
        nameEn: "Fresh Seafood",
        subtitleId: "Tangkapan Hari Ini",
        subtitleEn: "Daily Catch",
        icon: "phishing",
    },
    {
        id: "sembako",
        nameId: "Sembako",
        nameEn: "Pantry Staples",
        subtitleId: "Beras, Minyak, Gula",
        subtitleEn: "Rice, Oil, Sugar",
        icon: "kitchen",
    },
    {
        id: "susu-telur",
        nameId: "Susu & Telur",
        nameEn: "Dairy & Eggs",
        subtitleId: "Organik Nutrisi",
        subtitleEn: "Organic Nutrition",
        icon: "egg",
    },
    {
        id: "roti-olahan",
        nameId: "Roti Olahan",
        nameEn: "Artisan Bakery",
        subtitleId: "Panggang Tiap Pagi",
        subtitleEn: "Baked Daily",
        icon: "bakery_dining",
    },
    {
        id: "bumbu-dapur",
        nameId: "Bumbu Dapur",
        nameEn: "Spices & Herbs",
        subtitleId: "Rempah Nusantara",
        subtitleEn: "Local Spices",
        icon: "soup_kitchen",
    },
    {
        id: "minuman-sehat",
        nameId: "Minuman Sehat",
        nameEn: "Healthy Drinks",
        subtitleId: "Jus & Camilan",
        subtitleEn: "Juice & Snacks",
        icon: "local_cafe",
    },
];

export const FEATURED_HIGHLIGHT_PRODUCTS: Product[] = [
    {
        id: "hl-wortel",
        name: "Wortel Berastagi Manis",
        nameEn: "Sweet Berastagi Carrots",
        category: "sayur-buah",
        origin: "Petani Kopeng",
        badge: "Panen Subuh",
        badgeTone: "primary",
        description:
            "Dipetik pukul 04.00 WIB, kaya Vitamin A dan renyah alami tanpa lapisan lilin.",
        descriptionEn:
            "Harvested at 04:00 AM, rich in Vitamin A with natural crispness and zero wax.",
        nutritionNote:
            "Beta-karoten tinggi, dicuci dengan air bersih berstandar higienis sebelum masuk rak.",
        storageNote: "Disimpan pada suhu ruang sejuk rantai dingin 4–6°C.",
        rating: 4.9,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAYIkluXGejnPDkMRjW86tRXBV2Se3W9T6qaSCJiqNn6gFIn1WzK2g4tZ15kPvsQuJqcVuzDJ790PghXOrNnBhhlHPUaUB3XOAkpLTHhJAML_b01_TflEm63o0AgRcwZTTA5owht2zvxjNFipLUO29jvO0dA-DtIHUiU86xeUKNUB8urkRbilicL8PVo2RrxENArGBQ_j_C4mT3F02vrwq10wFIOy4Yt8LFeatS7Go",
        fallbackIcon: "nutrition",
        isFeaturedHighlight: true,
        tags: ["Favorit Keluarga", "Organik Lokal"],
        unitLabel: "Kemas Higienis 1 Kg",
        certifications: ["Panen Subuh", "Bebas Pestisida"],
    },
    {
        id: "hl-nanas",
        name: "Nanas Madu Belik Super",
        nameEn: "Belik Honey Pineapple",
        category: "sayur-buah",
        origin: "Pemalang Unggul",
        badge: "Grade A Lokal",
        badgeTone: "tertiary",
        description:
            "Varietas unggulan Pemalang dengan rasa manis alami dan daging buah lembut.",
        descriptionEn:
            "Signature Pemalang cultivar with natural honey sweetness and tender flesh.",
        nutritionNote:
            "Tinggi Vitamin C dan enzim bromelain alami untuk kesegaran harian keluarga.",
        storageNote:
            "Sortir kematangan manual setiap pagi oleh tim Quality Control gerai.",
        rating: 4.8,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCDt_NTlKpiPn5W-LWDxljfGz06HyACj08JU3Jc7sShgZp2gf1aUgnwbA5naL9yo4fYO8eP4JY4axRjDlZLccrytd9oM3d6AJibaxKI_296c8EsTTutkHvTZ_Y6crO-BBAHnkIWfD6VrvzG5w2s5RnXlR9fQQMm-Z-7-sXs4aergzdlCmzTgFXoWyldFm8Dalu04TqgHh1oQcGVJ5te5yNT9oaQrJLWtahBBqaHUHs",
        fallbackIcon: "nutrition",
        isFeaturedHighlight: true,
        tags: ["Pilihan Ibu Bijak"],
        unitLabel: "Pilihan Sortir Terbaik",
        certifications: ["Petani Pemalang", "Sortir Grade A"],
    },
    {
        id: "hl-ayam",
        name: "Dada Ayam Probiotik Segar",
        nameEn: "Fresh Probiotic Chicken Breast",
        category: "daging-halal",
        origin: "RPH Halal Tersertifikasi",
        badge: "100% Halal MUI",
        badgeTone: "primary-container",
        description:
            "Diproses higienis bebas antibiotik & hormon pertumbuhan, aman untuk MPASI.",
        descriptionEn:
            "Hygienically processed without antibiotics or growth hormones, safe for family meals.",
        nutritionNote:
            "Sumber protein rendah lemak dengan pemotongan bersih di counter daging halal.",
        storageNote:
            "Rantai dingin terjaga ketat pada suhu 0–2°C tanpa pembekuan ulang.",
        rating: 5.0,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAtuooUxYnVuRDpavtAlTlIyM_g4GhkdHP3wVfzMrz4-KVaazSBzXb6o6HqV_TURxIvQ7kFLJj0mF92YFItP49Vh_gsak6zzsgzEDUHfPlXXtyAmy9cFffeGUnJUHhC4_-oqgwuWPgdBrkVqnKxOtFvdhAPaN2ZnXxZk8sXv9OdqN-OcV_BTYRgf9pCyZuoddB2K9OkKB1z6sCpXTi6cut0tIkJoAFmMFm5lHhmrRw",
        fallbackIcon: "kebab_dining",
        isFeaturedHighlight: true,
        tags: ["Favorit Keluarga", "Pilihan Ibu Bijak"],
        unitLabel: "Kemasan Vakum 500g",
        certifications: ["Halal MUI", "NKV Tersertifikasi", "Rantai Dingin"],
    },
    {
        id: "hl-salad",
        name: "Salad Green Mix Hidroponik",
        nameEn: "Hydroponic Salad Green Mix",
        category: "sayur-buah",
        origin: "Hidroponik Sleman",
        badge: "Hidroponik",
        badgeTone: "secondary",
        description:
            "Kombinasi selada renyah bebas pestisida, dicuci higienis dan siap santap.",
        descriptionEn:
            "Pesticide-free crisp leafy greens washed hygienically and ready to serve.",
        nutritionNote:
            "Ditanam di rumah kaca mitra Sleman dengan nutrisi air terkontrol.",
        storageNote: "Dikemas dalam wadah kedap udara berpendingin 2–4°C.",
        rating: 4.9,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAL7AH8pSzgtPHuiNa0_YvS-T6fj4NxuFbwqfy4NmstINN4CG5PdXazJQHTQf1HkIVbdwxtq0HUA18Sxx4W2VkTR-AsfctdX_pUSaS79oDZARVjcNEqlGOy6LAdXVQ7ExzD94gdBL4A8PNRLxoTbqszVKfvLLYwI1hqLlJKf4xsZXr4kAG8TmH6n5RYea7pAPlsMJRtwkibGTVgX3i2bKPCct0OYhkPlEb05EL5MNk",
        fallbackIcon: "eco",
        isFeaturedHighlight: true,
        tags: ["Organik Lokal"],
        unitLabel: "Kemasan Siap Santap 250g",
        certifications: ["Hidroponik Bersih", "Siap Santap"],
    },
];

export const SHOWCASE_PRODUCTS: Product[] = [
    {
        id: "pop-tomat",
        name: "Tomat Ceri Manis",
        nameEn: "Sweet Cherry Tomatoes",
        category: "sayur-buah",
        origin: "Kebun Kaliurang, Sleman",
        badge: "Organik",
        badgeTone: "secondary",
        description: "Tomat ceri merah segar petik pagi dari lereng Merapi.",
        descriptionEn:
            "Sweet greenhouse cherry tomatoes harvested daily from Merapi slopes.",
        nutritionNote:
            "Tinggi likopen dan antioksidan, rasa manis asam seimbang.",
        storageNote: "Tersedia harian di rak sayur segar seluruh cabang.",
        rating: 4.9,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCGbV3yQNFZY_45JfJuzax2VWOsZAUjDi96EMrHHBViNkhMpxSpTsSWvn_P1HGcxGfffJsP188TVmzDtGz6Qp2vrzN0jLLF7GnVCCHYIRotfQSRyGpJH1hmZWtPWNyHGqBAfqSr_3Az1nGlSno3JNUniUZ7syLyns8Z8iiJZaOm5fUSizisdDJ-ghadHx4rN36orpy4EYguoVQQwgdIe8UEahjJMTClBJh1GXODvC8",
        fallbackIcon: "nutrition",
        tags: ["Organik Lokal", "Favorit Keluarga"],
        unitLabel: "Kemasan 500g",
        certifications: ["Organik Lokal", "BPOM Fresh"],
    },
    {
        id: "pop-pisang",
        name: "Pisang Cavendish Premium",
        nameEn: "Premium Cavendish Bananas",
        category: "sayur-buah",
        origin: "Perkebunan Lampung",
        badge: "Pilihan Ibu",
        badgeTone: "tertiary",
        description:
            "Kulit mulus kuning cerah, tekstur lembut manis untuk seluruh keluarga.",
        descriptionEn:
            "Creamy texture and natural sweetness, ideal for daily snacking.",
        nutritionNote:
            "Sumber kalium dan energi cepat untuk aktivitas anak dan olahraga.",
        storageNote: "Pematangan terkontrol tanpa bahan kimia berbahaya.",
        rating: 4.8,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCggWv3YvpbTNnFAsNH7DeAI5lCIJ22s1ByACBdPoxstjUbYZspFa6CbUY5_G0l-GlauNhXkLbdqFuIekBbuDoY2Tj8PKPAkqrpeOminHNojthnQL4uN_X2-cKPL3h0j38Fb-Lru4ke60F0MD0LCDaJzgMf_2PoxuGKeVIVlckl98bY8UxtYCpZMYsxJsZWYfssh4ejtft4Id_zZGSi_xmLqES_Jz3woJ4ylN3-96E",
        fallbackIcon: "nutrition",
        tags: ["Favorit Keluarga", "Pilihan Ibu Bijak"],
        unitLabel: "1 Sisir Pilihan",
        certifications: ["Grade Export", "Matang Pohon"],
    },
    {
        id: "pop-beras",
        name: "Beras Pandan Wangi Alami",
        nameEn: "Natural Pandan Wangi Rice",
        category: "sembako",
        origin: "Kelompok Tani Cianjur",
        badge: "Sembako",
        badgeTone: "primary",
        description:
            "Beras pulen wangi alami tanpa pemutih, tanpa pengawet, dan bebas pewangi sintetis.",
        descriptionEn:
            "Aromatic fluffy rice milled cleanly without bleach or preservatives.",
        nutritionNote:
            "Gilingan segar panen terbaru dengan butiran utuh pulen.",
        storageNote:
            "Tersedia kemasan keluarga higienis di lorong bahan pokok.",
        rating: 5.0,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDygS7YQkfru4sDHUXcjIGFPrpyP0oG1csSkR3Q9lZPs1l0_SMsLPFURdytBNzMk0dFeMt-W_WVJEuMn6nqS81L4-cemjiqWoUTx1H74mjtDe5pTuYrd1eLMMPn0Mcl2-vM5Vfw8RloaIqm82o1LtqN-NpsfLPaChgH3h5jvAb7WzLz9EWjPj9Qv9lD8n56A_1NEukJARKCQ2IIQ4b_JHuQpYSapTVzAsueyfoQzh0",
        fallbackIcon: "kitchen",
        tags: ["Favorit Keluarga", "Pilihan Ibu Bijak"],
        unitLabel: "Kemasan 5 Kg",
        certifications: ["Halal MUI", "Bebas Pemutih"],
    },
    {
        id: "pop-salmon",
        name: "Fresh Salmon Fillet Skin-On",
        nameEn: "Fresh Salmon Fillet Skin-On",
        category: "ikan-segar",
        origin: "Rantai Dingin Higienis",
        badge: "Grade A",
        badgeTone: "primary-container",
        description:
            "Potongan salmon sashimi-grade dengan penyimpanan suhu dingin 0–2°C.",
        descriptionEn: "Sashimi-grade salmon chilled continuously at 0–2°C.",
        nutritionNote:
            "Kaya Omega-3 EPA & DHA untuk kesehatan jantung dan perkembangan otak.",
        storageNote:
            "Ditangani khusus di counter seafood berpendingin higienis.",
        rating: 4.9,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBiZ7qDAgxl7wcGiF-pGYcgmBzVKGasMvIi0f3CkvvaZuj-ow8wvyx_4ets62AZjZvHkeX7x7KNCEjmfESN-gsi4ZEujtec7is7T8twc9XOrDZSR5bNy9XiNc2MDxfz7KGspWkn7qKkmV52MMWki7-AKb8l-feXa8hA27JQRKobCYpDK6ZJNik1s1rGDqAUkGqxcwSmA2WHkXipHSUFviFdug50IYCgKZsE2extfO8",
        fallbackIcon: "phishing",
        tags: ["Pilihan Ibu Bijak"],
        unitLabel: "Potongan 250g",
        certifications: ["Rantai Dingin 0-2°C", "Halal MUI"],
    },
    {
        id: "pop-telur",
        name: "Telur Ayam Kampung Asli",
        nameEn: "Free-Range Kampong Eggs",
        category: "susu-telur",
        origin: "Peternakan Kulon Progo",
        badge: "Bebas Hormon",
        badgeTone: "secondary",
        description:
            "Kuning telur oranye pekat kaya omega, dipanen setiap hari dari peternakan rakyat.",
        descriptionEn:
            "Rich golden-yolk free-range eggs collected daily from Kulon Progo farms.",
        nutritionNote:
            "Diproses dengan sanitasi UV sehingga cangkang bersih dan higienis.",
        storageNote: "Disortir kesegaran dan kebersihan cangkang setiap pagi.",
        rating: 4.9,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDPv3iiV-79ZUuFjzHPXEg0frt9MHk1DYISD8JjI21TzSdlYPKDTYxQl2bv6MWA2kNROwRaEMnabemviL1aanJDTR_TlthxCwqJmTpXQjJV_Z8ghgiu9grBPp43rXZr_JLcDCPcwwJvKhdczpgH6x4m3wgvZ064V56D6_yto35EqMwxoLluuBL2tybWzsGGtwt4cl3xpbZwzSN8rmroGbQfGqgrOLaMKerUPST7KXE",
        fallbackIcon: "egg",
        tags: ["Organik Lokal", "Pilihan Ibu Bijak"],
        unitLabel: "Kotak Isi 10 Butir",
        certifications: ["Bebas Hormon", "Halal MUI"],
    },
    {
        id: "pop-susu",
        name: "Susu Murni Merapi Fresh",
        nameEn: "Merapi Fresh Pasteurized Milk",
        category: "susu-telur",
        origin: "Koperasi Cangkringan",
        badge: "Pasteurisasi",
        badgeTone: "primary",
        description:
            "Susu sapi perah segar lereng Merapi yang dipasteurisasi suhu rendah.",
        descriptionEn:
            "Gently pasteurized whole cow milk from Merapi dairy cooperative.",
        nutritionNote: "Tanpa tambahan gula, pengawet, maupun perisa buatan.",
        storageNote: "Wajib disimpan di lemari pendingin suhu 2–4°C.",
        rating: 4.8,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBnlftbSUhJqR1kBFupq_Xy6fd6sb6WuBigeEtKRNopyovbu_maD5AduO3S0Ip-izjWMufQS1eOmYEI9_I-eA7EuEeAqH2ivlTtmZ2VrfheXlsrLow7IY7qGXEuuxFIqHa8cY8rD3KmerA0y59WidA78hk05PDmuHxWTAnGH6oukMT5sCVBL-8gpmAEKAPoJaGiWmkxvtARmwmf6Kq3uh4V1zkjXQCU5hxPIUs-XKc",
        fallbackIcon: "local_drink",
        tags: ["Organik Lokal", "Favorit Keluarga"],
        unitLabel: "Botol 1 Liter",
        certifications: ["BPOM MD", "Halal MUI"],
    },
    {
        id: "pop-madu",
        name: "Madu Hutan Murni Alami",
        nameEn: "Pure Wild Forest Honey",
        category: "minuman-sehat",
        origin: "Hutan Jawa Tengah",
        badge: "100% Raw",
        badgeTone: "tertiary",
        description:
            "Madu hutan multiflora murni tanpa pemanasan berlebih dan tanpa campuran sirup.",
        descriptionEn:
            "Raw unfiltered wild forest honey harvested sustainably.",
        nutritionNote:
            "Kaya enzim alami dan antioksidan untuk menjaga daya tahan tubuh.",
        storageNote: "Dikemas dalam botol kaca food-grade tersegel rapi.",
        rating: 5.0,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBWaWkhBLvo3z34CNjv1ijRIkGjOk2_3vIRkj6HHjyW_SeGqQcScp8FQOq2DE6s8INauQFMkfh1SMwlUZZfadlys2Z_e-U1vYyXYXYI0sRtomwmAVzWPxWn1eWbr5IOSz9F-90p-6C20d4bP-NjRBCUoyCmMsAdDXByOBZP5CtOLRj6qewZREqDBEcCdxkiDRWeWJJAixeOR8GVUzzuWi9_jGU_387BNbrBlZ2Ork8",
        fallbackIcon: "local_cafe",
        tags: ["Organik Lokal"],
        unitLabel: "Botol Kaca 350ml",
        certifications: ["Uji Lab Murni", "Halal MUI"],
    },
    {
        id: "pop-roti",
        name: "Roti Tawar Gandum Utuh",
        nameEn: "Whole Wheat Artisan Loaf",
        category: "roti-olahan",
        origin: "FreshMart In-Store Bakery",
        badge: "Oven Pagi",
        badgeTone: "primary",
        description:
            "Dipanggang setiap pukul 05.30 pagi di toko menggunakan gandum utuh dan mentega asli.",
        descriptionEn:
            "Freshly baked every morning at 05:30 AM with whole grain wheat.",
        nutritionNote: "Tinggi serat, tanpa bahan pengawet dan pelembut kimia.",
        storageNote:
            "Diproduksi langsung di dapur bakery masing-masing cabang.",
        rating: 4.8,
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBPvV8JCaziktQh2_KBObiitY39EOMWFObkYuioN-vS-AIVPjeVNKlUYfH5zI7OVHXND0Qp35ImL4yh6DGFCJ1ngOW-7aK67wDcB53sYHTfjKJFemWB0cJ4z51__Y1SGeXdb0dKApe3f0DZPyvMTHNUUd7CJV-tWUz5_KnQdi4BPUbRguFBmFFmQ38rIJvPwOtvpQjGtFipiJhW2r_cxjYlxQK20HQY83q9g06WBis",
        fallbackIcon: "bakery_dining",
        tags: ["Favorit Keluarga", "Pilihan Ibu Bijak"],
        unitLabel: "1 Loaf Panggang Harian",
        certifications: ["Halal MUI", "Tanpa Pengawet"],
    },
];

export const EXTRA_SHOWCASE_PRODUCTS: Product[] = [
    {
        id: "cat-daging-sapi",
        name: "Daging Sapi Has Dalam",
        nameEn: "Halal Beef Tenderloin Cut",
        category: "daging-halal",
        origin: "RPH Tersertifikasi Boyolali",
        badge: "Halal MUI",
        badgeTone: "primary",
        description:
            "Potongan daging sapi lokal segar empuk, cocok untuk hidangan keluarga.",
        descriptionEn:
            "Fresh local halal beef tenderloin cut, trimmed and vacuum-sealed.",
        nutritionNote:
            "Kaya zat besi dan protein esensial, tanpa pembekuan ulang.",
        storageNote: "Tersedia di counter daging halal berpendingin 0–2°C.",
        rating: 4.9,
        fallbackIcon: "kebab_dining",
        tags: ["Favorit Keluarga", "Pilihan Ibu Bijak"],
        unitLabel: "Potongan Segar 500g",
        certifications: ["Halal MUI", "RPH NKV"],
    },
    {
        id: "cat-kakap-merah",
        name: "Ikan Kakap Merah Fillet",
        nameEn: "Red Snapper Fillet",
        category: "ikan-segar",
        origin: "Nelayan Pantai Selatan",
        badge: "Tangkapan Pagi",
        badgeTone: "primary-container",
        description:
            "Daging putih manis dan gurih tanpa duri, dikemas vakum kedap udara.",
        descriptionEn:
            "Boneless sweet white meat vacuum packed for maximum freshness.",
        nutritionNote:
            "Tinggi protein dan rendah merkuri, cocok untuk tim ikan keluarga.",
        storageNote:
            "Bebas formalin, dikirim dengan es rantai dingin dari pelelangan.",
        rating: 4.8,
        fallbackIcon: "phishing",
        tags: ["Pilihan Ibu Bijak"],
        unitLabel: "Fillet Bersih 400g",
        certifications: ["Tangkapan Harian", "Tanpa Formalin"],
    },
    {
        id: "cat-minyak-kelapa",
        name: "Minyak Goreng Kelapa Murni",
        nameEn: "Pure Coconut Cooking Oil",
        category: "sembako",
        origin: "UMKM Kebumen",
        badge: "UMKM Lokal",
        badgeTone: "secondary",
        description:
            "Minyak goreng kelapa jernih tahan panas tinggi dengan aroma gurih alami.",
        descriptionEn:
            "Clean-pressed coconut cooking oil with high smoke point.",
        nutritionNote:
            "Bebas kolesterol dan tidak mudah teroksidasi saat menggoreng.",
        storageNote: "Produk unggulan mitra UMKM Kebumen di rak sembako.",
        rating: 4.9,
        fallbackIcon: "kitchen",
        tags: ["Favorit Keluarga"],
        unitLabel: "Pouch / Botol 2 Liter",
        certifications: ["BPOM RI", "Halal MUI"],
    },
    {
        id: "cat-bumbu-rempah",
        name: "Paket Rempah Dapur Nusantara",
        nameEn: "Nusantara Fresh Spice Bundle",
        category: "bumbu-dapur",
        origin: "Petani Temanggung",
        badge: "Aroma Segar",
        badgeTone: "secondary",
        description:
            "Kombinasi bawang merah Brebes, bawang putih Kating, jahe merah, kunyit, dan serai.",
        descriptionEn:
            "Curated bundle of shallots, garlic, red ginger, turmeric, and lemongrass.",
        nutritionNote:
            "Disortir manual setiap pagi untuk rasa masakan rumah yang otentik.",
        storageNote:
            "Tersedia dalam bentuk curah maupun paket praktis higienis.",
        rating: 4.9,
        fallbackIcon: "soup_kitchen",
        tags: ["Organik Lokal", "Favorit Keluarga"],
        unitLabel: "Paket Rempah Segar",
        certifications: ["Petani Temanggung", "Grade A"],
    },
    {
        id: "cat-kunyit-asam",
        name: "Jamu Kunyit Asam Cold-Pressed",
        nameEn: "Cold-Pressed Turmeric Tamarind Tonic",
        category: "minuman-sehat",
        origin: "Dapur Jamu Jogja",
        badge: "Tanpa Pengawet",
        badgeTone: "tertiary",
        description:
            "Minuman tradisional segar dengan gula aren organik dan kunyit segar pilihan.",
        descriptionEn:
            "Traditional Indonesian wellness tonic sweetened with organic palm sugar.",
        nutritionNote:
            "Diproduksi setiap pagi tanpa pemanis buatan atau pewarna.",
        storageNote:
            "Tersedia di chiller minuman sehat seluruh cabang Yogyakarta.",
        rating: 4.9,
        fallbackIcon: "local_cafe",
        tags: ["Organik Lokal", "Pilihan Ibu Bijak"],
        unitLabel: "Botol Chiller 500ml",
        certifications: ["Halal MUI", "P-IRT Terdaftar"],
    },
    {
        id: "cat-croissant-mentega",
        name: "Butter Croissant Artisan",
        nameEn: "Artisan Butter Croissant",
        category: "roti-olahan",
        origin: "FreshMart In-Store Bakery",
        badge: "Oven Pagi",
        badgeTone: "primary",
        description:
            "Lapisan pastry renyah dengan mentega susu murni yang harum lembut di dalam.",
        descriptionEn:
            "Flaky laminated pastry crafted fresh every morning with pure dairy butter.",
        nutritionNote: "Bebas margarin terhidrogenasi dan bebas pengawet.",
        storageNote: "Dipanggang segar dua kali sehari (06.00 & 15.00 WIB).",
        rating: 4.8,
        fallbackIcon: "bakery_dining",
        tags: ["Pilihan Ibu Bijak"],
        unitLabel: "Sajian Hangat Harian",
        certifications: ["Halal MUI", "Fresh Daily"],
    },
];

export const ALL_PRODUCTS: Product[] = [
    ...FEATURED_HIGHLIGHT_PRODUCTS,
    ...SHOWCASE_PRODUCTS,
    ...EXTRA_SHOWCASE_PRODUCTS,
];

export const BRANCHES: Branch[] = [
    {
        id: "kaliurang",
        name: "FreshMart Kaliurang (Flagship)",
        city: "Yogyakarta",
        address:
            "Jl. Kaliurang Km 8.5, Sinduharjo, Ngaglik, Sleman, D.I. Yogyakarta",
        phone: "(0274) 889-123",
        whatsapp: "+62 811-2345-678",
        hours: "07.00 - 22.00 WIB",
        serviceArea: "Sleman Utara & Sekitarnya",
        rating: 4.9,
        reviewCount: 4280,
        facilities: [
            "In-Store Bakery",
            "Counter Daging Halal",
            "Cold-Chain Storage",
            "Parkir Luas",
        ],
        isFlagship: true,
    },
    {
        id: "seturan",
        name: "FreshMart Seturan Raya",
        city: "Yogyakarta",
        address:
            "Jl. Seturan Raya No. 48, Caturtunggal, Depok, Sleman, D.I. Yogyakarta",
        phone: "(0274) 487-210",
        whatsapp: "+62 811-2345-679",
        hours: "07.30 - 22.00 WIB",
        serviceArea: "Depok, Sleman & Yogyakarta Timur",
        rating: 4.9,
        reviewCount: 3150,
        facilities: [
            "Salad Bar Hidroponik",
            "Counter Daging Halal",
            "Pojok Produk UMKM",
        ],
    },
    {
        id: "gejayan",
        name: "FreshMart Affandi Gejayan",
        city: "Yogyakarta",
        address: "Jl. Affandi (Gejayan) No. 112, Santren, Depok, Sleman",
        phone: "(0274) 542-880",
        whatsapp: "+62 811-2345-680",
        hours: "08.00 - 22.00 WIB",
        serviceArea: "Yogyakarta Kota & Depok",
        rating: 4.8,
        reviewCount: 2140,
        facilities: [
            "Pojok UMKM Lokal",
            "In-Store Bakery",
            "Area Parkir Ramah Keluarga",
        ],
    },
    {
        id: "solo-baru",
        name: "FreshMart Solo Baru",
        city: "Solo",
        address:
            "Jl. Ir. Soekarno No. 28, Madegondo, Grogol, Sukoharjo, Jawa Tengah",
        phone: "(0271) 622-910",
        whatsapp: "+62 811-2345-681",
        hours: "08.00 - 22.00 WIB",
        serviceArea: "Solo Raya & Sukoharjo",
        rating: 4.9,
        reviewCount: 1620,
        facilities: ["Cold-Chain Ikan Segar", "In-Store Bakery", "Parkir Luas"],
    },
    {
        id: "magelang",
        name: "FreshMart Magelang Sentral",
        city: "Magelang",
        address:
            "Jl. Jenderal Sudirman No. 176, Magelang Selatan, Kota Magelang",
        phone: "(0293) 314-500",
        whatsapp: "+62 811-2345-682",
        hours: "07.30 - 21.30 WIB",
        serviceArea: "Magelang & Lereng Merbabu",
        rating: 4.8,
        reviewCount: 980,
        facilities: [
            "Hub Panen Kopeng",
            "Counter Daging Halal",
            "Ruang Menyusui",
        ],
    },
    {
        id: "semarang",
        name: "FreshMart Tembalang Semarang",
        city: "Semarang",
        address:
            "Jl. Prof. Soedarto No. 88, Tembalang, Kota Semarang, Jawa Tengah",
        phone: "(024) 746-3210",
        whatsapp: "+62 811-2345-683",
        hours: "08.00 - 22.00 WIB",
        serviceArea: "Semarang Selatan & Tembalang",
        rating: 4.9,
        reviewCount: 1290,
        facilities: [
            "In-Store Bakery",
            "Salad Bar Hidroponik",
            "Pojok Rempah Nusantara",
        ],
    },
];

export const JOB_OPENINGS: JobOpening[] = [
    {
        id: "job-qc",
        title: "Fresh Produce Quality Control",
        department: "Rantai Dingin & Gudang",
        location: "Hub Distribusi Sleman & Kopeng",
        type: "Penuh Waktu",
        summary:
            "Memastikan standar kesegaran, suhu rantai dingin, dan penyortiran hasil panen subuh dari petani mitra sebelum dikirim ke 15+ cabang.",
        requirements: [
            "Pendidikan min. D3/S1 Pertanian, Teknologi Pangan, atau relevan",
            "Memahami standar keamanan pangan & penanganan pascapanen",
            "Siap bekerja pada shift pagi (04.30 - 12.30 WIB)",
        ],
    },
    {
        id: "job-shopper",
        title: "Asisten Toko & Pramuniaga Segar",
        department: "Operasional Toko",
        location: "Yogyakarta, Solo & Semarang",
        type: "Penuh Waktu",
        summary:
            "Menjaga tata letak lorong sayur, buah, dan produk harian tetap rapi, higienis, serta membantu keluarga memilih bahan pangan terbaik.",
        requirements: [
            "Ramah, teliti terhadap kesegaran buah/sayur, dan komunikatif",
            "Memiliki kepedulian tinggi terhadap kebersihan area gerai",
            "Bersedia bekerja dalam sistem shift operasional gerai",
        ],
    },
    {
        id: "job-baker",
        title: "Artisan Baker & Pastry Staff",
        department: "Bakery & Fresh",
        location: "Cabang Kaliurang & Seturan",
        type: "Penuh Waktu",
        summary:
            "Memproduksi roti gandum utuh, croissant mentega, dan roti hangat harian sejak pukul 05.00 pagi sesuai resep standar halal FreshMart.",
        requirements: [
            "Pengalaman min. 1 tahun di bakery / tata boga",
            "Menjaga higienitas dapur dan ketepatan takaran bahan",
            "Bersedia bekerja dalam sistem shift",
        ],
    },
    {
        id: "job-cs",
        title: "Kasir & Layanan Pelanggan",
        department: "Layanan Pelanggan",
        location: "Seluruh Cabang FreshMart",
        type: "Magang",
        summary:
            "Memberikan pelayanan kasir yang cepat, ramah, serta membantu informasi layanan dan garansi kesegaran produk bagi pelanggan.",
        requirements: [
            "Min. SMA/SMK atau mahasiswa aktif untuk program magang",
            "Berpenampilan rapi, jujur, dan berorientasi pada pelayanan keluarga",
            "Mampu mengoperasikan sistem POS retail modern",
        ],
    },
];

export const testimonials = [
    {
        quote: '"Sayur brokoli dan bayamnya benar-benar renyah tanpa layu sama sekali. Biasanya belanja pagi jam 07.00 langsung disambut aroma roti hangat. Pelayanan kasirnya ramah sekali!"',
        initials: "NR",
        name: "dr. Nurul Rahmawati",
        role: "Pengunjung Cabang Kaliurang",
    },
    {
        quote: '"Kebutuhan daging halal dan ayam probiotik untuk anak MPASI selalu saya percayakan di FreshMart. Potongannya bersih dan ada sertifikat halalnya yang jelas terpampang."',
        initials: "DS",
        name: "Dian Sastrohandoyo",
        role: "Pengunjung Cabang Seturan",
    },
    {
        quote: '"Swalayannya bersih, lorongnya tertata rapi, dan buah jeruk serta apelnya selalu dipilih yang segar mulus. Sangat nyaman belanja mingguan bersama keluarga di sini!"',
        initials: "BP",
        name: "Bambang Prasetyo",
        role: "Pelanggan Setia Sejak 2016",
    },
];

export const FOUNDED_YEAR = 2004;

export const COPY = {
    id: {
        topInfoBanner:
            "PT FreshMart Swalayan Nusantara · 15+ Gerai di Yogyakarta & Jawa Tengah · Bersertifikat Halal MUI & Terverifikasi BPOM",
        support247: "Layanan 24 Jam",
        tagline: "Pilihan Segar Keluarga",
        nav: {
            home: "Beranda",
            about: "Tentang Kami",
            catalog: "Produk & Kategori",
            stores: "Lokasi Toko",
            careers: "Karier",
            contact: "Kontak",
        },
        navCta: "Lokasi Gerai",
        heroBadge: `Sejak ${FOUNDED_YEAR} • Pilihan Segar Keluarga Indonesia`,
        heroTitlePrefix: "Pilihan Segar Keluarga",
        heroTitleAccent: "Indonesia",
        heroDesc:
            "PT FreshMart Swalayan Nusantara menghadirkan hasil panen subuh langsung dari petani lereng Merapi dan perkebunan pilihan Jawa Tengah. Dijamin higienis, 100% Halal MUI bersertifikat, dan terverifikasi BPOM demi kesehatan keluarga Anda.",
        heroCtaPrimary: "Kenali FreshMart",
        heroCtaSecondary: "Jelajahi Kategori Produk",
        categoryKicker: "Departemen Swalayan",
        categoryTitle: "Kategori Belanja Unggulan",
        seeAllCategories: "Lihat Etalase Lengkap",
        highlightKicker: "Standar Kurasi Harian",
        highlightTitle: "Komoditas Unggulan Panen Subuh",
        highlightBadge: "Mutu Teruji",
        highlightSubtitle:
            "Setiap bahan pangan melewati sortir ketat tim Quality Control sejak pukul 04.00 WIB sebelum hadir di rak gerai kami.",
        whyKicker: "Nilai Utama Perusahaan",
        whyTitle: "Standar Kesegaran yang Tidak Pernah Kompromi",
        whySubtitle:
            "Menjaga nutrisi dari ladang petani hingga meja makan keluarga dengan sistem tata kelola rantai dingin modern.",
        showcaseKicker: "Etalase Kualitas",
        showcaseTitle: "Produk Pilihan & Kurasi Keluarga",
    },
    en: {
        topInfoBanner:
            "PT FreshMart Swalayan Nusantara · 15+ Stores Across Yogyakarta & Central Java · Halal MUI & BPOM Certified",
        support247: "24/7 Care",
        tagline: "Family's Fresh Choice",
        nav: {
            home: "Home",
            about: "About Us",
            catalog: "Products & Categories",
            stores: "Store Locations",
            careers: "Careers",
            contact: "Contact",
        },
        navCta: "Find a Store",
        heroBadge: `Since ${FOUNDED_YEAR} • Trusted Indonesian Family Supermarket`,
        heroTitlePrefix: "Indonesia's Fresh Family",
        heroTitleAccent: "Market",
        heroDesc:
            "PT FreshMart Swalayan Nusantara brings dawn-harvested produce straight from Merapi highland farmers and curated Central Java plantations. Guaranteed hygienic, 100% Halal MUI certified, and BPOM verified.",
        heroCtaPrimary: "About FreshMart",
        heroCtaSecondary: "Explore Product Categories",
        categoryKicker: "Store Departments",
        categoryTitle: "Featured Shopping Categories",
        seeAllCategories: "View Full Showcase",
        highlightKicker: "Daily Curation Standards",
        highlightTitle: "Dawn-Harvest Signature Commodities",
        highlightBadge: "Quality Verified",
        highlightSubtitle:
            "Every fresh item undergoes strict Quality Control sorting from 04:00 AM before reaching our supermarket aisles.",
        whyKicker: "Core Company Pillars",
        whyTitle: "Uncompromising Freshness Standards",
        whySubtitle:
            "Preserving farm nutrients all the way to your family dining table through modern cold-chain management.",
        showcaseKicker: "Quality Showcase",
        showcaseTitle: "Curated Family Favorites",
    },
} as const;
