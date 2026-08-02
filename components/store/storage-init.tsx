"use client";

import { ensureSeed } from "@/lib/storage";
import { useEffect } from "react";

export function StorageInit() {
  useEffect(() => {
    ensureSeed();
  }, []);
  return null;
}
