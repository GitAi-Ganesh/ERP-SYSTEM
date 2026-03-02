"use client"
import * as React from "react";
import { Search, Bell, HelpCircle, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/api";

export function Topbar() {
    const pathname = usePathname();
    const router = useRouter();

    // Create readable breadcrumb
    const routes = pathname.split('/').filter(Boolean);
    const activeRoute = routes.length > 1 ? routes[routes.length - 1] : "Overview";

    const handleLogout = () => {
        api.logout();
        router.push('/');
    }

    return (
        <div className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-20">
            <div className="flex items-center flex-1">
                <div className="text-sm text-slate-500 font-medium">
                    <span className="hover:text-slate-900 cursor-pointer transition-colors capitalize">Dashboard</span>
                    <span className="mx-2">/</span>
                    <span className="text-slate-900 capitalize">{activeRoute}</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        type="search"
                        placeholder="Search... (Ctrl+K)"
                        className="pl-9 h-9 bg-slate-50 border-slate-200 focus-visible:ring-1 focus-visible:ring-slate-300"
                    />
                </div>

                <div className="flex items-center gap-2 border-l pl-4 ml-2">
                    <button className="h-9 w-9 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
                        <Bell className="h-5 w-5" />
                    </button>
                    <button className="h-9 w-9 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
                        <HelpCircle className="h-5 w-5" />
                    </button>
                    <button onClick={handleLogout} className="h-9 w-9 flex items-center justify-center rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors ml-2" title="Sign Out">
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
