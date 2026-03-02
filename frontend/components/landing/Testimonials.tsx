export default function Testimonials() {
    const testimonials = [
        {
            name: 'Sarah Jenkins',
            company: 'TechFlow Inc.',
            text: '”Switching to Systematic College ERP was the best decision we made this year. The platform is incredibly fast, and their support team is top-notch.”',
        },
        {
            name: 'David Chen',
            company: 'Global Retailers',
            text: '”The scalable architecture helped us handle our Black Friday traffic without a single hiccup. Highly recommended for enterprise needs.”',
        },
        {
            name: 'Emily Parker',
            company: 'Nexus Marketing',
            text: '”We’ve seen a 40% increase in productivity since moving to their real-time analytics dashboard. The UI is just gorgeous.”',
        },
    ]

    return (
        <section className="w-full bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Loved by Industry Leaders</h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what our enterprise clients have to say about our solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
                        >
                            <p className="text-gray-600 italic mb-8 leading-relaxed">
                                {testimonial.text}
                            </p>
                            <div>
                                <div className="font-semibold text-slate-900">{testimonial.name}</div>
                                <div className="text-sm text-blue-600">{testimonial.company}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
