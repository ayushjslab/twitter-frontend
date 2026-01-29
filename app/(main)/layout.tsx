import React from 'react';
import { Sidebar } from './_components/sidebar';
import FeedCard from './_components/feed-card';
import TabsHeader from './_components/tabs-header';
import RightSection from './_components/right-section';

import Link from 'next/link';
import BottomNav from './_components/bottom-nav';

export default function TwitterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex justify-center min-h-screen bg-black text-white relative">
            <div className="flex w-full max-w-[1300px]">
                <header className="sticky top-0 h-screen flex flex-col items-end px-2 xl:w-[275px] sm:w-20 w-0 overflow-hidden">
                    <nav className="flex flex-col h-full py-4 space-y-4">
                        <Link href="/" className="w-full">
                            <Sidebar />
                        </Link>
                    </nav>
                </header>
                <main className="grow max-w-[600px] border-x border-zinc-800 min-h-screen pb-16 sm:pb-0">
                    <TabsHeader />
                    <div className="p-0">
                        {children}
                        <FeedCard />
                    </div>
                </main>

                <RightSection />

            </div>
            <BottomNav />
        </div>
    );
}