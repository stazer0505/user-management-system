<?php

namespace Database\Seeders;

use App\Models\FacultyProfile;
use App\Models\StudentProfile;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@dssc.local'],
            ['name' => 'DSSC Administrator', 'password' => Hash::make('password'), 'role' => 'admin', 'email_verified_at' => now()]
        );

        $student = User::updateOrCreate(
            ['email' => 'student@dssc.local'],
            ['name' => 'Demo Student', 'password' => Hash::make('password'), 'role' => 'student', 'email_verified_at' => now()]
        );
        StudentProfile::updateOrCreate(
            ['user_id' => $student->id],
            ['student_id' => 'DSSC-DEMO-001', 'course' => 'BS Information Technology', 'year_level' => 3]
        );

        $faculty = User::updateOrCreate(
            ['email' => 'faculty@dssc.local'],
            ['name' => 'Demo Faculty', 'password' => Hash::make('password'), 'role' => 'faculty', 'email_verified_at' => now()]
        );
        FacultyProfile::updateOrCreate(
            ['user_id' => $faculty->id],
            ['employee_id' => 'FAC-DEMO-001', 'department' => 'Institute of Computing']
        );
    }
}
