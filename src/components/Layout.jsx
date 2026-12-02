import React, { Suspense, lazy, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const ChatBot = lazy(() => import('./ChatBot'));

const ChatBotFallback = () => (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end font-sans">
        <div className="mb-4 w-[360px] md:w-[420px] h-[220px] bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden">
            <div className="bg-[#1a5d48] p-5 text-white flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                </div>
                <div>
                    <p className="font-bold text-sm leading-none">CHANGE Sahayak</p>
                    <p className="text-[11px] text-emerald-200 mt-1">Loading assistant…</p>
                </div>
            </div>
            <div className="flex-1 flex items-center justify-center p-6 text-xs text-slate-500">
                Connecting assistant interface…
            </div>
        </div>
    </div>
);

const Layout = ({ children }) => {
    const [chatRequested, setChatRequested] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
            <Header />
            <main className="flex-grow">
                {children}
            </main>
            {chatRequested ? (
                <Suspense fallback={<ChatBotFallback />}>
                    <ChatBot initialOpen={true} />
                </Suspense>
            ) : (
                <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end font-sans">
                    <button
                        type="button"
                        onClick={() => setChatRequested(true)}
                        aria-label="Open CHANGE Sahayak Chat"
                        className="group relative w-16 h-16 md:w-20 md:h-20 rounded-3xl shadow-[0_15px_45px_-10px_rgba(26,93,72,0.4)] flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-90 overflow-hidden bg-[#1a5d48] text-white cursor-pointer"
                    >
                        <div className="relative">
                            <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-[#1a5d48] animate-ping" />
                        </div>
                    </button>
                </div>
            )}
            <Footer />
        </div>
    );
};

export default Layout;
