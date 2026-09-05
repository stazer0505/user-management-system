import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MascotGuide() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        {
            title: "Welcome aboard! 👋",
            content: "I'm your assistant! Let me give you a quick walkthrough of the Davao del Sur State College system features.",
        },
        {
            title: "Manage Users & Soft Deletes 🗑️",
            content: "You can view active users or switch to the Trash Bin tab to restore accidentally deleted user accounts anytime.",
        },
        {
            title: "Batch Imports & Exports 📊",
            content: "Need to upload bulk student or faculty lists? Use 'Batch Import' with a CSV file, or click 'Export CSV' to download data.",
        },
        {
            title: "Role-Based Profiles 🎓",
            content: "When creating users, select 'Student' or 'Faculty' to capture specific attributes like Student ID, Course, or Department.",
        },
    ];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            setIsOpen(false);
            setCurrentStep(0);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-3 w-80 rounded-2xl bg-white p-5 shadow-2xl border border-indigo-100"
                    >
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-3">
                            <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                                System Tour ({currentStep + 1}/{steps.length})
                            </span>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-gray-400 hover:text-gray-600 text-xs font-bold"
                            >
                                ✕
                            </button>
                        </div>

                        <h4 className="font-bold text-gray-800 text-sm">{steps[currentStep].title}</h4>
                        <p className="mt-2 text-xs text-gray-600 leading-relaxed">{steps[currentStep].content}</p>

                        <div className="mt-4 flex items-center justify-between">
                            <button
                                onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                                disabled={currentStep === 0}
                                className="text-xs text-gray-400 hover:text-gray-600 disabled:opacity-30"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleNext}
                                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
                            >
                                {currentStep === steps.length - 1 ? "Got it!" : "Next →"}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Mascot Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-2xl shadow-xl transition-all"
                title="System Assistant"
            >
                🤖
            </motion.button>
        </div>
    );
}