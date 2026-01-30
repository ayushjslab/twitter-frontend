"use client"
import { graphqlClient } from '@/client/api';
import { verifyUserGoogleTokenQuery } from '@/graphql/query/user';
import { CredentialResponse, GoogleLogin, useGoogleLogin } from '@react-oauth/google';
import React, { useCallback, useState } from 'react'
import toast from 'react-hot-toast';
import Cookies from "js-cookie";
import { BsSearch, BsThreeDots } from 'react-icons/bs'
import { FcGoogle } from "react-icons/fc";
import { useCurrentUser } from '@/hooks/user';
import { useQueryClient } from '@tanstack/react-query';

const RightSection = () => {
    // Ideally this state should come from a global auth context, but for UI demo local state is fine.
    const { data, user } = useCurrentUser();

    const queryClient = useQueryClient();

    const handleSigninWithGoogle = useCallback(async (cred: CredentialResponse) => {
        const googleToken = cred.credential

        if (!googleToken) {
            toast.error("Google token not found")
            return
        }
        const response = await graphqlClient.request(verifyUserGoogleTokenQuery, {
            token: googleToken
        })

        if (!response.verifyGoogleToken) {
            toast.error("Google token not found")
            return
        }

        toast.success("Verfied Success")

        Cookies.set("_twitter_token_", response.verifyGoogleToken, { expires: 1, sameSite: "Lax" });
        await queryClient.invalidateQueries({queryKey: ["current-user"]})
    }, [queryClient]);

    console.log(data)

    return (
        <aside className="hidden lg:block w-[350px] ml-8 py-2 min-h-screen">
            {user ? <div className="sticky top-0 space-y-4 pt-2">
                {/* Search Bar */}
                <div className="group sticky top-2 bg-black z-10 py-1">
                    <div className="flex items-center bg-[#202327] rounded-full h-[44px] px-4 group-focus-within:bg-black group-focus-within:ring-1 group-focus-within:ring-[#1d9bf0] border border-transparent group-focus-within:border-[#1d9bf0]">
                        <BsSearch className="text-zinc-500 min-w-[20px] group-focus-within:text-[#1d9bf0]" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="bg-transparent text-white ml-4 outline-none w-full placeholder:text-zinc-500"
                        />
                    </div>
                </div>

                {/* Subscribe to Premium */}
                <div className="bg-[#16181c] rounded-2xl p-4 flex flex-col gap-2">
                    <h2 className="text-xl font-extrabold text-white">Subscribe to Premium</h2>
                    <p className="text-[15px] text-white font-normal leading-5">
                        Subscribe to unlock new features and if eligible, receive a share of ads revenue.
                    </p>
                    <button className="bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold rounded-full px-4 py-1.5 mt-1 w-fit transition-colors">
                        Subscribe
                    </button>
                </div>

                {/* What's happening */}
                <div className="bg-[#16181c] rounded-2xl pt-3 pb-3">
                    <h2 className="text-xl font-extrabold text-white px-4 mb-3">What's happening</h2>
                    <div className="flex flex-col">
                        {[
                            { category: "Technology · Trending", title: "OpenAI", posts: "120K posts" },
                            { category: "Sports · Trending", title: "Super Bowl", posts: "54.2K posts" },
                            { category: "Politics · Trending", title: "Elections 2025", posts: "890K posts" },
                            { category: "Entertainment · Trending", title: "Marvel", posts: "45K posts" },
                        ].map((trend, i) => (
                            <div key={i} className="hover:bg-white/3 px-4 py-3 cursor-pointer transition-colors relative">
                                <div className="flex justify-between items-start">
                                    <div className="text-[13px] text-zinc-500">{trend.category}</div>
                                    <BsThreeDots className="text-zinc-500 hover:text-[#1d9bf0] p-1 rounded-full hover:bg-[#1d9bf0]/10 w-7 h-7" />
                                </div>
                                <div className="font-bold text-[15px] pt-0.5">{trend.title}</div>
                                <div className="text-[13px] text-zinc-500 pt-0.5">{trend.posts}</div>
                            </div>
                        ))}
                        <div className="hover:bg-white/3 px-4 py-3 cursor-pointer text-[#1d9bf0] text-[15px] rounded-b-2xl">
                            Show more
                        </div>
                    </div>
                </div>

                {/* Who to follow */}
                <div className="bg-[#16181c] rounded-2xl pt-3 pb-3">
                    <h2 className="text-xl font-extrabold text-white px-4 mb-3">Who to follow</h2>
                    <div className="flex flex-col">
                        {[
                            { name: "Elon Musk", handle: "elonmusk", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elon" },
                            { name: "Vercel", handle: "vercel", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vercel" },
                            { name: "React", handle: "reactjs", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=React" },
                        ].map((user, i) => (
                            <div key={i} className="hover:bg-white/3 px-4 py-3 cursor-pointer flex items-center justify-between transition-colors">
                                <div className="flex items-center gap-3">
                                    <img src={user.avatar} alt={user.handle} className="w-10 h-10 rounded-full" />
                                    <div className="flex flex-col text-sm">
                                        <div className="font-bold hover:underline truncate max-w-[100px]">{user.name}</div>
                                        <div className="text-zinc-500">@{user.handle}</div>
                                    </div>
                                </div>
                                <button className="bg-white text-black hover:bg-[#eff3f4] font-bold text-sm rounded-full px-4 py-1.5 transition-colors">
                                    Follow
                                </button>
                            </div>
                        ))}
                        <div className="hover:bg-white/3 px-4 py-3 cursor-pointer text-[#1d9bf0] text-[15px] rounded-b-2xl">
                            Show more
                        </div>
                    </div>
                </div>

                {/* Footer Links (Rough approximation) */}
                <div className="flex flex-wrap gap-x-3 gap-y-1 px-4 text-[13px] text-zinc-500">
                    <a href="#" className="hover:underline">Terms of Service</a>
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Cookie Policy</a>
                    <a href="#" className="hover:underline">Accessibility</a>
                    <a href="#" className="hover:underline">Ads info</a>
                    <div className="flex items-center gap-1 cursor-pointer hover:underline">
                        More <BsThreeDots />
                    </div>
                    <span>© 2025 X Corp.</span>
                </div>
            </div> : (
                <div className='bg-[#16181c] border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 sticky top-2'>
                    <h2 className="text-xl font-extrabold text-white">New to X?</h2>
                    <div className="text-[13px] text-zinc-500">Sign up now to get your own personalized timeline!</div>

                    <GoogleLogin onSuccess={handleSigninWithGoogle} onError={() => toast.error("Google login failed")} />

                    <div className="text-[13px] text-zinc-500 max-w-[300px]">
                        By signing up, you agree to the <span className="text-[#1d9bf0] hover:underline cursor-pointer">Terms of Service</span> and <span className="text-[#1d9bf0] hover:underline cursor-pointer">Privacy Policy</span>, including <span className="text-[#1d9bf0] hover:underline cursor-pointer">Cookie Use</span>.
                    </div>
                </div>
            )}

        </aside>
    )
}

export default RightSection