import { RiHome7Fill, RiNotification3Line, RiMailLine, RiFileList2Line } from "react-icons/ri";
import { BsHash, BsBookmark, BsPerson, BsThreeDots } from "react-icons/bs";
import { FaXTwitter } from "react-icons/fa6"; // The new X logo
import { HiOutlineDotsCircleHorizontal } from "react-icons/hi";
import CreatePost from "./create-post";

const navItems = [
  { icon: RiHome7Fill, label: "Home", active: true },
  { icon: BsHash, label: "Explore" },
  { icon: RiNotification3Line, label: "Notifications" },
  { icon: RiMailLine, label: "Messages" },
  { icon: RiFileList2Line, label: "Lists" },
  { icon: BsBookmark, label: "Bookmarks" },
  { icon: BsPerson, label: "Profile" },
  { icon: HiOutlineDotsCircleHorizontal, label: "More" },
];

export const Sidebar = () => {
  return (
    <div className="flex flex-col h-screen sticky top-0 px-2 xl:items-start items-center">
      {/* X Logo */}
      <div className="p-3 hover:bg-zinc-900 rounded-full w-fit cursor-pointer transition-all">
        <FaXTwitter size={30} className="text-white" />
      </div>

      {/* Navigation Links */}
      <nav className="mt-2 space-y-1 w-full">
        {navItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center w-fit p-3 hover:bg-zinc-900 rounded-full cursor-pointer transition-all group"
          >
            <item.icon size={26} className="text-white" />
            <span className={`hidden xl:block ml-5 text-xl pr-4 ${item.active ? "font-bold" : "font-normal"}`}>
              {item.label}
            </span>
          </div>
        ))}
      </nav>

      {/* Post Button */}
     <CreatePost/>

      {/* User Profile Mini-Card */}
      <div className="mt-auto mb-4 p-3 flex items-center justify-between hover:bg-zinc-900 rounded-full cursor-pointer transition-all w-fit xl:w-full">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-zinc-700 rounded-full" /> {/* Avatar Placeholder */}
          <div className="hidden xl:block ml-3">
            <p className="font-bold text-sm">User Name</p>
            <p className="text-zinc-500 text-sm">@username</p>
          </div>
        </div>
        <BsThreeDots className="hidden xl:block" />
      </div>
    </div>
  );
};