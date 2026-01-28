"use client";

import React, { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  X, 
  Image as ImageIcon, 
  Smile, 
  CalendarClock, 
  MapPin, 
  ListTodo, 
  Globe2, 
  ChevronDown 
} from "lucide-react";
import { RiFileGifLine } from "react-icons/ri"; // Better GIF icon

export default function CreatePost() {
  const [text, setText] = useState("");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="bg-white text-black cursor-pointer hover:bg-zinc-200 font-semibold py-3 text-xl px-6 rounded-full w-full mt-2">
          Post
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px] bg-black border-none p-0 gap-0 overflow-hidden outline-none top-[10%] translate-y-0">
        <DialogHeader>
          <DialogTitle></DialogTitle>
        </DialogHeader>
        {/* Header Actions */}
        <div className="flex items-center justify-between px-4 py-2">
          <DialogTrigger asChild>
            <button className="p-2 hover:bg-zinc-900 rounded-full transition-colors text-white">
              <X size={20} />
            </button>
          </DialogTrigger>
          <button className="text-[#1d9bf0] font-bold text-sm hover:bg-[#1d9bf0]/10 px-3 py-1.5 rounded-full">
            Drafts
          </button>
        </div>

        <div className="flex px-4 pt-2 pb-4">
          {/* Avatar */}
          <div className="mr-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=user_5" 
                alt="User" 
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            {/* Audience Pill */}
            <button className="flex items-center space-x-1 border border-zinc-700 w-fit px-3 py-0.5 rounded-full hover:bg-zinc-900 transition-colors mb-2">
              <span className="text-[#1d9bf0] text-[13px] font-bold">Everyone</span>
              <ChevronDown size={14} className="text-[#1d9bf0]" />
            </button>

            {/* Input Area */}
            <textarea
              ref={textAreaRef}
              value={text}
              onChange={handleInput}
              placeholder="What's happening?"
              className="w-full bg-transparent text-xl text-white placeholder-zinc-500 outline-none resize-none min-h-[120px] py-2"
            />

            {/* Reply Permissions */}
            <div className="flex items-center space-x-1.5 py-2 -ml-2 cursor-pointer hover:bg-[#1d9bf0]/10 w-fit px-2 rounded-full transition-colors group">
              <Globe2 size={16} className="text-[#1d9bf0]" />
              <span className="text-[#1d9bf0] text-sm font-bold">Everyone can reply</span>
            </div>

            {/* Divider */}
            <div className="h-px bg-zinc-800 w-full my-3" />

            {/* Footer Toolbar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center -ml-2">
                {[
                  { icon: ImageIcon },
                  { icon: RiFileGifLine },
                  { icon: ListTodo },
                  { icon: Smile },
                  { icon: CalendarClock },
                  { icon: MapPin },
                ].map((Item, i) => (
                  <button 
                    key={i} 
                    className={`p-2 hover:bg-[#1d9bf0]/10 rounded-full transition-colors group ${i > 4 ? 'opacity-50' : ''}`}
                  >
                    <Item.icon size={20} className="text-[#1d9bf0]" />
                  </button>
                ))}
              </div>

              <button 
                disabled={!text.trim()}
                className={`px-5 py-1.5 rounded-full font-bold text-[15px] transition-all ${
                  text.trim() 
                    ? 'bg-[#eff3f4] text-black hover:bg-[#d7dbdc]' 
                    : 'bg-[#787a7a] text-[#000000] cursor-not-allowed opacity-50'
                }`}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}