<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'total' => User::count(),
                'students' => User::where('role', 'student')->count(),
                'faculty' => User::where('role', 'faculty')->count(),
                'admins' => User::where('role', 'admin')->count(),
                'trashed' => User::onlyTrashed()->count(),
            ],
            'recentUsers' => User::with(['studentProfile', 'facultyProfile'])->latest()->take(6)->get(),
            'activityLogs' => ActivityLog::with('user:id,name')->latest()->take(6)->get(),
        ]);
    }
}
