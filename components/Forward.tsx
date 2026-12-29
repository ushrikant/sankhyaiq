"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Posters and infographics used to sit on the topic page. Old links to them still work.
export default function Forward({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => { const h = window.location.hash; if (/^#(poster|infographics)/.test(h)) router.replace(`${to}${h}`); }, [router, to]);
  return null;
}
