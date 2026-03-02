"use client"
import * as React from "react";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, CreditCard, HelpCircle, Briefcase, Settings } from "lucide-react";

const adminNavigation = [
    { name: 'Admin Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'All Projects', href: '/admin/projects', icon: Briefcase },
    { name: 'All Clients', href: '/admin/clients', icon: Users },
    { name: 'Invoices', href: '/admin/invoices', icon: CreditCard },
    { name: 'Service Requests', href: '/admin/support', icon: HelpCircle },
];

const customerNavigation = [
    { name: 'My Dashboard', href: '/client', icon: LayoutDashboard },
    { name: 'My Projects', href: '/client/projects', icon: Briefcase },
    { name: 'My Invoices', href: '/client/invoices', icon: CreditCard },
    { name: 'Support Tickets', href: '/client/support', icon: HelpCircle },
];

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();
    const isAdmin = pathname.startsWith('/admin');
    const navigation = isAdmin ? adminNavigation : customerNavigation;

    return (
        <div className={cn("flex flex-col w-[260px] border-r bg-white h-screen fixed left-0 top-0", className)}>
            <div className="flex h-16 items-center px-6 border-b">
                <div className="flex items-center gap-2 pl-2">
                    <div className="animate-float">
                        <Image
                            src="/logo.png"
                            alt="Systematic College ERP Logo"
                            width={160}
                            height={48}
                            className="h-[48px] w-auto object-contain logo-glow"
                            priority
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-3">
                <div className="mb-4 px-3">
                    <h2 className="mb-2 text-[12px] font-semibold tracking-wider uppercase text-slate-400">
                        {isAdmin ? "Admin Portal" : "Client Portal"}
                    </h2>
                    <nav className="space-y-1">
                        {navigation.map((item) => {
                            const isCurrent = pathname === item.href || pathname.startsWith(`${item.href}/`);
                            const current = (item.href === '/client' || item.href === '/admin') ? pathname === item.href : isCurrent;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        current
                                            ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-l-[3px] border-transparent",
                                        "group flex items-center px-3 py-2 text-sm font-medium rounded-r-md transition-colors"
                                    )}
                                >
                                    <item.icon
                                        className={cn(
                                            current ? "text-blue-600" : "text-slate-400 group-hover:text-slate-500",
                                            "mr-3 flex-shrink-0 h-5 w-5"
                                        )}
                                        aria-hidden="true"
                                    />
                                    {item.name}
                                </Link>
                            )
                        })}
                    </nav>
                </div>
            </div>

            <div className="border-t p-4 px-6">
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-slate-200" />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{isAdmin ? "Admin User" : "Client"}</p>
                        <p className="text-xs text-slate-500 truncate">Settings</p>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                        <Settings className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
