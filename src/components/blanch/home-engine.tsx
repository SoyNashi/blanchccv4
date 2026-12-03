"use client";
import { useEffect } from "react";
import { startEngine } from "@/lib/blanch-engine";

/** Arranca el motor de scroll de la home (vanilla, sin dependencias). */
export default function HomeEngine() {
  useEffect(() => startEngine(), []);
  return null;
}
