import { useState } from "react";
import { Outlet } from "react-router-dom";
import { MarketHeader } from "./MarketHeader.jsx";

export function AppShell() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-cm-cream">
      <MarketHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className="flex-1">
        <Outlet context={{ searchQuery }} />
      </main>
      <footer className="border-t border-cm-brown/10 bg-cm-card py-6 text-center text-sm text-cm-brown/55">
        CondoMarket — marketplace do seu condomínio
      </footer>
    </div>
  );
}
