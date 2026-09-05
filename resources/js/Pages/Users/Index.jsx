import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InteractiveTour from '@/Components/InteractiveTour';
import Modal from '@/Components/Modal';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const initialCreate = {
    name: '',
    email: '',
    password: '',
    role: 'student',
    student_id: '',
    course: 'BS Information Technology',
    year_level: 1,
    employee_id: '',
    department: 'Institute of Computing',
};

export default function Index({
    auth,
    users,
    activityLogs = [],
    filters = {},
    flash = {},
}) {
    const admin = auth.user.role === 'admin';

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'active');

    const [createOpen, setCreateOpen] = useState(false);
    const [importOpen, setImportOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const create = useForm(initialCreate);

    const edit = useForm({
        name: '',
        email: '',
        role: 'student',
    });

    const importer = useForm({
        csv_file: null,
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            if (
                search !== (filters.search || '') ||
                status !== (filters.status || 'active')
            ) {
                router.get(
                    route('users.index'),
                    {
                        search: search || undefined,
                        status,
                    },
                    {
                        preserveState: true,
                        preserveScroll: true,
                        replace: true,
                    }
                );
            }
        }, 350);

        return () => clearTimeout(timer);
    }, [search, status]);

    const closeCreate = () => {
        setCreateOpen(false);
        create.reset();
        create.clearErrors();
    };

    const closeEdit = () => {
        setEditing(null);
        edit.reset();
        edit.clearErrors();
    };

    const submitCreate = (e) => {
        e.preventDefault();

        create.post(route('users.store'), {
            preserveScroll: true,
            onSuccess: closeCreate,
        });
    };

    const submitEdit = (e) => {
        e.preventDefault();

        edit.put(route('users.update', editing.id), {
            preserveScroll: true,
            onSuccess: closeEdit,
        });
    };

    const submitImport = (e) => {
        e.preventDefault();

        importer.post(route('users.import'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setImportOpen(false);
                importer.reset();
                importer.clearErrors();
            },
        });
    };

    const openEdit = (user) => {
        setEditing(user);

        edit.setData({
            name: user.name,
            email: user.email,
            role: user.role,
        });

        edit.clearErrors();
    };

    const roleClass = (role) => {
        if (role === 'admin') {
            return 'border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-300';
        }

        if (role === 'faculty') {
            return 'border-amber-400/30 bg-amber-400/10 text-amber-300';
        }

        return 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300';
    };

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <p className="hud-kicker">
                        DSSC // PERSONNEL DATABASE
                    </p>

                    <h1 className="mt-1 text-2xl font-black uppercase tracking-[.12em] text-cyan-100">
                        User Management
                    </h1>
                </div>
            }
        >
            <Head title="User Management" />

            <div className="min-h-[calc(100vh-9rem)] px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* FLASH MESSAGE */}
                    {(flash.success || flash.error) && (
                        <div
                            className={`mb-5 rounded-2xl border p-4 text-xs font-bold ${
                                flash.error
                                    ? 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                                    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                            }`}
                        >
                            {flash.error || flash.success}
                        </div>
                    )}

                    {/* ACTIVITY LOG */}
                    <section
                        id="tour-activity"
                        className="hud-panel mb-5 rounded-2xl p-4"
                    >
                        <div className="mb-3 flex justify-between">
                            <div>
                                <p className="hud-kicker">
                                    AUDIT TELEMETRY
                                </p>

                                <h2 className="mt-1 text-xs font-black uppercase tracking-widest">
                                    Recent Activity
                                </h2>
                            </div>

                            <span className="text-[9px] text-slate-600">
                                LAST 6 EVENTS
                            </span>
                        </div>

                        <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
                            {activityLogs.length ? (
                                activityLogs.map((log) => (
                                    <div
                                        key={log.id}
                                        className="rounded-xl border border-cyan-400/10 bg-black/20 p-3"
                                    >
                                        <p className="text-[10px] leading-5 text-slate-300">
                                            {log.description}
                                        </p>

                                        <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">
                                            {log.user?.name || 'SYSTEM'} ·{' '}
                                            {new Date(
                                                log.created_at
                                            ).toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-xs text-slate-600">
                                    No activity recorded yet.
                                </p>
                            )}
                        </div>
                    </section>

                    {/* USER MANAGEMENT PANEL */}
                    <section className="hud-panel overflow-hidden rounded-3xl">

                        {/* SEARCH + TABS + ADMIN BUTTONS */}
                        <div className="border-b border-cyan-400/10 p-5 sm:p-6">

                            <div
                                id="tour-tabs"
                                className="mb-5 flex gap-2"
                            >
                                <button
                                    type="button"
                                    onClick={() => setStatus('active')}
                                    className={`rounded-xl border px-4 py-2 text-[10px] font-black uppercase tracking-widest ${
                                        status === 'active'
                                            ? 'border-cyan-300/60 bg-cyan-300/10 text-cyan-200'
                                            : 'border-slate-700 text-slate-500'
                                    }`}
                                >
                                    Active Users
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setStatus('trashed')}
                                    className={`rounded-xl border px-4 py-2 text-[10px] font-black uppercase tracking-widest ${
                                        status === 'trashed'
                                            ? 'border-cyan-300/60 bg-cyan-300/10 text-cyan-200'
                                            : 'border-slate-700 text-slate-500'
                                    }`}
                                >
                                    Trash Bin
                                </button>
                            </div>

                            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

                                {/* SEARCH */}
                                <div
                                    id="tour-search"
                                    className="w-full lg:max-w-md"
                                >
                                    <label className="hud-kicker">
                                        Radar Search
                                    </label>

                                    <div className="mt-2">
                                        <input
                                            type="search"
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                            placeholder="Search name or email..."
                                            className="w-full rounded-xl px-4 py-3 text-xs"
                                        />
                                    </div>
                                </div>

                                {/* ADMIN CONTROLS */}
                                {admin && (
                                    <div className="flex flex-wrap gap-2">

                                        <a
                                            id="tour-export-btn"
                                            href={route('users.export', {
                                                status,
                                            })}
                                            className="hud-button-secondary"
                                        >
                                            Export CSV
                                        </a>

                                        {status === 'active' && (
                                            <>
                                                <SecondaryButton
                                                    id="tour-import-btn"
                                                    onClick={() =>
                                                        setImportOpen(true)
                                                    }
                                                >
                                                    Batch Import
                                                </SecondaryButton>

                                                <PrimaryButton
                                                    id="tour-add-btn"
                                                    onClick={() =>
                                                        setCreateOpen(true)
                                                    }
                                                >
                                                    + Add User
                                                </PrimaryButton>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* TRASH BIN RESTRICTION */}
                        {status === 'trashed' && !admin ? (
                            <div
                                id="tour-table"
                                className="flex min-h-[320px] items-center justify-center border-t border-cyan-400/10 px-6 py-16"
                            >
                                <div className="max-w-md text-center">

                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/5 text-2xl text-cyan-400">
                                        🔒
                                    </div>

                                    <p className="mt-5 text-xs font-black uppercase tracking-[.18em] text-cyan-300">
                                        Admin Access Only
                                    </p>

                                    <p className="mt-2 text-xs leading-6 text-slate-500">
                                        Deleted user records are restricted
                                        to administrators.
                                    </p>

                                    <p className="mt-3 text-[9px] uppercase tracking-widest text-slate-700">
                                        JARVAI // SECURITY PROTOCOL ACTIVE
                                    </p>

                                </div>
                            </div>
                        ) : (

                            /* USER TABLE */
                            <div
                                id="tour-table"
                                className="overflow-x-auto"
                            >
                                <table className="min-w-full">

                                    <thead className="border-b border-cyan-400/10 bg-black/20">
                                        <tr>
                                            {[
                                                'Name',
                                                'Email',
                                                'Role',
                                                status === 'trashed'
                                                    ? 'Deleted'
                                                    : 'Created',
                                                admin ? 'Commands' : '',
                                            ].map((heading, index) => (
                                                <th
                                                    key={index}
                                                    className="px-5 py-4 text-left text-[9px] font-black uppercase tracking-[.16em] text-slate-500"
                                                >
                                                    {heading}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-cyan-400/5">

                                        {users.data.length ? (
                                            users.data.map((user) => (
                                                <tr
                                                    key={user.id}
                                                    className="hover:bg-cyan-400/[.035]"
                                                >

                                                    {/* NAME */}
                                                    <td className="px-5 py-4">
                                                        <div className="text-sm font-bold text-slate-100">
                                                            {user.name}
                                                        </div>

                                                        <div className="mt-1 text-[9px] text-slate-600">
                                                            ID // {user.id}
                                                        </div>
                                                    </td>

                                                    {/* EMAIL */}
                                                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-400">
                                                        {user.email}
                                                    </td>

                                                    {/* ROLE */}
                                                    <td className="px-5 py-4">
                                                        <span
                                                            className={`inline-flex rounded-full border px-2.5 py-1 text-[9px] font-black uppercase tracking-widest ${roleClass(
                                                                user.role
                                                            )}`}
                                                        >
                                                            {user.role}
                                                        </span>
                                                    </td>

                                                    {/* DATE */}
                                                    <td className="whitespace-nowrap px-5 py-4 text-[10px] text-slate-500">
                                                        {new Date(
                                                            status === 'trashed'
                                                                ? user.deleted_at
                                                                : user.created_at
                                                        ).toLocaleDateString()}
                                                    </td>

                                                    {/* ADMIN COMMANDS */}
                                                    {admin && (
                                                        <td className="px-5 py-4 text-right">

                                                            {status === 'active' ? (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            openEdit(
                                                                                user
                                                                            )
                                                                        }
                                                                        className="mr-2 rounded-lg border border-cyan-400/15 px-3 py-2 text-[9px] font-black uppercase text-cyan-300"
                                                                    >
                                                                        Edit
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            if (
                                                                                confirm(
                                                                                    `Move ${user.name} to the Trash Bin?`
                                                                                )
                                                                            ) {
                                                                                router.delete(
                                                                                    route(
                                                                                        'users.destroy',
                                                                                        user.id
                                                                                    ),
                                                                                    {
                                                                                        preserveScroll: true,
                                                                                    }
                                                                                );
                                                                            }
                                                                        }}
                                                                        className="rounded-lg border border-rose-400/15 px-3 py-2 text-[9px] font-black uppercase text-rose-300"
                                                                    >
                                                                        Trash
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            if (
                                                                                confirm(
                                                                                    `Restore ${user.name}?`
                                                                                )
                                                                            ) {
                                                                                router.post(
                                                                                    route(
                                                                                        'users.restore',
                                                                                        user.id
                                                                                    ),
                                                                                    {},
                                                                                    {
                                                                                        preserveScroll: true,
                                                                                    }
                                                                                );
                                                                            }
                                                                        }}
                                                                        className="mr-2 rounded-lg border border-emerald-400/15 px-3 py-2 text-[9px] font-black uppercase text-emerald-300"
                                                                    >
                                                                        Restore
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            if (
                                                                                confirm(
                                                                                    `PERMANENTLY delete ${user.name}? This cannot be undone.`
                                                                                )
                                                                            ) {
                                                                                router.delete(
                                                                                    route(
                                                                                        'users.force-delete',
                                                                                        user.id
                                                                                    ),
                                                                                    {
                                                                                        preserveScroll: true,
                                                                                    }
                                                                                );
                                                                            }
                                                                        }}
                                                                        className="rounded-lg border border-rose-400/15 px-3 py-2 text-[9px] font-black uppercase text-rose-300"
                                                                    >
                                                                        Purge
                                                                    </button>
                                                                </>
                                                            )}
                                                        </td>
                                                    )}
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={admin ? 5 : 4}
                                                    className="px-6 py-16 text-center"
                                                >
                                                    <div className="text-3xl text-cyan-900">
                                                        ◎
                                                    </div>

                                                    <p className="mt-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                                                        {status === 'trashed'
                                                            ? 'Trash Bin Empty'
                                                            : 'No Matching Records'}
                                                    </p>
                                                </td>
                                            </tr>
                                        )}

                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* PAGINATION */}
                        {!(status === 'trashed' && !admin) && (
                            <div className="flex flex-col gap-3 border-t border-cyan-400/10 p-5 sm:flex-row sm:items-center sm:justify-between">

                                <p className="text-[10px] uppercase tracking-wider text-slate-600">
                                    Showing {users.from || 0}–{users.to || 0} of{' '}
                                    {users.total} records
                                </p>

                                <div className="flex flex-wrap gap-1">
                                    {users.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                            preserveState
                                            preserveScroll
                                            className={`rounded-lg border px-3 py-2 text-[9px] font-black ${
                                                link.active
                                                    ? 'border-cyan-300/50 bg-cyan-300/10 text-cyan-200'
                                                    : 'border-slate-800 text-slate-500'
                                            } ${
                                                !link.url
                                                    ? 'pointer-events-none opacity-30'
                                                    : ''
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            {/* CREATE USER MODAL */}
            <Modal show={createOpen} onClose={closeCreate}>
                <form
                    onSubmit={submitCreate}
                    className="bg-[#02080e] p-6 text-slate-100 sm:p-7"
                >
                    <p className="hud-kicker">
                        JARVAI // ENTITY DEPLOYMENT
                    </p>

                    <h2 className="mt-1 text-xl font-black uppercase text-cyan-100">
                        Create User
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">

                        <Field
                            label="Full Name"
                            error={create.errors.name}
                        >
                            <TextInput
                                value={create.data.name}
                                onChange={(e) =>
                                    create.setData(
                                        'name',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                        </Field>

                        <Field
                            label="Email"
                            error={create.errors.email}
                        >
                            <TextInput
                                type="email"
                                value={create.data.email}
                                onChange={(e) =>
                                    create.setData(
                                        'email',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                        </Field>

                        <Field
                            label="Password"
                            error={create.errors.password}
                        >
                            <TextInput
                                type="password"
                                value={create.data.password}
                                onChange={(e) =>
                                    create.setData(
                                        'password',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                        </Field>

                        <Field
                            label="Role"
                            error={create.errors.role}
                        >
                            <select
                                value={create.data.role}
                                onChange={(e) =>
                                    create.setData(
                                        'role',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full rounded-xl"
                            >
                                <option value="student">
                                    Student
                                </option>

                                <option value="faculty">
                                    Faculty
                                </option>

                                <option value="admin">
                                    Administrator
                                </option>
                            </select>
                        </Field>

                        {create.data.role === 'student' && (
                            <>
                                <Field
                                    label="Student ID"
                                    error={create.errors.student_id}
                                >
                                    <TextInput
                                        value={create.data.student_id}
                                        onChange={(e) =>
                                            create.setData(
                                                'student_id',
                                                e.target.value
                                            )
                                        }
                                        className="mt-1 block w-full"
                                        required
                                    />
                                </Field>

                                <Field
                                    label="Course"
                                    error={create.errors.course}
                                >
                                    <TextInput
                                        value={create.data.course}
                                        onChange={(e) =>
                                            create.setData(
                                                'course',
                                                e.target.value
                                            )
                                        }
                                        className="mt-1 block w-full"
                                        required
                                    />
                                </Field>

                                <Field
                                    label="Year Level"
                                    error={create.errors.year_level}
                                >
                                    <select
                                        value={create.data.year_level}
                                        onChange={(e) =>
                                            create.setData(
                                                'year_level',
                                                e.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl"
                                    >
                                        <option value="1">
                                            1st Year
                                        </option>
                                        <option value="2">
                                            2nd Year
                                        </option>
                                        <option value="3">
                                            3rd Year
                                        </option>
                                        <option value="4">
                                            4th Year
                                        </option>
                                    </select>
                                </Field>
                            </>
                        )}

                        {create.data.role === 'faculty' && (
                            <>
                                <Field
                                    label="Employee ID"
                                    error={create.errors.employee_id}
                                >
                                    <TextInput
                                        value={create.data.employee_id}
                                        onChange={(e) =>
                                            create.setData(
                                                'employee_id',
                                                e.target.value
                                            )
                                        }
                                        className="mt-1 block w-full"
                                        required
                                    />
                                </Field>

                                <Field
                                    label="Department"
                                    error={create.errors.department}
                                >
                                    <TextInput
                                        value={create.data.department}
                                        onChange={(e) =>
                                            create.setData(
                                                'department',
                                                e.target.value
                                            )
                                        }
                                        className="mt-1 block w-full"
                                        required
                                    />
                                </Field>
                            </>
                        )}
                    </div>

                    <div className="mt-7 flex justify-end gap-2">
                        <SecondaryButton
                            type="button"
                            onClick={closeCreate}
                        >
                            Cancel
                        </SecondaryButton>

                        <PrimaryButton disabled={create.processing}>
                            {create.processing
                                ? 'Deploying...'
                                : 'Create User'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* EDIT USER MODAL */}
            <Modal
                show={Boolean(editing)}
                onClose={closeEdit}
            >
                <form
                    onSubmit={submitEdit}
                    className="bg-[#02080e] p-6 text-slate-100 sm:p-7"
                >
                    <p className="hud-kicker">
                        JARVAI // PROFILE MODIFICATION
                    </p>

                    <h2 className="mt-1 text-xl font-black uppercase text-cyan-100">
                        Edit User
                    </h2>

                    <div className="mt-6 space-y-4">

                        <Field
                            label="Full Name"
                            error={edit.errors.name}
                        >
                            <TextInput
                                value={edit.data.name}
                                onChange={(e) =>
                                    edit.setData(
                                        'name',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                        </Field>

                        <Field
                            label="Email"
                            error={edit.errors.email}
                        >
                            <TextInput
                                type="email"
                                value={edit.data.email}
                                onChange={(e) =>
                                    edit.setData(
                                        'email',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full"
                                required
                            />
                        </Field>

                        <Field
                            label="Role"
                            error={edit.errors.role}
                        >
                            <select
                                value={edit.data.role}
                                onChange={(e) =>
                                    edit.setData(
                                        'role',
                                        e.target.value
                                    )
                                }
                                className="mt-1 block w-full rounded-xl"
                            >
                                <option value="student">
                                    Student
                                </option>

                                <option value="faculty">
                                    Faculty
                                </option>

                                <option value="admin">
                                    Administrator
                                </option>
                            </select>
                        </Field>

                        <p className="text-[10px] leading-5 text-slate-600">
                            Role changes update profile associations.
                            Profile-specific details are retained when
                            the role stays the same.
                        </p>
                    </div>

                    <div className="mt-7 flex justify-end gap-2">
                        <SecondaryButton
                            type="button"
                            onClick={closeEdit}
                        >
                            Cancel
                        </SecondaryButton>

                        <PrimaryButton disabled={edit.processing}>
                            {edit.processing
                                ? 'Saving...'
                                : 'Save Changes'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* IMPORT MODAL */}
            <Modal
                show={importOpen}
                onClose={() => setImportOpen(false)}
            >
                <form
                    onSubmit={submitImport}
                    className="bg-[#02080e] p-6 text-slate-100 sm:p-7"
                >
                    <p className="hud-kicker">
                        JARVAI // BATCH INGESTION
                    </p>

                    <h2 className="mt-1 text-xl font-black uppercase text-cyan-100">
                        Import CSV
                    </h2>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                        Required:{' '}
                        <code className="text-cyan-300">
                            name,email,password,role
                        </code>
                        . Optional:{' '}
                        <code className="text-cyan-300">
                            student id,course,year level,employee id,department
                        </code>
                        .
                    </p>

                    <input
                        type="file"
                        accept=".csv,.txt"
                        onChange={(e) =>
                            importer.setData(
                                'csv_file',
                                e.target.files?.[0] || null
                            )
                        }
                        className="mt-5 block w-full rounded-xl p-2 text-xs"
                        required
                    />

                    <InputError
                        message={importer.errors.csv_file}
                        className="mt-2"
                    />

                    <div className="mt-7 flex justify-end gap-2">
                        <SecondaryButton
                            type="button"
                            onClick={() => setImportOpen(false)}
                        >
                            Cancel
                        </SecondaryButton>

                        <PrimaryButton
                            disabled={importer.processing}
                        >
                            {importer.processing
                                ? 'Importing...'
                                : 'Start Import'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            <InteractiveTour
                page="users"
                authRole={auth.user.role}
            />
        </AuthenticatedLayout>
    );
}

function Field({ label, error, children }) {
    return (
        <div>
            <InputLabel
                value={label}
                className="!text-[10px] !font-black !uppercase !tracking-widest !text-cyan-500"
            />

            {children}

            <InputError
                message={error}
                className="mt-1"
            />
        </div>
    );
}