<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>SholatKu - Jadwal Sholat</title>

    <script src="https://cdn.tailwindcss.com"></script>

    <style>
        body {
            background:
                radial-gradient(circle at top left, #1d4ed8, transparent 30%),
                radial-gradient(circle at bottom right, #059669, transparent 30%),
                #0f172a;
            min-height: 100vh;
        }

        .glass {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .prayer-card {
            transition: all 0.3s ease;
        }

        .prayer-card:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.13);
        }

        select option {
            color: black;
        }
    </style>
</head>

<body class="text-white">

    <div class="max-w-5xl mx-auto px-5 py-8">

        <!-- HEADER -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-10">

            <div>
                <h1 class="text-4xl font-bold tracking-wide">
                    🕌 SholatKu
                </h1>

                <p class="text-gray-300 mt-1">
                    Jadwal Sholat Harian
                </p>
            </div>

            <!-- PILIH KOTA -->
            <form method="GET" action="/">
                <div class="glass px-5 py-3 rounded-2xl">

                    <div class="flex items-center gap-3">
                        <span class="text-xl">📍</span>

                        <select
                            name="city"
                            onchange="this.form.submit()"
                            class="bg-transparent text-white outline-none cursor-pointer font-medium"
                        >

                            @foreach ($cities as $item)
                                <option
                                    value="{{ $item }}"
                                    {{ $city == $item ? 'selected' : '' }}
                                >
                                    {{ $item }}
                                </option>
                            @endforeach

                        </select>

                    </div>

                </div>
            </form>

        </div>


        <!-- TANGGAL -->
        <div class="text-center mb-8">

            <h2 class="text-2xl font-semibold">
                {{ $tanggal ?? '-' }}
            </h2>

            <p class="text-gray-300 mt-2">
                🌙 {{ $hijri ?? '-' }} Hijriah
            </p>

            <p class="text-gray-400 mt-2">
                📍 {{ $city ?? 'Purwakarta' }}
            </p>

        </div>


        <!-- WAKTU SHOLAT BERIKUTNYA -->
        <div class="glass rounded-3xl p-8 md:p-12 text-center mb-10">

            <p class="text-gray-300 text-lg">
                ⏳ Waktu Sholat Berikutnya
            </p>

            <h2 class="text-4xl md:text-5xl font-bold mt-4">
                DZUHUR
            </h2>

            <div class="text-6xl md:text-7xl font-bold mt-5">
                {{ isset($timings) ? $timings['Dhuhr'] : '--:--' }}
            </div>

            <p class="text-green-300 mt-5">
                Countdown akan segera ditambahkan
            </p>

        </div>


        <!-- JUDUL -->
        <h2 class="text-2xl font-bold mb-5">
            🕌 Jadwal Sholat Hari Ini
        </h2>


        <!-- CARD JADWAL -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">


            <!-- SUBUH -->
            <div class="prayer-card glass p-6 rounded-3xl flex justify-between items-center">

                <div class="flex items-center gap-4">

                    <div class="text-3xl">
                        🌅
                    </div>

                    <div>
                        <p class="text-gray-300 text-sm">
                            Waktu Sholat
                        </p>

                        <h3 class="text-xl font-semibold">
                            Subuh
                        </h3>
                    </div>

                </div>

                <span class="text-2xl font-bold">
                    {{ isset($timings) ? $timings['Fajr'] : '--:--' }}
                </span>

            </div>


            <!-- DZUHUR -->
            <div class="prayer-card glass p-6 rounded-3xl flex justify-between items-center">

                <div class="flex items-center gap-4">

                    <div class="text-3xl">
                        ☀️
                    </div>

                    <div>
                        <p class="text-gray-300 text-sm">
                            Waktu Sholat
                        </p>

                        <h3 class="text-xl font-semibold">
                            Dzuhur
                        </h3>
                    </div>

                </div>

                <span class="text-2xl font-bold">
                    {{ isset($timings) ? $timings['Dhuhr'] : '--:--' }}
                </span>

            </div>


            <!-- ASHAR -->
            <div class="prayer-card glass p-6 rounded-3xl flex justify-between items-center">

                <div class="flex items-center gap-4">

                    <div class="text-3xl">
                        🌤️
                    </div>

                    <div>
                        <p class="text-gray-300 text-sm">
                            Waktu Sholat
                        </p>

                        <h3 class="text-xl font-semibold">
                            Ashar
                        </h3>
                    </div>

                </div>

                <span class="text-2xl font-bold">
                    {{ isset($timings) ? $timings['Asr'] : '--:--' }}
                </span>

            </div>


            <!-- MAGHRIB -->
            <div class="prayer-card glass p-6 rounded-3xl flex justify-between items-center">

                <div class="flex items-center gap-4">

                    <div class="text-3xl">
                        🌇
                    </div>

                    <div>
                        <p class="text-gray-300 text-sm">
                            Waktu Sholat
                        </p>

                        <h3 class="text-xl font-semibold">
                            Maghrib
                        </h3>
                    </div>

                </div>

                <span class="text-2xl font-bold">
                    {{ isset($timings) ? $timings['Maghrib'] : '--:--' }}
                </span>

            </div>


            <!-- ISYA -->
            <div class="prayer-card glass p-6 rounded-3xl flex justify-between items-center md:col-span-2">

                <div class="flex items-center gap-4">

                    <div class="text-3xl">
                        🌙
                    </div>

                    <div>
                        <p class="text-gray-300 text-sm">
                            Waktu Sholat
                        </p>

                        <h3 class="text-xl font-semibold">
                            Isya
                        </h3>
                    </div>

                </div>

                <span class="text-2xl font-bold">
                    {{ isset($timings) ? $timings['Isha'] : '--:--' }}
                </span>

            </div>

        </div>


        <!-- FOOTER -->
        <div class="text-center text-gray-400 mt-12 pb-5">

            <p>🕌 SholatKu</p>

            <p class="text-sm mt-2">
                Semoga hari ini penuh berkah
            </p>

        </div>

    </div>

</body>
</html>