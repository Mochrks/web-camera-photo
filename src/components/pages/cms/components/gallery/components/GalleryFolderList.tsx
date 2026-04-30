"use client";

import React from "react";
import { Folder } from "lucide-react";
import { GalleryFolderItem } from "@/types/services/session";

interface GalleryFolderListProps {
  sessions: GalleryFolderItem[];
  handleOpenSession: (session: GalleryFolderItem) => void;
}

export const GalleryFolderList = ({ sessions, handleOpenSession }: GalleryFolderListProps) => {
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-neutral-50/50 dark:bg-neutral-800/50 border-b border-neutral-100 dark:border-neutral-800">
              <th className="px-8 py-6 text-[10px] font-bold text-neutral-400 uppercase tracking-widest pl-10">
                Customer Name
              </th>
              <th className="px-8 py-6 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                Folder
              </th>
              <th className="px-8 py-6 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-center">
                Sessions
              </th>
              <th className="px-8 py-6 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right pr-10">
                Last Activity
              </th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session, index) => (
              <tr
                key={session.customerName + index}
                onClick={() => handleOpenSession(session)}
                className="group border-b border-neutral-50 dark:border-neutral-800 last:border-none hover:bg-indigo-50/30 dark:hover:bg-indigo-500/5 cursor-pointer transition-colors"
              >
                <td className="px-8 py-5 pl-10">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Folder className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-black text-neutral-900 dark:text-white uppercase tracking-tight group-hover:text-indigo-600 transition-colors">
                      {session.customerName}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 font-mono">
                    {session.folderName}
                  </span>
                </td>
                <td className="px-8 py-5 text-center">
                  <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-[10px] font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-widest">
                    {session.totalSessions} Sessions
                  </span>
                </td>
                <td className="px-8 py-5 text-right pr-10">
                  <span className="text-xs font-bold text-neutral-400 uppercase">
                    {new Date(session.lastActivityAt).toLocaleDateString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
