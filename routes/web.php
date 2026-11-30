<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'user' => 'Developer'
    ]);
});

Route::get('/{any}', function () {
    return Inertia::render('welcome', [
        'user' => 'Developer'
    ]);
})->where('any', '.*');
