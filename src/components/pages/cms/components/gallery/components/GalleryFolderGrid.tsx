"use client";

import React from "react";
import { Folder, Calendar, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GalleryFolderItem } from "@/types/services/session";

interface GalleryFolderGridProps {
  sessions: GalleryFolderItem[];
  handleOpenSession: (session: GalleryFolderItem) => void;
}

export const GalleryFolderGrid = ({ sessions, handleOpenSession }: GalleryFolderGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence mode="popLayout">
        {sessions.map((session, index) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            key={session.customerName + index}
            onClick={() => handleOpenSession(session)}
            className="group p-6 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all duration-300 cursor-pointer"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm relative overflow-hidden">
                  <Folder className="w-8 h-8" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest pl-1">
                    Sessions
                  </p>
                  <p className="text-sm font-black text-neutral-900 dark:text-white flex items-center justify-end gap-1">
                    <Layers className="w-3 h-3 text-indigo-500" />
                    {session.totalSessions}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-black text-neutral-900 dark:text-white uppercase tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {session.customerName}
                </h4>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-neutral-50 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-neutral-400">
                  <Calendar className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase">
                    Last Activity: {new Date(session.lastActivityAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
