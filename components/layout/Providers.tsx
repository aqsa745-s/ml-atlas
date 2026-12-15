"use client";
import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import { useUI } from "@/lib/store";

export default function Providers({ children }: { children: React.ReactNode }) {
  const reduce = useUI((s) => s.reduceMotion);
  useEffect(() => { useUI.persist.rehydrate(); }, []);
  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduce);
  }, [reduce]);
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
    </ThemeProvider>
  );
}
