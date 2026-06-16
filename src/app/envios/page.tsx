'use client'

import { motion } from 'framer-motion'

export default function PoliticaEnvioPage() {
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
          Política de Envío ✨
        </h1>
        <p className="text-sm text-muted-foreground">
          Última Actualización: 5 de octubre de 2024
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
          <h2 className="font-semibold text-foreground">1. Alcance del Envío</h2>
          <p>
            En Luzdenuit, realizamos envíos a todo el territorio nacional de Colombia, garantizando que nuestros productos lleguen a cada rincón del país con seguridad y eficiencia.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">2. Tiempo de Procesamiento</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Procesamos los pedidos dentro de 1 a 3 días hábiles después de confirmar el pago.</li>
            <li>Recibirás un correo electrónico de confirmación una vez que tu pedido haya sido enviado.</li>
            <li>Nos esforzamos por minimizar los tiempos de procesamiento para garantizar una entrega rápida y eficiente.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">3. Métodos de Envío</h2>
          <p>
            Trabajamos con servicios de mensajería confiables como Domiciliarios, Coordinadora, Interrapidísimo y Deprisa, según la ubicación y necesidad.
          </p>
          <p className="mt-2 font-medium">Tiempos estimados de entrega:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Medellín y área metropolitana: Entre 1 y 2 días hábiles.</li>
            <li>Ciudades principales: Entre 2 y 4 días hábiles.</li>
            <li>Otras ciudades: Entre 3 y 8 días hábiles.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">4. Horarios y Fechas de Entrega</h2>
          <p>
            Nos esforzamos por cumplir con los tiempos de entrega estimados, pero no podemos garantizar horas y fechas específicas de entrega. Los tiempos pueden variar debido a factores externos como condiciones climáticas o retrasos en mensajería.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">5. Costos de Envío</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Medellín y Área Metropolitana: $10.000</li>
            <li>Valor de envío nacional: $13.000</li>
            <li>
              <strong>Promoción:</strong> Envío gratis para compras superiores a $200.000 COP.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">6. Seguimiento de Pedidos</h2>
          <p>
            Una vez que tu pedido sea enviado, recibirás un número de seguimiento para monitorear el estado del envío. También puedes contactarnos por WhatsApp al <strong>+57 319 6791189</strong> si necesitas ayuda.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">7. Problemas con el Envío</h2>
          <p>
            Si tu pedido no llega dentro del tiempo estimado, contáctanos a <strong>luzdenuit3@gmail.com</strong> y te ayudaremos. Asegúrate de verificar bien la dirección al comprar, ya que no nos hacemos responsables por errores del cliente.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">8. Cambios y Devoluciones</h2>
          <p>
            Para más información, consulta nuestra sección de <strong>Política de Devoluciones</strong> en el sitio web.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">9. Contacto</h2>
          <p>
            Si tienes preguntas sobre esta política de envío, contáctanos:
          </p>
          <ul className="list-inside list-disc mt-2">
            <li>Email: luzdenuit3@gmail.com</li>
            <li>Teléfono: +57 319 6791189</li>
          </ul>
        </div>

        <p className="mt-6 text-center italic text-muted-foreground">
          En Luzdenuit, estamos comprometidos con ofrecerte el mejor servicio y garantizar que tus velas lleguen a ti con la calidad que mereces. ¡Gracias por confiar en nosotros! ✨
        </p>
      </motion.div>
    </div>
  )
}
