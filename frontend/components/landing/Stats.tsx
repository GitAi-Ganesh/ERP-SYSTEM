export default function Stats() {
    return (
        <section className="w-full bg-gray-50 py-16 border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-4 text-center">
                    <div className="flex-1">
                        <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Projects Delivered</div>
                    </div>

                    <div className="hidden md:block w-px h-12 bg-gray-200"></div>

                    <div className="flex-1">
                        <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Uptime</div>
                    </div>

                    <div className="hidden md:block w-px h-12 bg-gray-200"></div>

                    <div className="flex-1">
                        <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Clients</div>
                    </div>

                    <div className="hidden md:block w-px h-12 bg-gray-200"></div>

                    <div className="flex-1">
                        <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Support</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
