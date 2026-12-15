"use client"

import dynamic from "next/dynamic"

/** Carga las órbitas (three.js) solo en el navegador y fuera del bundle inicial. */
export const HeroBackground = dynamic(() => import("./OrbitHero").then((m) => m.OrbitHero), { ssr: false })
