"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { type FC } from "react";

import { SidebarProvider } from "@/components/ui/sidebar";
import { StoreProviders } from "@/stores/storeProviders";

import getQueryClient from "./getQueryClient";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: FC<ProvidersProps> = ({ children }) => {
  const queryClient = getQueryClient();

  return (
    <>
      <StoreProviders>
        <QueryClientProvider client={queryClient}>
          <SidebarProvider>{children}</SidebarProvider>
        </QueryClientProvider>
      </StoreProviders>
    </>
  );
};
