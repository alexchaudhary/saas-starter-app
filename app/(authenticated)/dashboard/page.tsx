"use client";

import React, { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function Dashboard() {
  const { user } = useUser();
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome, {user?.firstName || "User"}!
        </h1>
        <div className="bg-primary/10 text-primary text-xs font-semibold px-2.5 py-0.5 rounded">
          Event-Driven Architecture Active
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="p-6 bg-card border rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-2">User Profile Metadata</h2>
          <p className="text-sm text-muted-foreground">Email: {user?.primaryEmailAddress?.emailAddress}</p>
          <p className="text-sm text-muted-foreground mt-1">User ID: {user?.id}</p>
        </div>

        <div className="p-6 bg-card border rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Event Streams Overview</h2>
          <p className="text-xs font-mono bg-muted p-2 rounded text-destructive mt-2">
            [*] Monitoring queue: clerk_user_events
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Search Background Tasks</label>
        <Input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-md"
        />
      </div>
    </div>
  );
}
