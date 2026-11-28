
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { TreePine, Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Resorts', path: '/resorts' },
  { name: 'Safaris', path: '/safaris' },
  { name: 'Packages', path: '/packages' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive
        ? 'text-green-800'
        : 'text-gray-600 hover:text-green-800'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-green-900 flex items-center justify-center shadow-md">
            <TreePine size={27} className="text-green-100" />
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-green-950">
              Corbett<span className="text-green-600">.</span>
            </h1>

            <p className="text-[9px] tracking-[2px] font-bold text-gray-500">
              WILDLIFE • STAYS • SAFARIS
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkClass}
              end={link.path === '/'}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className="hidden lg:flex items-center gap-2 bg-green-900 hover:bg-green-800 text-white px-5 py-3 rounded-lg text-sm font-semibold transition"
        >
          Plan Your Trip
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-green-950 p-2"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={linkClass}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-green-900 text-white text-center py-3 rounded-lg font-semibold"
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
