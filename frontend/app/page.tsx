"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { api } from "@/lib/api"
import { Loader2, ArrowRight } from "lucide-react"
import SecondaryNav from "@/components/layout/SecondaryNav"
import Features from "@/components/landing/Features"
import Stats from "@/components/landing/Stats"
import Testimonials from "@/components/landing/Testimonials"
import Footer from "@/components/layout/Footer"

function getRoleFromToken() {
    if (typeof window === "undefined") return null;
    try {
        const token = localStorage.getItem("access_token");
        if (!token) return null;
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.role;
    } catch (e) {
        return null;
    }
}

export default function LandingPage() {
    const router = useRouter()
    const [view, setView] = useState<"landing" | "login" | "register">("landing")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // Auth state form
    const [email, setEmail] = useState("admin@test.com")
    const [password, setPassword] = useState("adminpass")

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setLoading(true)
        try {
            await api.login(email, password)
            const role = getRoleFromToken();
            if (role === 'ADMIN') {
                router.push('/admin');
            } else {
                router.push('/client');
            }
        } catch (err: any) {
            setError(err.message || "Login failed")
            setLoading(false)
        }
    }

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setLoading(true)
        try {
            await api.register(email, password)
            await api.login(email, password)
            const role = getRoleFromToken();
            if (role === 'ADMIN') {
                router.push('/admin');
            } else {
                router.push('/client');
            }
        } catch (err: any) {
            setError(err.message || "Registration failed")
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Top Navigation - Top Right Config as Requested */}
            <header className="h-20 border-b border-gray-100 flex items-center justify-between px-8 md:px-16 sticky top-0 bg-white z-50 shadow-sm">
                <div className="flex items-center gap-2 cursor-pointer pl-2" onClick={() => setView("landing")}>
                    <div className="animate-float">
                        <Image
                            src="/logo.png"
                            alt="Systematic College ERP Logo"
                            width={200}
                            height={60}
                            className="h-[60px] w-auto object-contain logo-glow"
                            priority
                        />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <Button variant="ghost" onClick={() => router.push('/enquiry')}>Enquiry</Button>
                    {view !== "login" && (
                        <Button variant="ghost" onClick={() => setView("login")}>Sign In</Button>
                    )}
                    {view !== "register" && (
                        <Button
                            className="rounded-xl px-6 py-2 h-auto shadow-md hover:bg-blue-700 transition-all duration-300"
                            onClick={() => setView("register")}
                        >
                            Register
                        </Button>
                    )}
                </div>
            </header>

            <SecondaryNav />

            <main className={`flex-1 flex flex-col animate-in fade-in duration-500 ${view === 'landing' ? 'w-full' : 'items-center justify-center p-8'}`}>
                {view === "landing" && (
                    <>
                        <div className="w-full flex-col flex items-center justify-center p-8 bg-gradient-to-b from-gray-50 to-white">
                            <div className="text-center max-w-3xl space-y-6 py-20">
                                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight text-center">
                                    Systematic College <br />
                                    <span className="block text-blue-600 mt-2">ERP System</span>
                                </h1>
                                <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mt-6">
                                    Transforming college management with scalable digital solutions.
                                </p>
                                <div className="flex items-center justify-center gap-4 mt-8">
                                    <Button
                                        className="h-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-base"
                                        onClick={() => setView("register")}
                                    >
                                        Get Started <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="h-auto border border-gray-300 hover:border-gray-400 px-8 py-3 rounded-lg transition text-base"
                                        onClick={() => setView("login")}
                                    >
                                        Sign In
                                    </Button>
                                </div>
                                <p className="text-sm text-gray-500 mt-6 font-medium">
                                    Trusted by growing businesses worldwide.
                                </p>
                            </div>
                        </div>

                        <Features />
                        <Stats />
                        <Testimonials />
                        <Footer />
                    </>
                )}

                {view === "login" && (
                    <Card className="w-full max-w-md shadow-xl border-slate-200">
                        <CardHeader>
                            <CardTitle className="text-2xl">Sign In</CardTitle>
                            <CardDescription>Enter your credentials to access the dashboard</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email</label>
                                    <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Password</label>
                                    <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                                </div>
                                {error && <p className="text-sm text-red-500">{error}</p>}
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                                    Login to Dashboard
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {view === "register" && (
                    <Card className="w-full max-w-md shadow-xl border-slate-200">
                        <CardHeader>
                            <CardTitle className="text-2xl">Create Account</CardTitle>
                            <CardDescription>Join as a new client today to explore</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleRegister} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email Address</label>
                                    <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Password</label>
                                    <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                                </div>
                                {error && <p className="text-sm text-red-500">{error}</p>}
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                                    Register & Login
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}
            </main>
        </div>
    )
}
