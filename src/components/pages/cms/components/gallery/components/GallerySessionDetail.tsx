"use client";

import React from "react";
import { ChevronLeft, Download, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { GallerySessionItem } from "@/types/services/session";

interface GallerySessionDetailProps {
  sessions: GallerySessionItem[];
  handleCloseSession: () => void;
}

export const GallerySessionDetail = ({
  sessions,
  handleCloseSession,
}: GallerySessionDetailProps) => {
  const customerName = sessions[0]?.customerName || "Customer Gallery";
  const totalPhotos = sessions.reduce((acc, session) => acc + session.totalPhotos, 0);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCloseSession}
            className="rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h3 className="text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-tight">
              {customerName}
            </h3>
            <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest pl-0.5">
              Customer Gallery • {sessions.length} Sessions Found
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl border border-indigo-100 dark:border-indigo-500/20">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
              {totalPhotos} Total Items
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        {sessions.map((session) => (
          <div key={session.sessionId} className="space-y-6">
            <div className="flex items-center gap-3 border-l-4 border-indigo-500 pl-4 py-1">
              <Camera className="w-5 h-5 text-indigo-500" />
              <h4 className="text-lg font-black text-neutral-900 dark:text-white uppercase tracking-tight">
                Session: {session.sessionCode}
              </h4>
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
                ({session.totalPhotos} items)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {session.photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative bg-neutral-50 dark:bg-neutral-800 rounded-3xl overflow-hidden border border-neutral-100 dark:border-neutral-700 aspect-square shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={photo.photoUrl}
                      alt={`Photo ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      unoptimized={true}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-bold text-white/60 uppercase tracking-widest">
                          {photo.mimeType.split("/")[1]}
                        </span>
                        <span className="text-[10px] font-black text-white uppercase tracking-tight">
                          {photo.fileSize}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 rounded-lg bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-indigo-600 border border-white/30"
                          onClick={() => window.open(photo.photoUrl, "_blank")}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
