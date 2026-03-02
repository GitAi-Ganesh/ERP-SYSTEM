import Link from 'next/link'

const navItems = [
    { name: 'About Us', href: '/about-us' },
    { name: 'Our Product', href: '/our-product' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Company Policy', href: '/company-policy' },
    { name: 'Contact Us', href: '/contact-us' },
]

export default function SecondaryNav() {
    return (
        <nav className="sticky top-20 z-40 w-full bg-gray-50 border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center items-center h-12 overflow-x-auto no-scrollbar">
                    <ul className="flex justify-center gap-10 text-sm font-medium text-gray-600 whitespace-nowrap px-4 py-2">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className="relative hover:text-blue-600 transition-colors duration-300 tracking-wide after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all hover:after:w-full"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    )
}
