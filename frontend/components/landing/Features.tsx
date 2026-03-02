import { Server, Shield, Activity } from 'lucide-react'

const features = [
    {
        title: 'Scalable Architecture',
        description: 'Built to handle millions of requests seamlessly, ensuring your business never hits a performance ceiling.',
        icon: Server,
    },
    {
        title: 'Secure Infrastructure',
        description: 'Enterprise-grade security at every layer, protecting your sensible data with industry-leading encryption.',
        icon: Shield,
    },
    {
        title: 'Real-time Analytics',
        description: 'Make data-driven decisions faster with real-time insights and comprehensive reporting dashboards.',
        icon: Activity,
    },
]

export default function Features() {
    return (
        <section className="w-full bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col items-center text-center hover:-translate-y-1"
                        >
                            <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
