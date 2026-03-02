import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="w-full bg-slate-900 border-t border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center">
                                <span className="text-white font-bold text-sm">E</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white">Systematic College ERP</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Transforming college management with scalable digital solutions. Enterprise-grade ERP for modern educational institutions.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">About Us</Link></li>
                            <li><Link href="/careers" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Careers</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Product</h4>
                        <ul className="space-y-4">
                            <li><Link href="/solutions" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Solutions</Link></li>
                            <li><Link href="/pricing" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Pricing</Link></li>
                            <li><Link href="/features" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Features</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 text-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Systematic College ERP. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
