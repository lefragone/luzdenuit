'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border text-sm text-muted-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-20 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo y autor */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
          <Image
            src="/logo.png"
            alt="Logo Luzdenuit"
            width={170}
            height={170}
            className="object-contain rounded-3xl"
            priority
          />
        </div>

        {/* Navegación */}
        <div className="space-y-2 text-center md:text-left">
          <h4 className="text-foreground font-semibold mb-1">Navegación</h4>
          <ul className="space-y-1">
            <li><Link href="/productos" className="hover:text-primary transition">Productos</Link></li>
            <li><Link href="/about" className="hover:text-primary transition">Sobre Nosotros</Link></li>
            <li><Link href="/contacto" className="hover:text-primary transition">Contacto</Link></li>
            <li><Link href="/faq" className="hover:text-primary transition">Preguntas Frecuentes</Link></li>
          </ul>
        </div>

        {/* Políticas */}
        <div className="space-y-2 text-center md:text-left">
          <h4 className="text-foreground font-semibold mb-1">Políticas</h4>
          <ul className="space-y-1">
            <li><Link href="/politicas" className="hover:text-primary transition">Privacidad</Link></li>
            <li><Link href="/envios" className="hover:text-primary transition">Envío</Link></li>
            <li><Link href="/reembolsos" className="hover:text-primary transition">Reembolso</Link></li>
            <li><Link href="/terminos" className="hover:text-primary transition">Términos del servicio</Link></li>
          </ul>
        </div>

        {/* Redes sociales */}
        <div className="space-y-2 text-center md:text-left">
          <h4 className="text-foreground font-semibold mb-1">Síguenos</h4>
          <div className="flex justify-center md:justify-start gap-4">
            <Link href="https://www.facebook.com/profile.php?id=61572037095512" target="_blank" className="hover:text-primary transition">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="https://www.instagram.com/luzdenuitvelas" target="_blank" className="hover:text-primary transition">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-border text-center text-xs py-4 px-4">
  © {new Date().getFullYear()} Luzdenuit. Todos los derechos reservados. Desarrollado por{' '}
  <a
    href="https://wa.me/573023017673?text=Hola%20CrisDev%2C%20estoy%20interesado%20en%20tener%20un%20sitio%20web%20como%20Luzdenuit."
    target="_blank"
    rel="noopener noreferrer"
    className="text-primary font-medium hover:underline"
  >
    CrisDev
  </a>
</div>

    </footer>
  )
}
