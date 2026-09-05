# DSSC JARVIS User Management — fixed build

This version keeps the existing Laravel + Inertia + React architecture and fixes the main backend, security, data, UI, and tour issues found in the uploaded project.

## First run on Windows

1. Open this folder in VS Code.
2. Copy `.env.example` to `.env` if you do not already have an `.env` file.
3. Configure your database in `.env`.
4. Install PHP packages:

```bash
composer install
```

5. Install JavaScript packages:

```bash
npm install
```

6. If using the included SQLite setup, make sure `database/database.sqlite` exists. Then run:

```bash
php artisan migrate
php artisan db:seed
```

7. Start Laravel in one terminal:

```bash
php artisan serve
```

8. Start Vite in another terminal:

```bash
npm run dev
```

9. Open the Laravel URL shown by `php artisan serve`.

## Demo accounts created by the seeder

- Admin: `admin@dssc.local` / `password`
- Student: `student@dssc.local` / `password`
- Faculty: `faculty@dssc.local` / `password`

Change demo passwords before using the application for real data.

## CSV import format

Required columns:

`name,email,password,role`

Optional columns:

`student id,course,year level,employee id,department`

Roles are `admin`, `faculty`, or `student`.

## Important

Do not commit your real `.env`, `vendor`, or `node_modules` folders. They are intentionally excluded from the cleaned project package.
