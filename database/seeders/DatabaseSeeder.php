<?php

namespace Database\Seeders;

use App\Models\Schedule;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Masukkan data jadwal awal
        Schedule::create([
            'title' => 'Bedah Kitab Al-Hikam',
            'ustadz' => 'Ustadz Hanan Attaki',
            'date' => '2026-02-12',
            'time' => '18:30 - Selesai',
            'location' => 'Masjid Utama Nurul Ilmi',
            'category' => 'Umum',
            'type' => 'Offline'
        ]);

        Schedule::create([
            'title' => 'Fiqih Wanita: Darah Kebiasaan',
            'ustadz' => 'Ustadzah Halimah Alaydrus',
            'date' => '2026-02-14',
            'time' => '09:00 - 11:00 WIB',
            'location' => 'Aula Siti Khadijah',
            'category' => 'Akhwat',
            'type' => 'Offline'
        ]);
        
        Schedule::create([
            'title' => 'Series Sirah Nabawiyah',
            'ustadz' => 'Ustadz Adi Hidayat',
            'date' => '2026-02-15',
            'time' => '20:00 WIB',
            'location' => 'Live Youtube',
            'category' => 'Umum',
            'type' => 'Online'
        ]);
    }
}