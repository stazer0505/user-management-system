import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import IronManBackground from '@/Components/IronManBackground';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <IronManBackground />

            <nav className="relative z-50 border-b border-cyan-500/20 bg-slate-950/85 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-20 items-center justify-between">

                        <div className="flex items-center gap-10">

                            <Link
                                href="/"
                                className="group flex items-center gap-3"
                            >
                                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_15px_rgba(34,211,238,0.25)] transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
                                    <div className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
                                    <div className="absolute inset-1 rounded-full border border-cyan-400/20" />
                                </div>

                                <div>
                                    <div className="text-sm font-black tracking-[0.3em] text-cyan-300">
                                        VP
                                    </div>

                                    <div className="text-[8px] tracking-[0.25em] text-slate-600">
                                        SYSTEMS
                                    </div>
                                </div>
                            </Link>

                            {/* DESKTOP NAVIGATION */}
                            <div className="hidden items-center gap-2 sm:flex">

                                <NavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard')}
                                >
                                    <span className="flex items-center gap-2">
                                        <span>◈</span>
                                        Dashboard
                                    </span>
                                </NavLink>

                                <NavLink
                                    href={route('users.index')}
                                    active={route().current('users.*')}
                                >
                                    <span className="flex items-center gap-2">
                                        <span>◎</span>
                                        Users
                                    </span>
                                </NavLink>

                            </div>
                        </div>

                        {/* USER PROFILE */}
                        <div className="hidden sm:flex sm:items-center">
                            <div className="relative z-50">
                                <Dropdown>

                                    <Dropdown.Trigger>
                                        <button
                                            type="button"
                                            className="group flex items-center gap-3 rounded-2xl border border-cyan-500/30 bg-slate-900/80 px-3 py-2 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/10 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]"
                                        >
                                            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/60 bg-cyan-500/10 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                                                <span className="text-sm font-black">
                                                    {user.name?.charAt(0).toUpperCase()}
                                                </span>

                                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-950 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                                            </div>

                                            <div className="hidden text-left lg:block">
                                                <div className="max-w-[130px] truncate text-xs font-black uppercase tracking-wider text-cyan-300">
                                                    {user.name}
                                                </div>

                                                <div className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-slate-500">
                                                    {user.role || 'USER'}
                                                </div>
                                            </div>

                                            <svg
                                                className="h-4 w-4 text-cyan-400"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </button>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content
                                        align="right"
                                        width="64"
                                        contentClasses="overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-950/95 p-0 shadow-[0_0_35px_rgba(34,211,238,0.18)] backdrop-blur-xl"
                                    >
                                        <div className="border-b border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-transparent px-5 py-5">
                                            <div className="flex items-center gap-4">

                                                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cyan-400/60 bg-cyan-500/10 text-cyan-300">
                                                    <span className="text-xl font-black">
                                                        {user.name?.charAt(0).toUpperCase()}
                                                    </span>

                                                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-emerald-400" />
                                                </div>

                                                <div className="min-w-0">
                                                    <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.3em] text-cyan-500">
                                                        Identity Verified
                                                    </div>

                                                    <div className="truncate text-sm font-black uppercase tracking-wider text-cyan-200">
                                                        {user.name}
                                                    </div>

                                                    <div className="truncate text-xs text-slate-500">
                                                        {user.email}
                                                    </div>

                                                    <div className="mt-2 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                                                        ● {user.role || 'USER'} ACCESS
                                                    </div>
                                                </div>

                                            </div>
                                        </div>

                                        <div className="p-2">

                                            <Dropdown.Link
                                                href={route('profile.edit')}
                                                className="group flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 hover:bg-cyan-500/10"
                                            >
                                                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">
                                                    ⚙
                                                </div>

                                                <div>
                                                    <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                                                        Profile
                                                    </div>

                                                    <div className="mt-0.5 text-[8px] uppercase tracking-[0.2em] text-slate-600">
                                                        Account Settings
                                                    </div>
                                                </div>
                                            </Dropdown.Link>

                                            <div className="my-1 border-t border-slate-800" />

                                            <Dropdown.Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                className="group flex w-full items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 hover:bg-rose-500/10"
                                            >
                                                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-400">
                                                    ↪
                                                </div>

                                                <div>
                                                    <div className="text-xs font-bold uppercase tracking-wider text-rose-400">
                                                        Log Out
                                                    </div>

                                                    <div className="mt-0.5 text-[8px] uppercase tracking-[0.2em] text-slate-600">
                                                        End Current Session
                                                    </div>
                                                </div>
                                            </Dropdown.Link>

                                        </div>
                                    </Dropdown.Content>

                                </Dropdown>
                            </div>
                        </div>

                        {/* MOBILE BUTTON */}
                        <div className="-mr-2 flex items-center sm:hidden">
                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState
                                    )
                                }
                                className="inline-flex items-center justify-center rounded-xl border border-cyan-500/20 bg-slate-900 p-2 text-cyan-400 transition hover:border-cyan-400 hover:bg-cyan-500/10"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    {!showingNavigationDropdown ? (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    ) : (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    )}
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>

                {/* MOBILE MENU */}
                <div
                    className={
                        (showingNavigationDropdown ? 'block' : 'hidden') +
                        ' sm:hidden border-t border-cyan-500/20 bg-slate-950/95 backdrop-blur-xl'
                    }
                >
                    <div className="space-y-1 px-3 pb-3 pt-3">

                        <ResponsiveNavLink
                            href={route('dashboard')}
                            active={route().current('dashboard')}
                        >
                            ◈ Dashboard
                        </ResponsiveNavLink>

                        <ResponsiveNavLink
                            href={route('users.index')}
                            active={route().current('users.*')}
                        >
                            ◎ Users
                        </ResponsiveNavLink>

                    </div>

                    <div className="border-t border-cyan-500/10 px-4 pb-4 pt-4">

                        <div className="flex items-center gap-3">
                            <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-500/10 text-cyan-300">
                                <span className="font-black">
                                    {user.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>

                            <div className="min-w-0">
                                <div className="truncate text-sm font-bold uppercase tracking-wider text-cyan-300">
                                    {user.name}
                                </div>

                                <div className="truncate text-xs text-slate-500">
                                    {user.email}
                                </div>

                                <div className="mt-1 text-[9px] font-bold uppercase tracking-widest text-emerald-400">
                                    ● {user.role || 'USER'} ACCESS
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 space-y-1">

                            <ResponsiveNavLink
                                href={route('profile.edit')}
                            >
                                ⚙ Profile
                            </ResponsiveNavLink>

                            <ResponsiveNavLink
                                method="post"
                                href={route('logout')}
                                as="button"
                            >
                                ↪ Log Out
                            </ResponsiveNavLink>

                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="relative z-10 border-b border-cyan-500/10 bg-slate-950/40 backdrop-blur-sm">
                    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="relative z-10">
                {children}
            </main>
        </div>
    );
}