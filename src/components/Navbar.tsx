'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  Menu,
  X,
  Home,
  ShoppingCart,
  Mail,
  Flame,
  Search,
  Moon,
  Sun,
  Handshake,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const router = useRouter()

  const handleBuscar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const query = busqueda.trim()
    if (query) {
      router.push(`/productos?busqueda=${encodeURIComponent(query)}`)
      setIsOpen(false)
    }
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme')
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark')
      setIsDark(true)
    }
  }, [])

  const toggleDarkMode = () => {
    const root = document.documentElement
    if (root.classList.contains('dark')) {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setIsDark(false)
    } else {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setIsDark(true)
    }
  }

  const menuItems = [
    { name: 'Inicio', href: '/', icon: <Home className="w-5 h-5 text-primary" /> },
    { name: 'Sobre nosotros', href: '/about', icon: <Handshake className="w-5 h-5 text-primary" /> },
    { name: 'Productos', href: '/productos', icon: <ShoppingCart className="w-5 h-5 text-primary" /> },
    { name: 'Contacto', href: '/contacto', icon: <Mail className="w-5 h-5 text-primary" /> },
    
  ]

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`py-4 fixed top-0 w-full z-50  transition-all duration-300 ${
        scrolled
          ? 'bg-card sm:bg-background/90 sm:backdrop-blur shadow-md border-border'
          : 'bg-card border-border'
      }`}
      
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link
            href="/"
            className="text-4xl font-bold tracking-wide text-foreground font-[family-name:var(--font-rouge-script)]"
          >
            Luz de nuit 🕯️
          </Link>

          {/* Buscador + Modo Oscuro (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative w-72">
              <form onSubmit={handleBuscar}>
                <input
                  type="text"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar productos..."
                  className="w-full px-4 py-3 pr-10 text-base md:text-lg font-medium border rounded-full bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              </form>
            </div>

            <button
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full flex items-center justify-center transition hover:bg-muted hover:text-primary text-foreground"
              aria-label="Toggle Dark Mode"
            >
              <motion.div
                key={isDark ? 'sun' : 'moon'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-blue-500" />
                )}
              </motion.div>
            </button>
          </div>

          {/* Menú Desktop */}
          <div className="hidden md:flex space-x-12">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <Link
                  href={item.href}
                  className="text-foreground hover:text-primary transition flex items-center space-x-2 font-[family-name:var(--font-rouge-script)]"
                >
                  {hoveredItem === item.name ? (
                    <Flame className="w-5 h-5 text-accent" />
                  ) : (
                    item.icon
                  )}
                  <span className="text-lg md:text-xl font-semibold tracking-wide">
                    {item.name}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {/* Botón menú mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Mobile */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-64 bg-card shadow-2xl border-l border-border z-50 p-6 flex flex-col space-y-6"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            >
              <button
                className="self-end p-2 text-foreground hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>

              {/* Buscador Mobile */}
              <form
                onSubmit={handleBuscar}
                className="flex items-center relative w-full"
              >
                <input
                  type="text"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar..."
                  className="w-full px-4 py-3 text-base md:text-lg font-medium border rounded-full bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              </form>

              {/* Botón dark mode en mobile */}
              <button
                onClick={toggleDarkMode}
                className="w-10 h-10 rounded-full flex items-center justify-center transition hover:bg-muted hover:text-primary text-foreground"
                aria-label="Toggle Dark Mode"
              >
                <motion.div
                  key={isDark ? 'sun-mobile' : 'moon-mobile'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isDark ? (
                    <Sun className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <Moon className="w-5 h-5 text-blue-500" />
                  )}
                </motion.div>
              </button>

              {/* Menú Mobile Links */}
              {menuItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link
                    href={item.href}
                    className="text-foreground hover:text-primary transition-all duration-300 flex items-center space-x-2 text-lg font-[family-name:var(--font-rouge-script)]"
                    onClick={() => setIsOpen(false)}
                  >
                    {hoveredItem === item.name ? (
                      <Flame className="w-5 h-5 text-accent" />
                    ) : (
                      item.icon
                    )}
                    <span className="text-lg md:text-xl font-semibold tracking-wide">
                      {item.name}
                    </span>
                  </Link>
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
