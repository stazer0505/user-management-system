<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\FacultyProfile;
use App\Models\StudentProfile;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Response;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Throwable;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $status = $request->input('status', 'active') === 'trashed' ? 'trashed' : 'active';
        $query = User::with(['studentProfile', 'facultyProfile']);

        if ($status === 'trashed') $query->onlyTrashed();
        if ($search !== '') {
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('email', 'like', "%{$search}%"));
        }

        return Inertia::render('Users/Index', [
            'users' => $query->latest()->paginate(10)->withQueryString(),
            'activityLogs' => ActivityLog::with('user:id,name')->latest()->take(6)->get(),
            'filters' => ['search' => $search, 'status' => $status],
            'flash' => ['success' => session('success'), 'error' => session('error')],
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateCreate($request);
        try {
            DB::transaction(function () use ($data) {
                $user = User::create(['name' => $data['name'], 'email' => strtolower($data['email']), 'password' => Hash::make($data['password']), 'role' => $data['role']]);
                $this->syncProfile($user, $data);
                $this->log('created_user', "Created account for {$user->name} ({$user->role}).");
            });
        } catch (Throwable $e) {
            report($e);
            return back()->with('error', 'The user could not be created. No changes were saved.');
        }
        return back()->with('success', 'User created successfully.');
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['required', 'in:admin,faculty,student'],
        ]);

        if ($user->is(Auth::user()) && $data['role'] !== 'admin') return back()->with('error', 'You cannot remove administrator access from your own account.');

        try {
            DB::transaction(function () use ($data, $user) {
                $user->update(['name' => $data['name'], 'email' => strtolower($data['email']), 'role' => $data['role']]);
                $this->syncProfile($user, $data);
                $this->log('updated_user', "Updated {$user->name}'s account details.");
            });
        } catch (Throwable $e) {
            report($e);
            return back()->with('error', 'The user could not be updated. No changes were saved.');
        }
        return back()->with('success', 'User updated successfully.');
    }

    public function destroy(User $user)
    {
        if ($user->is(Auth::user())) return back()->with('error', 'You cannot delete your own account from User Management.');
        $name = $user->name;
        $user->delete();
        $this->log('deleted_user', "Moved {$name}'s account to the trash.");
        return back()->with('success', "{$name} was moved to the trash.");
    }

    public function restore(int $id)
    {
        $user = User::onlyTrashed()->findOrFail($id);
        $user->restore();
        $this->log('restored_user', "Restored {$user->name}'s account.");
        return back()->with('success', "{$user->name} was restored.");
    }

    public function forceDelete(int $id)
    {
        $user = User::onlyTrashed()->findOrFail($id);
        if ($user->is(Auth::user())) return back()->with('error', 'You cannot permanently delete your own account.');
        $name = $user->name;
        $user->forceDelete();
        $this->log('force_deleted_user', "Permanently deleted {$name}'s account.");
        return back()->with('success', "{$name} was permanently deleted.");
    }

    public function export(Request $request)
    {
        $status = $request->input('status', 'active') === 'trashed' ? 'trashed' : 'active';
        $query = User::with(['studentProfile', 'facultyProfile']);
        if ($status === 'trashed') $query->onlyTrashed();
        $users = $query->latest()->get();
        $filename = 'dssc_users_'.now()->format('Y-m-d_H-i-s').'.csv';

        return Response::streamDownload(function () use ($users) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['Name','Email','Role','Student ID','Course','Year Level','Employee ID','Department','Created At','Deleted At']);
            foreach ($users as $user) {
                fputcsv($file, [$user->name, $user->email, $user->role, $user->studentProfile?->student_id ?? '', $user->studentProfile?->course ?? '', $user->studentProfile?->year_level ?? '', $user->facultyProfile?->employee_id ?? '', $user->facultyProfile?->department ?? '', $user->created_at?->format('Y-m-d H:i:s') ?? '', $user->deleted_at?->format('Y-m-d H:i:s') ?? '']);
            }
            fclose($file);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8', 'Cache-Control' => 'no-store']);
    }

    public function import(Request $request)
    {
        $request->validate(['csv_file' => ['required', 'file', 'mimes:csv,txt', 'max:2048']]);
        $handle = fopen($request->file('csv_file')->getRealPath(), 'r');
        if (!$handle) return back()->with('error', 'The CSV file could not be opened.');

        $header = array_map(fn ($v) => strtolower(trim((string) $v)), fgetcsv($handle) ?: []);
        $required = ['name', 'email', 'password', 'role'];
        foreach ($required as $column) {
            if (!in_array($column, $header, true)) { fclose($handle); return back()->with('error', "CSV is missing the required '{$column}' column."); }
        }
        $columns = array_flip($header);
        $imported = 0; $skipped = 0;

        while (($row = fgetcsv($handle, 2000, ',')) !== false) {
            if (!count(array_filter($row, fn ($v) => trim((string) $v)))) continue;
            $name = $this->csv($columns, $row, 'name');
            $email = strtolower($this->csv($columns, $row, 'email'));
            $password = $this->csv($columns, $row, 'password');
            $role = $this->csv($columns, $row, 'role');
            if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) { $skipped++; continue; }
            if (!in_array($role, ['admin','faculty','student'], true)) $role = 'student';
            if (User::withTrashed()->where('email', $email)->exists()) { $skipped++; continue; }

            try {
                DB::transaction(function () use ($name, $email, $password, $role, $columns, $row) {
                    $user = User::create(['name' => $name, 'email' => $email, 'password' => Hash::make($password ?: 'dssc1234'), 'role' => $role]);
                    $data = [
                        'student_id' => $this->csv($columns, $row, 'student id'),
                        'course' => $this->csv($columns, $row, 'course'),
                        'year_level' => (int) ($this->csv($columns, $row, 'year level') ?: 1),
                        'employee_id' => $this->csv($columns, $row, 'employee id'),
                        'department' => $this->csv($columns, $row, 'department'),
                    ];
                    if ($role === 'student' && $data['student_id']) StudentProfile::create(['user_id' => $user->id, 'student_id' => $data['student_id'], 'course' => $data['course'] ?: 'Not specified', 'year_level' => max(1, min(4, $data['year_level']))]);
                    if ($role === 'faculty' && $data['employee_id']) FacultyProfile::create(['user_id' => $user->id, 'employee_id' => $data['employee_id'], 'department' => $data['department'] ?: 'Not specified']);
                });
                $imported++;
            } catch (Throwable $e) { report($e); $skipped++; }
        }
        fclose($handle);
        $this->log('batch_imported_users', "Imported {$imported} user(s); skipped {$skipped} row(s).");
        return back()->with('success', "Import complete: {$imported} imported, {$skipped} skipped.");
    }

    private function validateCreate(Request $request): array
    {
        return $request->validate([
            'name' => ['required','string','max:255'], 'email' => ['required','string','lowercase','email','max:255','unique:users,email'], 'password' => ['required','string','min:8'], 'role' => ['required','in:admin,faculty,student'],
            'student_id' => ['nullable','required_if:role,student','string','max:100','unique:student_profiles,student_id'], 'course' => ['nullable','required_if:role,student','string','max:255'], 'year_level' => ['nullable','required_if:role,student','integer','min:1','max:4'],
            'employee_id' => ['nullable','required_if:role,faculty','string','max:100','unique:faculty_profiles,employee_id'], 'department' => ['nullable','required_if:role,faculty','string','max:255'],
        ]);
    }

    private function syncProfile(User $user, array $data): void
    {
        if ($user->role === 'student') {
            FacultyProfile::where('user_id', $user->id)->delete();
            if (!empty($data['student_id'])) StudentProfile::updateOrCreate(['user_id' => $user->id], ['student_id' => $data['student_id'], 'course' => $data['course'] ?? 'Not specified', 'year_level' => (int) ($data['year_level'] ?? 1)]);
        } elseif ($user->role === 'faculty') {
            StudentProfile::where('user_id', $user->id)->delete();
            if (!empty($data['employee_id'])) FacultyProfile::updateOrCreate(['user_id' => $user->id], ['employee_id' => $data['employee_id'], 'department' => $data['department'] ?? 'Not specified']);
        } else {
            StudentProfile::where('user_id', $user->id)->delete(); FacultyProfile::where('user_id', $user->id)->delete();
        }
    }

    private function csv(array $columns, array $row, string $name): string { return trim((string) ($row[$columns[$name]] ?? '')); }
    private function log(string $action, string $description): void { ActivityLog::create(['user_id' => Auth::id(), 'action' => $action, 'description' => $description]); }
}
