"use client";

import dynamic from "next/dynamic";

// Each of these is large, so a page loads only its own.
export const CompareStates = dynamic(() => import("@/components/dashboards/compare"));
export const TimeMachine = dynamic(() => import("@/components/dashboards/TimeMachine"));
export const Board = dynamic(() => import("@/components/dashboards/board/Board"));
export const Returns = dynamic(() => import("@/components/dashboards/Returns"));
export const ReturnsLead = dynamic(() => import("@/components/dashboards/Returns").then((m) => m.ReturnsChart));
