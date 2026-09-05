import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InteractiveTour from '@/Components/InteractiveTour';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

const cards = [
    {
        key: 'total',
        label: 'Total Users',
        icon: '◉',
        description: 'All registered accounts',
    },
    {
        key: 'students',
        label: 'Students',
        icon: '◇',
        description: 'Student accounts',
    },
    {
        key: 'faculty',
        label: 'Faculty',
        icon: '△',
        description: 'Faculty accounts',
    },
    {
        key: 'admins',
        label: 'Administrators',
        icon: '⬡',
        description: 'System administrators',
    },
];

export default function Dashboard({
    auth,
    stats = {},
    recentUsers = [],
    activityLogs = [],
}) {
    return (
        <AuthenticatedLayout>
            <Head title="JARVAI Command Center" />

            <div className="min-h-[calc(100vh-4rem)] px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* HERO */}
                    <section
                        id="tour-dashboard-hero"
                        className="hud-panel relative overflow-hidden rounded-3xl p-6 sm:p-8"
                    >
                        {/* Decorative circles */}
                        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-cyan-400/20 bg-cyan-400/5" />

                        <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full border border-cyan-400/10 bg-cyan-400/5" />

                        <div className="relative z-10">
                            <p className="hud-kicker">
                                DSSC // SECURE PERSONNEL NETWORK
                            </p>

                            <h1 className="mt-2 text-3xl font-black uppercase tracking-[0.12em] text-cyan-100 sm:text-5xl">
                                JARVAI Command Center
                            </h1>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                                Welcome back,{' '}
                                <span className="font-bold text-cyan-300">
                                    {auth.user.name}
                                </span>
                                . Monitor users, manage access levels, and
                                keep the directory synchronized.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    id="tour-dashboard-users"
                                    href={route('users.index')}
                                    className="hud-button-primary"
                                >
                                    Open User Directory
                                </Link>

                                <Link
                                    id="tour-dashboard-profile"
                                    href={route('profile.edit')}
                                    className="hud-button-secondary"
                                >
                                    System Profile
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* STATISTICS */}
                    <section
                        id="tour-dashboard-stats"
                        className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                    >
                        {cards.map((card, index) => (
                            <motion.div
                                key={card.key}
                                initial={{
                                    opacity: 0,
                                    y: 20,
                                    scale: 0.96,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                }}
                                transition={{
                                    delay: index * 0.08,
                                    duration: 0.5,
                                    ease: 'easeOut',
                                }}
                                whileHover={{
                                    y: -6,
                                    scale: 1.02,
                                }}
                                className={`hud-panel dashboard-stat-card stat-${card.key} group relative overflow-hidden rounded-2xl p-5`}
                            >
                                {/* Glow */}
                                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-400/5 blur-2xl transition-all duration-500 group-hover:bg-cyan-400/10" />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between">
                                        <span className="hud-kicker">
                                            {card.label}
                                        </span>

                                        <span className="dashboard-stat-icon text-xl text-cyan-300">
                                            {card.icon}
                                        </span>
                                    </div>

                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            scale: 0.8,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                        }}
                                        transition={{
                                            delay: index * 0.08 + 0.2,
                                            duration: 0.4,
                                        }}
                                        className="dashboard-stat-number mt-4 text-3xl font-black text-white"
                                    >
                                        {stats[card.key] ?? 0}
                                    </motion.div>

                                    <p className="mt-1 text-[10px] text-slate-600">
                                        {card.description}
                                    </p>

                                    <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-800">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: '72%' }}
                                            transition={{
                                                duration: 1,
                                                delay: index * 0.08 + 0.3,
                                                ease: 'easeOut',
                                            }}
                                            className="dashboard-stat-progress h-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.8)]"
                                        />
                                    </div>

                                    <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">
                                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,.9)]" />

                                        System Active
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </section>

                    {/* LOWER DASHBOARD */}
                    <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_.8fr]">

                        {/* RECENT USERS */}
                        <section
                            id="tour-dashboard-recent"
                            className="hud-panel rounded-3xl p-5 sm:p-6"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="hud-kicker">
                                        LIVE DIRECTORY FEED
                                    </p>

                                    <h2 className="mt-1 text-lg font-black uppercase tracking-wider text-cyan-100">
                                        Recent Personnel
                                    </h2>
                                </div>

                                <Link
                                    href={route('users.index')}
                                    className="text-xs font-bold uppercase tracking-widest text-cyan-300 transition hover:text-cyan-100"
                                >
                                    View All →
                                </Link>
                            </div>

                            <div className="space-y-3">
                                {recentUsers.length ? (
                                    recentUsers.map((user, index) => (
                                        <motion.div
                                            key={user.id}
                                            initial={{
                                                opacity: 0,
                                                x: -10,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            transition={{
                                                delay: index * 0.06,
                                            }}
                                            className="hud-row"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/5 text-xs font-black text-cyan-300">
                                                    {user.name
                                                        ?.charAt(0)
                                                        ?.toUpperCase() || '?'}
                                                </div>

                                                <div className="min-w-0">
                                                    <div className="truncate font-bold text-slate-100">
                                                        {user.name}
                                                    </div>

                                                    <div className="truncate text-xs text-slate-500">
                                                        {user.email}
                                                    </div>
                                                </div>
                                            </div>

                                            <span className="hud-badge">
                                                {user.role}
                                            </span>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="rounded-xl border border-cyan-400/10 bg-black/20 p-8 text-center">
                                        <div className="text-2xl text-cyan-900">
                                            ◎
                                        </div>

                                        <p className="mt-2 text-sm text-slate-500">
                                            No personnel records yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* ACTIVITY */}
                        <section
                            id="tour-dashboard-activity"
                            className="hud-panel rounded-3xl p-5 sm:p-6"
                        >
                            <div>
                                <p className="hud-kicker">
                                    SYSTEM TELEMETRY
                                </p>

                                <h2 className="mt-1 text-lg font-black uppercase tracking-wider text-cyan-100">
                                    Activity Log
                                </h2>
                            </div>

                            <div className="mt-5 space-y-4">
                                {activityLogs.length ? (
                                    activityLogs.map((log, index) => (
                                        <motion.div
                                            key={log.id}
                                            initial={{
                                                opacity: 0,
                                                x: 10,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            transition={{
                                                delay: index * 0.06,
                                            }}
                                            className="border-l border-cyan-500/30 pl-3"
                                        >
                                            <p className="text-xs leading-5 text-slate-300">
                                                {log.description}
                                            </p>

                                            <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-600">
                                                {log.user?.name || 'SYSTEM'}{' '}
                                                ·{' '}
                                                {new Date(
                                                    log.created_at
                                                ).toLocaleString()}
                                            </p>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="rounded-xl border border-cyan-400/10 bg-black/20 p-8 text-center">
                                        <div className="text-2xl text-cyan-900">
                                            ◌
                                        </div>

                                        <p className="mt-2 text-sm text-slate-500">
                                            No activity recorded yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* SYSTEM STATUS */}
                    <section className="mt-6 grid gap-4 sm:grid-cols-3">
                        <SystemStatus
                            label="Database"
                            value="ONLINE"
                        />

                        <SystemStatus
                            label="Authentication"
                            value="SECURED"
                        />

                        <SystemStatus
                            label="JARVAI Core"
                            value="ACTIVE"
                        />
                    </section>
                </div>
            </div>

            {/* INTERACTIVE TOUR */}
            <InteractiveTour
                page="dashboard"
                authRole={auth.user.role}
            />
        </AuthenticatedLayout>
    );
}

function SystemStatus({ label, value }) {
    return (
        <div className="hud-panel rounded-2xl p-4">
            <div className="flex items-center justify-between">
                <span className="hud-kicker">
                    {label}
                </span>

                <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.9)]" />

                    {value}
                </span>
            </div>
        </div>
    );
}