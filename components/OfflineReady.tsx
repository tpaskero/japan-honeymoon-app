'use client';
import { useEffect } from 'react';

/** Registers the service worker that keeps a copy of the plan for subway dead zones. */
export function OfflineReady() {
  useEffect(() => {
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
