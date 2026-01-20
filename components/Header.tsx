import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold text-gray-900">
          <Link href="/">MyBrand</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Features</Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
        </nav>

        {/* Mobile Menu Button (Placeholder) */}
        <div className="md:hidden">
          <button className="text-gray-600 focus:outline-none p-2" aria-label="Menu">
            <div className="w-6 h-0.5 bg-gray-600 mb-1.5"></div>
            <div className="w-6 h-0.5 bg-gray-600 mb-1.5"></div>
            <div className="w-6 h-0.5 bg-gray-600"></div>
          </button>
        </div>
      </div>
    </header>
  );
}
