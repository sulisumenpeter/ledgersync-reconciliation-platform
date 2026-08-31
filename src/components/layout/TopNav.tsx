"use client";

import { Bell, Search, User, Settings, LogOut, ExternalLink } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export function TopNav() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex h-16 shrink-0 items-center justify-between border-b dark:border-slate-800 bg-white dark:bg-slate-950 px-6 z-10 relative">
      <div className="flex flex-1">
        <form className="flex w-full md:ml-0" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <div className="relative w-full max-w-md text-slate-400 focus-within:text-slate-600 dark:focus-within:text-slate-300">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <input
              id="search-field"
              className="block h-full w-full border-transparent bg-transparent py-2 pl-8 pr-3 text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:border-transparent focus:placeholder-slate-400 focus:outline-none focus:ring-0 sm:text-sm"
              placeholder="Search transactions or exceptions..."
              type="search"
              name="search"
            />
          </div>
        </form>
      </div>
      <div className="ml-4 flex items-center md:ml-6 space-x-4">
        
        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative rounded-full bg-white dark:bg-slate-900 p-1 text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
          >
            <span className="sr-only">View notifications</span>
            <Bell className="h-6 w-6" aria-hidden="true" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-md bg-white dark:bg-slate-950 shadow-lg ring-1 ring-black ring-opacity-5 border dark:border-slate-800 focus:outline-none">
              <div className="p-4 border-b dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Notifications</h3>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-50">3 New Critical Exceptions</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">High value duplicates detected in GBP ledger.</p>
                  <p className="text-xs text-slate-400 mt-2">10 minutes ago</p>
                </div>
                <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-50">n8n Pipeline Completed</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Stripe to Airtable sync finished successfully.</p>
                  <p className="text-xs text-slate-400 mt-2">1 hour ago</p>
                </div>
                <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-50">System Maintenance</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Database indexing scheduled for 2:00 AM UTC.</p>
                  <p className="text-xs text-slate-400 mt-2">5 hours ago</p>
                </div>
              </div>
              <div className="p-2 border-t dark:border-slate-800 text-center">
                <Link href="/exceptions" className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium block p-2">
                  View all exceptions
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative ml-3" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex max-w-xs items-center rounded-full bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950 transition-transform active:scale-95"
            id="user-menu-button"
          >
            <span className="sr-only">Open user menu</span>
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-sm font-semibold">
              JM
            </div>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white dark:bg-slate-950 shadow-lg ring-1 ring-black ring-opacity-5 border dark:border-slate-800 focus:outline-none">
              <div className="px-4 py-3 border-b dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">Jeff Marksman</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">Admin &bull; Finance Ops</p>
              </div>
              <div className="py-1">
                <Link
                  href="/settings"
                  className="flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                  onClick={() => setShowProfile(false)}
                >
                  <Settings className="mr-3 h-4 w-4 text-slate-400" />
                  Account Settings
                </Link>
                <Link
                  href="/"
                  className="flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                  onClick={() => setShowProfile(false)}
                >
                  <ExternalLink className="mr-3 h-4 w-4 text-slate-400" />
                  View Landing Page
                </Link>
              </div>
              <div className="py-1 border-t dark:border-slate-800">
                <button
                  onClick={() => setShowProfile(false)}
                  className="flex w-full items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  <LogOut className="mr-3 h-4 w-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
