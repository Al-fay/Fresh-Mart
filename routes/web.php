<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [HomeController::class, 'index'])->name('home');
foreach (['tentang-kami', 'produk-kategori', 'lokasi-toko', 'karier', 'kontak'] as $page) {
    Route::get("/{$page}", [HomeController::class, 'index'])->name($page);
}
