<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class JadwalSholatController extends Controller
{
    public function getJadwal(Request $request)
    {
        $city = $request->query('city', 'Purwakarta');

        try {
            $response = Http::timeout(30)
                ->connectTimeout(10)
                ->get('https://api.aladhan.com/v1/timingsByCity', [
                    'city' => $city,
                    'country' => 'Indonesia',
                    'method' => 20,
                ]);

            if (!$response->successful()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Gagal mengambil jadwal sholat',
                ], 500);
            }

            $data = $response->json()['data'];

            return response()->json([
                'success' => true,
                'city' => $city,

                'date' => [
                    'gregorian' => $data['date']['readable'],
                    'hijri' => $data['date']['hijri']['date'],
                ],

                'timings' => [
                    'Subuh' => $data['timings']['Fajr'],
                    'Dzuhur' => $data['timings']['Dhuhr'],
                    'Ashar' => $data['timings']['Asr'],
                    'Maghrib' => $data['timings']['Maghrib'],
                    'Isya' => $data['timings']['Isha'],
                ],
            ]);

        } catch (\Exception $e) {

            return response()->json([
                'success' => false,
                'message' => 'Tidak dapat terhubung ke server jadwal sholat',
            ], 500);
        }
    }
}