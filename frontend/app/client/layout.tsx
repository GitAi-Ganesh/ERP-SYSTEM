"use client"
import { DashboardLayout } from "@/components/client/client-layout"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

export default function Layout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem("access_token")
        if (!token) {
            router.push('/')
            return
        }
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.role !== 'CUSTOMER' && payload.role !== 'ADMIN') { // Admin can view it too, or strict it
                router.push('/')
                return
            }
            if (payload.role === 'ADMIN') {
                // optional: force admin into admin
                router.push('/admin')
                return
            }
        } catch (e) {
            router.push('/')
            return
        }
        setMounted(true)
    }, [router])

    if (!mounted) {
        return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-blue-600" /></div>
    }

    return <DashboardLayout>{children}</DashboardLayout>
}
