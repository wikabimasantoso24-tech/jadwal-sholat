<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\JadwalSholatController;

Route::get('/', function () {
    return Inertia::render('Dashboard');
});

Route::get('/jadwal-sholat-data', [
    JadwalSholatController::class,
    'getJadwal'
]);