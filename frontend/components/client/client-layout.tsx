import * as React from "react"
import { Sidebar } from "./sidebar"
import { Topbar } from "./topbar"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Sidebar />
            <div className="pl-[260px] flex flex-col min-h-screen">
                <Topbar />
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
