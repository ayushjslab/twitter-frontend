"use client"
import React, { useState, useRef } from 'react';
import { 
  RiImage2Line, 
  RiFileGifLine, 
  RiListCheck3, 
  RiEmotionLine, 
  RiCalendarEventLine, 
  RiMapPin2Line 
} from "react-icons/ri";
import Cookies from "js-cookie";
import { useCurrentUser } from '@/hooks/user';
const CreatePost = () => {
  const [text, setText] = useState('');
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const {data} = useCurrentUser();

  console.log(data)

  // Auto-resize textarea as user types
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
    }
  };

  console.log(Cookies.get("_twitter_token_"))

  const icons = [
    { icon: RiImage2Line, label: 'Image' },
    { icon: RiFileGifLine, label: 'GIF' },
    { icon: RiListCheck3, label: 'Poll' },
    { icon: RiEmotionLine, label: 'Emoji' },
    { icon: RiCalendarEventLine, label: 'Schedule' },
    { icon: RiMapPin2Line, label: 'Location' },
  ];

  return (
    <div className="flex px-4 py-3 border-b border-zinc-800 bg-black">
      {/* User Avatar */}
      <div className="mr-3 shrink-0">
        <div className="w-10 h-10 rounded-full bg-zinc-700 overflow-hidden">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=user_5" 
            alt="User avatar" 
          />
        </div>
      </div>

      {/* Input and Actions */}
      <div className="flex flex-col w-full pt-2">
        <textarea
          ref={textAreaRef}
          value={text}
          onChange={handleInput}
          placeholder="What's happening?"
          rows={1}
          className="w-full bg-transparent text-xl text-white placeholder-zinc-500 outline-none resize-none min-h-[40px]"
        />

        {/* Audience Setting (Optional - usually appears after focus) */}
        {text.length > 0 && (
          <div className="flex items-center space-x-1 mt-3 pb-3 border-b border-zinc-800">
            <span className="text-[#1d9bf0] text-sm font-bold hover:bg-[#1d9bf0]/10 px-2 py-0.5 rounded-full cursor-pointer transition-colors">
              Everyone can reply
            </span>
          </div>
        )}

        {/* Footer: Icons & Post Button */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center">
            {icons.map((item, index) => (
              <div 
                key={index} 
                className={`p-2 hover:bg-[#1d9bf0]/10 rounded-full cursor-pointer transition-colors group ${
                  index > 4 ? 'hidden sm:block' : '' // Hide location on very small screens
                }`}
              >
                <item.icon size={20} className="text-[#1d9bf0]" />
              </div>
            ))}
          </div>

          <button 
            disabled={!text.trim()}
            className={`px-5 py-2 rounded-full font-bold text-sm transition-opacity ${
              text.trim() 
                ? 'bg-white text-black' 
                : 'bg-white/50 text-black/90 cursor-not-allowed'
            }`}
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;