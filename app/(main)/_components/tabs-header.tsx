"use client"; // Required for useState in Next.js App Router

import React, { useState } from 'react';

const TabsHeader = () => {
  const [activeTab, setActiveTab] = useState('For you');
  const tabs = ['For you', 'Following', 'Communities'];

  return (
    <div className="sticky top-0 bg-black/75 backdrop-blur-md border-b border-zinc-800 z-20">
      {/* Tabs Container */}
      <div className="flex w-full h-12">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 flex justify-center items-center hover:bg-zinc-900 transition-colors relative"
          >
            <div className="flex flex-col justify-center items-center h-full relative">
              <span className={`text-sm font-bold ${
                activeTab === tab ? "text-white" : "text-zinc-500"
              }`}>
                {tab}
              </span>
              
              {/* The Blue Active Indicator */}
              {activeTab === tab && (
                <div className="absolute bottom-0 w-full min-w-[56px] h-[4px] bg-[#1d9bf0] rounded-full" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabsHeader;