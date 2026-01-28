<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->string('title');        // Judul Kajian
            $table->string('ustadz');       // Nama Ustadz
            $table->date('date');           // Tanggal (YYYY-MM-DD)
            $table->string('time');         // Jam (misal: 18:30 WIB)
            $table->string('location');     // Tempat
            $table->string('category');     // Umum, Ikhwan, Akhwat
            $table->string('type');         // Offline/Online
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('schedules');
    }
};
