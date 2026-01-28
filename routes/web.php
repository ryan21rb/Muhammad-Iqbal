<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Schedule; 
use App\Models\User; 
use App\Models\Infaq;
use App\Models\Visitor;
use Illuminate\Support\Carbon;
use Illuminate\Http\Request;

Carbon::setLocale('id');

// --- 1. HALAMAN DEPAN (PUBLIC) ---
Route::get('/', function (Request $request) {
    Visitor::firstOrCreate([
        'ip_address' => $request->ip(),
        'date' => Carbon::today()
    ]);
    return Inertia::render('Welcome');
});

Route::get('/program', function () { return Inertia::render('Program'); });
Route::get('/galeri', function () { return Inertia::render('Galeri'); });
Route::get('/donasi', function () { return Inertia::render('Donasi'); });

Route::get('/jadwal', function () {
    $schedules = Schedule::orderBy('date', 'asc')->get()->map(function($item) {
        return [
            'id' => $item->id,
            'title' => $item->title,
            'ustadz' => $item->ustadz,
            'date' => Carbon::parse($item->date)->format('d'),
            'month' => Carbon::parse($item->date)->format('M'),
            'time' => $item->time,
            'location' => $item->location,
            'category' => $item->category,
            'type' => $item->type,
        ];
    });
    return Inertia::render('Jadwal', [ 'dbSchedules' => $schedules ]);
});

// --- 2. DASHBOARD & PROFILE ---
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// --- 3. ADMIN AREA (SUPER POWER) ---
Route::middleware(['auth'])->group(function () {

    // A. HALAMAN ADMIN UTAMA
    Route::get('/admin', function () {
        if (auth()->user()->email !== 'admin@nurulilmi.id') { return redirect('/dashboard'); }

        // Log Aktivitas Gabungan
        $logs = User::latest()->take(3)->get()->map(function($u) {
            return ['user' => $u->name, 'action' => 'Mendaftar akun', 'time' => $u->created_at->diffForHumans(), 'type' => 'register', 'ts' => $u->created_at];
        })->concat(
            Schedule::latest()->take(3)->get()->map(function($s) {
                return ['user' => 'Admin', 'action' => 'Nambah jadwal', 'time' => $s->created_at->diffForHumans(), 'type' => 'create', 'ts' => $s->created_at];
            })
        )->sortByDesc('ts')->values();

        return Inertia::render('Admin', [
            'schedules' => Schedule::orderBy('date', 'desc')->get(),
            'users' => User::orderBy('created_at', 'desc')->get(), // DATA BARU: List User
            'infaqs' => Infaq::orderBy('created_at', 'desc')->get(), // DATA BARU: List Infaq
            'stats' => [
                'total_jamaah' => User::count(),
                'total_jadwal' => Schedule::count(),
                'total_infaq' => 'Rp ' . number_format(Infaq::sum('amount'), 0, ',', '.'),
                'pengunjung_hari_ini' => Visitor::whereDate('date', Carbon::today())->count(),
            ],
            'logs' => $logs
        ]);
    })->name('admin.index');

    // B. CRUD JADWAL
    Route::post('/admin/schedules', function (Request $request) {
        if (auth()->user()->email !== 'admin@nurulilmi.id') abort(403);
        $validated = $request->validate(['title'=>'required','ustadz'=>'required','date'=>'required','time'=>'required','location'=>'required','category'=>'required','type'=>'required']);
        Schedule::create($validated);
        return redirect()->back();
    })->name('admin.store');

    Route::delete('/admin/schedules/{id}', function ($id) {
        if (auth()->user()->email !== 'admin@nurulilmi.id') abort(403);
        Schedule::findOrFail($id)->delete();
        return redirect()->back();
    })->name('admin.delete');

    // C. CRUD INFAQ (KEUANGAN)
    Route::post('/admin/infaqs', function (Request $request) {
        if (auth()->user()->email !== 'admin@nurulilmi.id') abort(403);
        $validated = $request->validate(['name'=>'required','amount'=>'required|numeric','type'=>'required']);
        Infaq::create($validated);
        return redirect()->back();
    })->name('admin.infaq.store');

    Route::delete('/admin/infaqs/{id}', function ($id) {
        if (auth()->user()->email !== 'admin@nurulilmi.id') abort(403);
        Infaq::findOrFail($id)->delete();
        return redirect()->back();
    })->name('admin.infaq.delete');

    // D. CRUD USER (HAPUS JAMAAH)
    Route::delete('/admin/users/{id}', function ($id) {
        if (auth()->user()->email !== 'admin@nurulilmi.id') abort(403);
        $user = User::findOrFail($id);
        if($user->email === 'admin@nurulilmi.id') return redirect()->back(); // Jangan hapus diri sendiri
        $user->delete();
        return redirect()->back();
    })->name('admin.user.delete');
    
});

require __DIR__.'/auth.php';