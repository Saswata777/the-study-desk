"use client";
import React, { createContext, useContext, useState } from "react";

interface DemoContextValue {
  isDemoMode: boolean;
  toggleDemoMode: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(false);
  const toggleDemoMode = () => setIsDemoMode((v) => !v);
  return (
    <DemoContext.Provider value={{ isDemoMode, toggleDemoMode }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}

// Pre-filled test data for demo mode
export const DEMO_SHIPPING = {
  name:    "Arjun Sharma",
  school:  "Delhi University",
  email:   "arjun.sharma@du.ac.in",
  phone:   "9876543210",
  address: "42, Kamla Nagar, Near Metro Station",
  city:    "New Delhi",
  state:   "Delhi",
  pincode: "110007",
};
