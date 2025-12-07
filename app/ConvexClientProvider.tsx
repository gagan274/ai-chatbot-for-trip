"use client";
import React from 'react'
import { ConvexProvider } from 'convex/react'
import { ConvexReactClient } from 'convex/react'
import type { ReactNode } from 'react'
import Provider from './provider';
const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return <ConvexProvider client={convex}>
    <Provider>
        {children}
    </Provider>
        </ConvexProvider>;
}

export default ConvexClientProvider;