import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
    MapPin,
    Clock3,
    Sunrise,
    Sun,
    Sunset,
    Moon,
    LoaderCircle,
} from 'lucide-react';

import {
    Card,
    CardContent,
} from '@/components/ui/card';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';


export default function Dashboard() {

    const cities = [
        'Purwakarta',
        'Bandung',
        'Jakarta',
        'Bekasi',
        'Bogor',
        'Karawang',
        'Cirebon',
        'Subang',
        'Tasikmalaya',
    ];

    const prayerIcons = {
        Subuh: Sunrise,
        Dzuhur: Sun,
        Ashar: Sun,
        Maghrib: Sunset,
        Isya: Moon,
    };

    const [city, setCity] = useState('Purwakarta');
    const [prayers, setPrayers] = useState([]);
    const [nextPrayer, setNextPrayer] = useState(null);
    const [countdown, setCountdown] = useState('--:--:--');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [date, setDate] = useState('');
    const [hijri, setHijri] = useState('');

    // Ambil jadwal sholat dari Laravel
    useEffect(() => {

        const getJadwal = async () => {

            setLoading(true);
            setError('');

            try {

                const response = await fetch(
                    `/jadwal-sholat-data?city=${encodeURIComponent(city)}`
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Gagal mengambil jadwal'
                    );
                }

                const prayerList = Object.entries(
                    data.timings
                ).map(([name, time]) => ({
                    name,
                    time: time.substring(0, 5),
                }));

                setPrayers(prayerList);
                setDate(data.date?.gregorian || '');
                setHijri(data.date?.hijri || '');

            } catch (err) {

                console.error(err);

                setError(
                    'Jadwal sholat gagal dimuat. Periksa koneksi internet.'
                );

                setPrayers([]);

            } finally {

                setLoading(false);

            }

        };

        getJadwal();

    }, [city]);


    // Countdown sholat berikutnya
    useEffect(() => {

        if (prayers.length === 0) return;

        const updateCountdown = () => {

            const now = new Date();
            let next = null;

            for (const prayer of prayers) {

                const [hour, minute] =
                    prayer.time.split(':').map(Number);

                const prayerTime = new Date();

                prayerTime.setHours(
                    hour,
                    minute,
                    0,
                    0
                );

                if (prayerTime > now) {

                    next = {
                        ...prayer,
                        date: prayerTime,
                    };

                    break;
                }
            }

            // Jika semua jadwal hari ini sudah lewat
            if (!next) {

                const firstPrayer = prayers[0];

                const [hour, minute] =
                    firstPrayer.time.split(':').map(Number);

                const tomorrow = new Date();

                tomorrow.setDate(
                    tomorrow.getDate() + 1
                );

                tomorrow.setHours(
                    hour,
                    minute,
                    0,
                    0
                );

                next = {
                    ...firstPrayer,
                    date: tomorrow,
                };
            }

            setNextPrayer(next);

            const difference =
                next.date.getTime() - now.getTime();

            const hours = Math.floor(
                difference / (1000 * 60 * 60)
            );

            const minutes = Math.floor(
                (difference % (1000 * 60 * 60)) /
                (1000 * 60)
            );

            const seconds = Math.floor(
                (difference % (1000 * 60)) /
                1000
            );

            setCountdown(
                `${String(hours).padStart(2, '0')}:` +
                `${String(minutes).padStart(2, '0')}:` +
                `${String(seconds).padStart(2, '0')}`
            );
        };

        updateCountdown();

        const interval = setInterval(
            updateCountdown,
            1000
        );

        return () => clearInterval(interval);

    }, [prayers]);


    return (
        <>
            <Head title="SholatKu" />

            <main className="min-h-screen bg-slate-950 text-white">

                <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950">

                    <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">

                        {/* HEADER */}
                        <motion.header
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center"
                        >

                            <div>

                                <div className="flex items-center gap-3">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 text-2xl shadow-lg">
                                        🕌
                                    </div>

                                    <div>
                                        <h1 className="text-3xl font-bold">
                                            SholatKu
                                        </h1>

                                        <p className="text-sm text-slate-400">
                                            Jadwal sholat harian
                                        </p>
                                    </div>

                                </div>

                            </div>


                            {/* SELECT KOTA */}
                            <div className="w-full md:w-56">

                                <Select
                                    value={city}
                                    onValueChange={setCity}
                                >

                                    <SelectTrigger className="w-full border-white/10 bg-white/10 text-white backdrop-blur-xl">

                                        <MapPin className="mr-2 h-4 w-4 text-emerald-400" />

                                        <SelectValue />

                                    </SelectTrigger>

                                    <SelectContent>

                                        {cities.map((item) => (

                                            <SelectItem
                                                key={item}
                                                value={item}
                                            >
                                                {item}
                                            </SelectItem>

                                        ))}

                                    </SelectContent>

                                </Select>

                            </div>

                        </motion.header>


                        {/* JUDUL */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="mb-8 text-center"
                        >

                            <p className="text-sm font-medium text-emerald-400">
                                JADWAL SHOLAT HARI INI
                            </p>

                            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
                                {date || 'Memuat tanggal...'}
                            </h2>

                            {hijri && (
                                <p className="mt-2 text-slate-400">
                                    🌙 {hijri}
                                </p>
                            )}

                        </motion.div>


                        {/* ERROR */}
                        {error && (

                            <Card className="mb-6 border-red-500/30 bg-red-500/10 text-red-200">

                                <CardContent className="p-4 text-center">
                                    {error}
                                </CardContent>

                            </Card>

                        )}


                        {/* HERO */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >

                            <Card className="mb-10 overflow-hidden border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur-xl">

                                <CardContent className="relative p-8 text-center md:p-12">

                                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400" />

                                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/20">

                                        <Clock3 className="h-8 w-8 text-emerald-400" />

                                    </div>

                                    <p className="text-slate-400">
                                        WAKTU SHOLAT BERIKUTNYA
                                    </p>

                                    <h2 className="mt-3 text-4xl font-bold md:text-6xl">
                                        {loading
                                            ? 'Memuat...'
                                            : nextPrayer?.name || '--'}
                                    </h2>

                                    <p className="mt-3 text-xl text-slate-300">
                                        Pukul {nextPrayer?.time || '--:--'}
                                    </p>

                                    <div className="mt-8 text-5xl font-bold tracking-widest text-emerald-400 md:text-7xl">
                                        {countdown}
                                    </div>

                                    <p className="mt-3 text-sm text-slate-400">
                                        menuju waktu sholat berikutnya
                                    </p>

                                </CardContent>

                            </Card>

                        </motion.div>


                        {/* LIST JADWAL */}
                        <div className="mb-5 flex items-center gap-3">

                            <div className="h-8 w-1 rounded-full bg-emerald-400" />

                            <h2 className="text-2xl font-bold">
                                Jadwal Hari Ini
                            </h2>

                        </div>


                        {loading ? (

                            <div className="py-12 text-center text-slate-400">

                                <LoaderCircle className="mx-auto mb-4 h-8 w-8 animate-spin" />

                                Memuat jadwal sholat...

                            </div>

                        ) : (

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                                {prayers.map((prayer, index) => {

                                    const Icon =
                                        prayerIcons[prayer.name] ||
                                        Clock3;

                                    const isNext =
                                        nextPrayer?.name ===
                                        prayer.name;

                                    return (

                                        <motion.div
                                            key={prayer.name}
                                            initial={{
                                                opacity: 0,
                                                y: 20,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            transition={{
                                                delay:
                                                    index * 0.08,
                                            }}
                                            whileHover={{
                                                y: -4,
                                            }}
                                        >

                                            <Card
                                                className={`border-white/10 text-white backdrop-blur-xl transition ${
                                                    isNext
                                                        ? 'bg-emerald-400/15 ring-1 ring-emerald-400/50'
                                                        : 'bg-white/10'
                                                }`}
                                            >

                                                <CardContent className="flex items-center justify-between p-6">

                                                    <div className="flex items-center gap-4">

                                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">

                                                            <Icon className="h-6 w-6 text-emerald-400" />

                                                        </div>

                                                        <div>

                                                            <p className="text-sm text-slate-400">
                                                                Waktu Sholat
                                                            </p>

                                                            <h3 className="text-xl font-semibold">
                                                                {prayer.name}
                                                            </h3>

                                                        </div>

                                                    </div>

                                                    <div className="text-xl font-bold text-emerald-300">

                                                        {prayer.time}

                                                    </div>

                                                </CardContent>

                                            </Card>

                                        </motion.div>

                                    );
                                })}

                            </div>

                        )}


                        {/* FOOTER */}
                        <footer className="mt-16 border-t border-white/10 pt-8 text-center">

                            <p className="font-semibold">
                                🕌 SholatKu
                            </p>

                            <p className="mt-2 text-sm text-slate-500">
                                Jadwal sholat untuk membantu menjaga waktu ibadah,by wikabima
                            </p>

                        </footer>

                    </div>

                </div>

            </main>
        </>
    );
}