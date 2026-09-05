import ApplicationLogo from '@/Components/ApplicationLogo';
import IronManBackground from '@/Components/IronManBackground';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#02050a] px-4 py-8">
            <IronManBackground />

            <div className="relative z-10 w-full max-w-md">
                <Link
                    href="/"
                    className="mb-6 flex flex-col items-center gap-3"
                >
                    <ApplicationLogo className="h-16 w-16 rounded-2xl border border-cyan-400/30 bg-slate-950/70 p-2" />

                    <span className="text-[10px] font-black uppercase tracking-[.3em] text-cyan-400">
                        DSSC // JARVAI NETWORK
                    </span>
                </Link>

                <div className="hud-panel overflow-hidden rounded-3xl p-6 sm:p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}