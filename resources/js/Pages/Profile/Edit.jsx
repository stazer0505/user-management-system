
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';

import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    const { auth } = usePage().props;
    const user = auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-3">
                    <div className="jarvis-header-icon">
                        <span>◈</span>
                    </div>

                    <div>
                        <p className="jarvis-section-label">
                            VP SYSTEM // IDENTITY
                        </p>

                        <h2 className="text-xl font-bold tracking-wider text-cyan-300">
                            USER PROFILE
                        </h2>
                    </div>
                </div>
            }
        >
            <Head title="Profile" />

            <div className="min-h-screen py-8">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

                    {/* PROFILE HEADER */}
                    <div className="jarvis-profile-card mb-6">
                        <div className="jarvis-profile-glow"></div>

                        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                            {/* USER INFORMATION */}
                            <div className="flex items-center gap-5">

                                {/* AVATAR */}
                                <div className="relative">
                                    <div className="jarvis-avatar-large">
                                        {user?.name?.charAt(0)?.toUpperCase()}
                                    </div>

                                    <span className="jarvis-online-dot"></span>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
                                        IDENTITY VERIFIED
                                    </p>

                                    <h1 className="mt-1 text-2xl font-bold tracking-wide text-white">
                                        {user?.name}
                                    </h1>

                                    <p className="mt-1 text-sm text-slate-400">
                                        {user?.email}
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <span className="jarvis-role-badge">
                                            {user?.role?.toUpperCase() || 'USER'}
                                        </span>

                                        <span className="jarvis-status-badge">
                                            ● SYSTEM ACTIVE
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* SYSTEM INFO */}
                            <div className="jarvis-system-info">
                                <div>
                                    <span>ACCESS LEVEL</span>

                                    <strong>
                                        {user?.role?.toUpperCase() || 'USER'}
                                    </strong>
                                </div>

                                <div>
                                    <span>STATUS</span>

                                    <strong className="text-emerald-400">
                                        ONLINE
                                    </strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PAGE TITLE */}
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.3em] text-cyan-500">
                                JARVAI CONTROL PANEL
                            </p>

                            <h2 className="mt-1 text-lg font-bold tracking-wider text-white">
                                ACCOUNT SETTINGS
                            </h2>
                        </div>

                        <div className="hidden items-center gap-2 sm:flex">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400"></span>

                            <span className="text-xs tracking-widest text-slate-500">
                                SECURE CONNECTION
                            </span>
                        </div>
                    </div>

                    {/* PROFILE INFORMATION */}
                    <section className="jarvis-settings-card mb-6">
                        <div className="jarvis-card-header">
                            <div className="jarvis-card-icon">
                                ◉
                            </div>

                            <div>
                                <h3 className="jarvis-card-title">
                                    PROFILE INFORMATION
                                </h3>

                                <p className="jarvis-card-subtitle">
                                    Update your identity and contact information
                                </p>
                            </div>
                        </div>

                        <div className="jarvis-form-area">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-xl"
                            />
                        </div>
                    </section>

                    {/* PASSWORD */}
                    <section className="jarvis-settings-card mb-6">
                        <div className="jarvis-card-header">
                            <div className="jarvis-card-icon">
                                ◈
                            </div>

                            <div>
                                <h3 className="jarvis-card-title">
                                    SECURITY PROTOCOL
                                </h3>

                                <p className="jarvis-card-subtitle">
                                    Change your account password and secure your access
                                </p>
                            </div>
                        </div>

                        <div className="jarvis-form-area">
                            <UpdatePasswordForm className="max-w-xl" />
                        </div>
                    </section>

                    {/* DELETE ACCOUNT */}
                    <section className="jarvis-danger-card">
                        <div className="jarvis-card-header danger">
                            <div className="jarvis-card-icon danger">
                                !
                            </div>

                            <div>
                                <h3 className="jarvis-card-title danger">
                                    DANGER ZONE
                                </h3>

                                <p className="jarvis-card-subtitle">
                                    Permanently terminate your account access
                                </p>
                            </div>
                        </div>

                        <div className="jarvis-form-area">
                            <DeleteUserForm className="max-w-xl" />
                        </div>
                    </section>

                    {/* FOOTER */}
                    <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-cyan-400/10 pt-5 text-xs text-slate-600 sm:flex-row">
                        <p>
                            VP USER MANAGEMENT SYSTEM
                        </p>

                        <p className="tracking-widest">
                            JARVAI CORE // SECURE
                        </p>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

