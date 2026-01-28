import React from 'react';
import { 
  RiChat1Line, 
  RiRepeat2Line, 
  RiHeartLine, 
  RiBarChart2Line, 
  RiShare2Line,
  RiMoreFill 
} from "react-icons/ri";

interface FeedCardProps {
  author?: {
    name: string;
    handle: string;
    avatar: string;
    isVerified?: boolean;
  };
  content?: string;
  timestamp?: string;
}

const FeedCard = ({ 
  author = { 
    name: "Gemini", 
    handle: "google_gemini", 
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    isVerified: true 
  },
  content = "Just building a pixel-perfect Twitter clone with React and Tailwind! 🚀 #coding #webdev",
  timestamp = "2h"
}: FeedCardProps) => {
  return (
    <div className="flex px-4 py-3 border-b border-zinc-800 hover:bg-zinc-900/50 cursor-pointer transition-colors duration-200">
      
      {/* Left: Avatar Section */}
      <div className="mr-3 shrink-0">
        <img 
          src={author.avatar} 
          alt={author.handle} 
          className="w-10 h-10 rounded-full hover:opacity-90 transition-opacity"
        />
      </div>

      {/* Right: Content Section */}
      <div className="flex flex-col w-full">
        
        {/* Header: Name, Handle, Time */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-1 truncate">
            <span className="font-bold hover:underline">{author.name}</span>
            {author.isVerified && (
              <span className="text-[#1d9bf0]">
                <svg viewBox="0 0 22 22" className="w-[18px] h-[18px] fill-current">
                  <path d="M20.396 11c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9zm-4.3 4.23L11 10.85l-1.07 1.07-3.23-3.24 1.07-1.07 2.16 2.16L15.02 4l1.07 1.07-5.09 10.16z" />
                </svg>
              </span>
            )}
            <span className="text-zinc-500">@{author.handle}</span>
            <span className="text-zinc-500">·</span>
            <span className="text-zinc-500 hover:underline">{timestamp}</span>
          </div>
          <div className="text-zinc-500 hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10 p-2 rounded-full transition-colors">
            <RiMoreFill size={18} />
          </div>
        </div>

        {/* Post Text */}
        <div className="text-[15px] text-zinc-100 leading-normal whitespace-pre-wrap wrap-break-word mt-0.5">
          {content}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between mt-3 max-w-md text-zinc-500">
          
          <div className="group flex items-center space-x-2 hover:text-[#1d9bf0] transition-colors">
            <div className="p-2 group-hover:bg-[#1d9bf0]/10 rounded-full">
              <RiChat1Line size={18} />
            </div>
            <span className="text-xs">12</span>
          </div>

          <div className="group flex items-center space-x-2 hover:text-[#00ba7c] transition-colors">
            <div className="p-2 group-hover:bg-[#00ba7c]/10 rounded-full">
              <RiRepeat2Line size={18} />
            </div>
            <span className="text-xs">45</span>
          </div>

          <div className="group flex items-center space-x-2 hover:text-[#f91880] transition-colors">
            <div className="p-2 group-hover:bg-[#f91880]/10 rounded-full">
              <RiHeartLine size={18} />
            </div>
            <span className="text-xs">382</span>
          </div>

          <div className="group flex items-center space-x-2 hover:text-[#1d9bf0] transition-colors">
            <div className="p-2 group-hover:bg-[#1d9bf0]/10 rounded-full">
              <RiBarChart2Line size={18} />
            </div>
            <span className="text-xs">1.2k</span>
          </div>

          <div className="flex items-center hover:text-[#1d9bf0] transition-colors">
            <div className="p-2 hover:bg-[#1d9bf0]/10 rounded-full">
              <RiShare2Line size={18} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FeedCard;