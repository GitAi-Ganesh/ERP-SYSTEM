"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowUpRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function OverviewPage() {
    const router = useRouter();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
                    <p className="text-slate-500 mt-1">High level metrics across your agency.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button onClick={() => router.push('/client/projects')}>
                        <Plus className="mr-2 h-4 w-4" /> Go to Projects
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[
                    { title: "Navigation Engine", metric: "Operational", trend: "Routes connected" },
                    { title: "Total Revenue", metric: "$45,231", trend: "+20.1% from last month" },
                    { title: "Open Tickets", metric: "12", trend: "Demo data" },
                    { title: "System Status", metric: "Online", trend: "FastAPI responding" }
                ].map((kpi, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">{kpi.title}</CardTitle>
                            <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{kpi.metric}</div>
                            <p className="text-xs text-slate-500 mt-1">{kpi.trend}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Welcome to the dedicated Overview Page</CardTitle>
                    <CardDescription>
                        Notice that clicking "Overview" vs "Projects" in the Sidebar now correctly switches the page entirely using Next.js!
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600">The application flow architecture has been properly converted to a multi-route Next.js App Router system.</p>
                </CardContent>
            </Card>
        </div>
    )
}
