'use client'

import { motion } from 'framer-motion'

export default function TerminosServicioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-24 sm:px-8 xl:px-20 max-w-4xl mx-auto mt-[128px] space-y-8">
      {/* ENCABEZADO */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold font-[family-name:var(--font-rouge-script)]">
          Términos del Servicio ✨
        </h1>
        <p className="text-sm text-muted-foreground">
          Última actualización: 5 de octubre de 2024
        </p>
      </motion.div>

      {/* CONTENIDO */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="space-y-6 text-base leading-relaxed text-muted-foreground"
      >
        <div>
          <h2 className="font-semibold text-foreground">1. Introducción</h2>
          <p>
            Bienvenido a Luzdenuit. Al acceder a nuestro sitio web www.luzdenuit.com, aceptas estos Términos y Condiciones. Si no estás de acuerdo, te pedimos no usar nuestros servicios.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">2. Productos</h2>
          <p>
            Ofrecemos velas y fragancias artesanales. Podemos modificar o descontinuar productos en cualquier momento y corregir errores de precios o descripciones si es necesario.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">3. Precios y pagos</h2>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Precios expresados en pesos colombianos (COP).</li>
            <li>Aceptamos pagos mediante Wompi, Addi o transferencias a Bancolombia.</li>
            <li>El pedido se confirma una vez verificado el pago.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">4. Envío y entrega</h2>
          <p>
            Realizamos envíos en todo Colombia. Los tiempos se estiman durante el checkout, pero pueden variar. No somos responsables por retrasos de transportadoras o causas externas.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">5. Devoluciones y cancelaciones</h2>
          <p>
            Aceptamos devoluciones de productos defectuosos dentro de los 5 días hábiles tras la entrega. No aceptamos devoluciones de productos usados o abiertos.
          </p>
          <p className="mt-1">
            Para iniciar una devolución, escríbenos a <strong>luzdenuit3@gmail.com</strong> con el número de pedido y motivo.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">6. Propiedad intelectual</h2>
          <p>
            Todo el contenido del sitio es propiedad exclusiva de Luzdenuit. Está prohibida su reproducción o uso sin autorización.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">7. Limitación de responsabilidad</h2>
          <p>
            Luzdenuit no se hace responsable por daños indirectos derivados del uso del sitio o productos. La responsabilidad se limita al valor del producto adquirido.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">8. Modificaciones</h2>
          <p>
            Podemos modificar estos Términos en cualquier momento. Notificaremos los cambios publicando la versión actualizada en nuestro sitio. Te recomendamos revisarlos periódicamente.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">9. Legislación aplicable</h2>
          <p>
            Estos Términos se rigen por las leyes de la República de Colombia.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">10. Contacto</h2>
          <ul className="list-disc list-inside mt-2">
            <li>Correo: luzdenuit3@gmail.com</li>
            <li>Teléfono: +57 319 6791189</li>
          </ul>
        </div>

        <p className="mt-6 text-center italic text-muted-foreground">
          Gracias por elegir Luzdenuit. Trabajamos para llenar tus espacios de luz y aroma. ✨
        </p>
      </motion.div>
    </div>
  )
}
