'use client'

import { motion } from 'framer-motion'

export default function PoliticasPage() {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-24 sm:px-8 xl:px-20 max-w-4xl mx-auto space-y-8 mt-[128px]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold font-[family-name:var(--font-rouge-script)]">
          Política de Privacidad ✨
        </h1>
        <p className="text-sm text-muted-foreground">
          Última Actualización: 5 de octubre de 2024
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="space-y-6 text-base leading-relaxed text-muted-foreground"
      >
        <section>
          <h2 className="text-xl font-semibold text-foreground">1. Introducción</h2>
          <p>
            En Luzdenuit, nos comprometemos a proteger y respetar su privacidad. Esta política de
            privacidad describe cómo recopilamos, utilizamos y protegemos su información personal, en cumplimiento con la legislación colombiana.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">2. Información que recopilamos</h2>
          <p>Recopilamos información personal que usted nos proporciona al realizar una compra, suscribirse a nuestro boletín o comunicarse con nosotros. Esta información puede incluir:</p>
          <ul className="list-disc pl-6">
            <li>Nombre</li>
            <li>Número de identificación</li>
            <li>Correo electrónico</li>
            <li>Dirección de envío</li>
            <li>Número de teléfono</li>
            <li>Información de pago (procesada mediante plataformas seguras)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">3. Cómo obtenemos su consentimiento</h2>
          <p>Al realizar una compra o proporcionarnos su información personal a través de nuestro sitio web, usted acepta esta política de privacidad. También puede otorgar su consentimiento al:</p>
          <ul className="list-disc pl-6">
            <li>Marcar una casilla indicando su aceptación durante el proceso de compra.</li>
            <li>Suscribirse a nuestro boletín de noticias, donde se solicitará su consentimiento explícito.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">4. Uso de la información</h2>
          <p>Utilizamos la información recopilada para:</p>
          <ul className="list-disc pl-6">
            <li>Procesar y gestionar sus pedidos.</li>
            <li>Comunicarnos con usted sobre su pedido y ofrecer soporte al cliente.</li>
            <li>Enviarle promociones y actualizaciones, si ha dado su consentimiento.</li>
            <li>Mejorar nuestros servicios y optimizar la experiencia del usuario.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">5. Compartir información</h2>
          <p>No vendemos ni alquilamos su información personal a terceros. Sin embargo, podemos compartir su información con:</p>
          <ul className="list-disc pl-6">
            <li>Proveedores de servicios que nos ayudan a operar nuestra tienda (como plataformas de pago y servicios de envío).</li>
            <li>Autoridades competentes cuando sea necesario para cumplir con la ley.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">6. Seguridad de la información</h2>
          <p>Implementamos medidas de seguridad para proteger su información personal. Sin embargo, recuerde que ningún método de transmisión por Internet o de almacenamiento electrónico es completamente seguro.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">7. Derechos de los usuarios</h2>
          <p>De acuerdo con la Ley 1581 de 2012, usted tiene derecho a:</p>
          <ul className="list-disc pl-6">
            <li>Conocer, actualizar y rectificar su información personal.</li>
            <li>Solicitar la eliminación de sus datos personales.</li>
            <li>Revocar la autorización para el tratamiento de sus datos.</li>
            <li>Acceder a la información que hayamos recopilado sobre usted.</li>
          </ul>
          <p>Para ejercer estos derechos, puede contactarnos a través de: <a href="mailto:luzdenuit3@gmail.com" className="text-primary underline">luzdenuit3@gmail.com</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">8. Cambios a esta política</h2>
          <p>Nos reservamos el derecho de actualizar esta política de privacidad ocasionalmente. Le informaremos sobre cualquier cambio publicando la nueva versión en nuestro sitio web.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">9. Contacto</h2>
          <p>Si tiene preguntas o inquietudes sobre esta política de privacidad, puede comunicarse con nosotros a través de:</p>
          <ul className="list-disc pl-6">
            <li><strong>Correo electrónico:</strong> <a href="mailto:luzdenuit3@gmail.com" className="text-primary underline">luzdenuit3@gmail.com</a></li>
            <li><strong>Teléfono:</strong> +57 319 6791189</li>
          </ul>
        </section>
      </motion.div>
    </div>
  )
}
