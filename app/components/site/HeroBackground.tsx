"use client"

import dynamic from "next/dynamic"

/** Carga las órbitas (canvas) solo en el navegador. */
export const HeroBackground = dynamic(() => import("./OrbitHero").then((m) => m.OrbitHero), { ssr: false })
