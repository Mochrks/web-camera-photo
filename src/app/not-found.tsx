import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex flex-col items-center justify-center p-4">
      <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none mb-8">
        <Sparkles className="text-white w-8 h-8" />
      </div>
      <h1 className="text-8xl font-black text-neutral-900 dark:text-white mb-4 tracking-tighter">
        404
      </h1>
      <h2 className="text-2xl font-bold text-neutral-700 dark:text-neutral-300 mb-2">
        Page Not Found
      </h2>
      <p className="text-neutral-500 dark:text-neutral-400 text-center max-w-md mb-8">
        Oops! The page you are looking for doesnt exist or has been moved. Please check the URL or
        go back to the homepage.
      </p>

      <div className="flex items-center gap-4">
        <Button
          asChild
          variant="outline"
          className="rounded-xl h-12 px-6 gap-2 border-neutral-200 dark:border-neutral-800"
        >
          <Link href="/">
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Link>
        </Button>
        <Button
          asChild
          className="rounded-xl h-12 px-6 bg-indigo-600 hover:bg-indigo-700 text-white gap-2 shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95"
        >
          <Link href="/">
            <Home className="w-4 h-4" />
            Homepage
          </Link>
        </Button>
      </div>
    </div>
  );
}
