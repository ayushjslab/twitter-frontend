"use client";
import React from 'react';
import { RiHome7Fill, RiNotification3Line, RiMailLine, RiSlashCommands } from "react-icons/ri";
import { BsSearch, BsPeople } from "react-icons/bs";

const BottomNav = () => {
    return (
        <div className="fixed bottom-0 w-full bg-black border-t border-zinc-800 sm:hidden z-50 flex justify-between items-center px-6 h-[53px]">
            <div className="p-2 cursor-pointer hover:bg-zinc-900 rounded-full transition-colors">
                <RiHome7Fill size={26} className="text-white" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-zinc-900 rounded-full transition-colors">
                <BsSearch size={24} className="text-white" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-zinc-900 rounded-full transition-colors">
                <RiSlashCommands size={24} className="text-white" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-zinc-900 rounded-full transition-colors">
                <BsPeople size={24} className="text-white" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-zinc-900 rounded-full transition-colors">
                <RiNotification3Line size={26} className="text-white" />
            </div>
            <div className="p-2 cursor-pointer hover:bg-zinc-900 rounded-full transition-colors">
                <RiMailLine size={26} className="text-white" />
            </div>
        </div>
    );
};

export default BottomNav;
