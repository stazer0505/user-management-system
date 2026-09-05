import { driver } from 'driver.js';
import { useEffect } from 'react';
import 'driver.js/dist/driver.css';

const tours = {
    dashboard: [
        ['#tour-dashboard-hero', 'JARVAI // COMMAND CENTER', 'Your system overview. Use the quick actions to open the User Directory or your profile.'],
        ['#tour-dashboard-stats', 'LIVE SYSTEM METRICS', 'These cards show the current number of users by account type.'],
        ['#tour-dashboard-users', 'OPEN USER DIRECTORY', 'Manage users, roles, search, archive, restore, import, and export records.'],
        ['#tour-dashboard-recent', 'RECENT PERSONNEL', 'A quick feed of the newest accounts in the directory.'],
        ['#tour-dashboard-activity', 'SYSTEM TELEMETRY', 'Recent management actions are recorded here for visibility.'],
    ],

    users: [
        ['#tour-search', 'JARVAI // RADAR SCAN', 'Search the directory by name or email. Results update automatically.'],
        ['#tour-tabs', 'DIRECTIVE FILTERS', 'Switch between active accounts and the Trash Bin. Deleted accounts are soft-deleted first.'],
        ['#tour-export-btn', 'DATA EXTRACTION', 'Export the current directory view as a CSV file.'],
        ['#tour-import-btn', 'BATCH INGESTION', 'Administrators can import multiple records from CSV. Duplicate emails are skipped safely.'],
        ['#tour-add-btn', 'DEPLOY NEW ENTITY', 'Create a user and attach Student or Faculty profile information.'],
        ['#tour-table', 'MAIN GRID INDEX', 'The central user directory. Administrators get Edit and Trash commands.'],
        ['#tour-activity', 'AUDIT TELEMETRY', 'Recent management actions are shown here.'],
    ],
};

export default function InteractiveTour({
    page = 'users',
    authRole = 'student',
}) {
    const startTour = () => {
        let steps = (tours[page] || []).filter(([element]) =>
            document.querySelector(element)
        );

        if (authRole !== 'admin') {
            steps = steps.filter(
                ([element]) =>
                    ![
                        '#tour-export-btn',
                        '#tour-import-btn',
                        '#tour-add-btn',
                    ].includes(element)
            );
        }

        if (!steps.length) return;

        const driverObj = driver({
            showProgress: true,
            animate: true,
            smoothScroll: true,
            allowClose: true,

            overlayColor: '#02050a',
            overlayOpacity: 0.8,

            stagePadding: 8,
            stageRadius: 12,

            popoverClass: 'stark-driver-popover',

            nextBtnText: 'NEXT →',
            prevBtnText: '← PREV',
            doneBtnText: 'COMPLETE',

            progressText: 'JARVAI // {{current}} OF {{total}}',

            steps: steps.map(([element, title, description]) => ({
                element,
                popover: {
                    title,
                    description,
                },
            })),
        });

        driverObj.drive();
    };

    useEffect(() => {
        const key = `jarvai-tour-seen-${page}`;

        // If the guide has already been shown on this page,
        // don't automatically show it again.
        if (window.localStorage.getItem(key)) {
            return;
        }

        const timer = window.setTimeout(() => {
            // Wait until the page elements are actually available.
            const tourSteps = tours[page] || [];

            const hasTourElement = tourSteps.some(([element]) =>
                document.querySelector(element)
            );

            if (!hasTourElement) {
                return;
            }

            // Mark as seen before starting so it only
            // automatically plays once.
            window.localStorage.setItem(key, '1');

            startTour();
        }, 900);

        return () => window.clearTimeout(timer);
    }, [page, authRole]);

    return (
        <button
            id="tour-launcher"
            type="button"
            onClick={startTour}
            className="fixed bottom-5 right-5 z-[80] flex items-center gap-3 rounded-2xl border border-cyan-400/40 bg-slate-950/90 px-4 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,.18)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300 hover:text-white"
        >
            <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-300" />
            </span>

            JARVAI Guide
        </button>
    );
}