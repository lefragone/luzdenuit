'use client'

import { motion } from 'framer-motion'

export default function PoliticaReembolsoPage() {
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
          Política de Reembolso ✨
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
          <h2 className="font-semibold text-foreground">1. Aceptación de la Política</h2>
          <p>
            Al realizar una compra en Luzdenuit, usted acepta los términos establecidos en nuestra política de devoluciones y reembolsos. Esta política está diseñada para brindarle claridad y respaldo en todo momento.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">2. Devoluciones</h2>
          <p>
            Aceptamos devoluciones dentro de los <strong>5 días hábiles</strong> posteriores a la entrega del producto. Para ser aceptado, el producto debe:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Estar en su estado original, sin uso.</li>
            <li>Tener el empaque y etiquetas intactas.</li>
            <li>No haber sido usado o alterado.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">3. Proceso de Devolución</h2>
          <ol className="list-decimal list-inside mt-2 space-y-1">
            <li>Envía un correo a <strong>luzdenuit3@gmail.com</strong> con tu número de pedido y motivo.</li>
            <li>Te daremos instrucciones claras para la devolución.</li>
            <li>El cliente asume el costo de envío salvo que el producto esté defectuoso o sea incorrecto.</li>
          </ol>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">4. Reembolsos</h2>
          <p>
            Una vez recibido y verificado el producto, procesamos el reembolso en un plazo de <strong>5 a 7 días hábiles</strong> mediante el mismo método de pago. Te notificaremos al completarlo.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">5. Productos Defectuosos o Incorrectos</h2>
          <p>
            Si recibes un producto defectuoso o equivocado, contáctanos dentro de las <strong>48 horas</strong> tras la entrega.
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Envía fotos del producto a <strong>luzdenuit3@gmail.com</strong>.</li>
            <li>Nos encargaremos del cambio o reembolso sin costo adicional.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">6. Cambios</h2>
          <p>
            Puedes solicitar un cambio dentro de los <strong>30 días</strong>, si el producto no ha sido usado y está en perfecto estado.
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Los gastos de envío del cambio corren por cuenta del cliente.</li>
            <li>Para coordinar, escríbenos por WhatsApp o email.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-foreground">7. Contacto</h2>
          <p>
            Si tienes preguntas sobre esta política, escríbenos:
          </p>
          <ul className="list-inside list-disc mt-2">
            <li>Email: luzdenuit3@gmail.com</li>
            <li>Teléfono: +57 319 6791189</li>
          </ul>
        </div>

        <p className="mt-6 text-center italic text-muted-foreground">
          Gracias por elegir Luzdenuit. Tu satisfacción es nuestra prioridad ✨
        </p>
      </motion.div>
    </div>
  )
}
