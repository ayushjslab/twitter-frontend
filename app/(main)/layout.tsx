import React from 'react';
import { Sidebar } from './_components/sidebar';
import FeedCard from './_components/feed-card';
import TabsHeader from './_components/tabs-header';

export default function TwitterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex justify-center min-h-screen bg-black text-white">
            <div className="flex w-full max-w-[1300px]">
                <header className="sticky top-0 h-screen flex flex-col items-end px-2 xl:w-[275px] sm:w-20 w-0 overflow-hidden">
                    <nav className="flex flex-col h-full py-4 space-y-4">
                        <Sidebar />
                    </nav>
                </header>
                <main className="grow max-w-[600px] border-x border-zinc-800 min-h-screen">
                    <TabsHeader />
                    <div className="p-">
                        {children}
                        <FeedCard />
                    </div>
                </main>

                <aside className="hidden lg:block w-[350px] ml-6 py-4 space-y-4">
                    <div className="sticky top-4 space-y-4">
                        <div className="bg-zinc-900 p-3 rounded-full">
                            <span className="text-zinc-500 ml-2">Search</span>
                        </div>

                        <div className="bg-zinc-900 rounded-2xl p-4">
                            <h2 className="text-xl font-extrabold mb-4">What's happening</h2>
                            <div className="space-y-4">
                                <div className="h-12 bg-zinc-800 rounded-lg animate-pulse" />
                                <div className="h-12 bg-zinc-800 rounded-lg animate-pulse" />
                            </div>
                        </div>
                    </div>
                </aside>

            </div>
        </div>
    );
}