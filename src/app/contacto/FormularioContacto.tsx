'use client'

import { useState } from 'react'

export default function FormularioContacto() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    motivo: '',
    mensaje: '',
    acepta_politicas: false,
  })

  const [enviado, setEnviado] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setForm((prev) => ({ ...prev, [name]: checked }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.acepta_politicas) {
      alert('Debes aceptar las políticas de privacidad.')
      return
    }

    const response = await fetch(
      'https://script.google.com/macros/s/AKfycbzdfYuUAv8zeso-noIdQxSeR__e9Pulnp8QPmBX1b8Z2Ao2t3f3D6mLcrTX6531kMRZ/exec',
      {
        method: 'POST',
        body: JSON.stringify(form),
      }
    )

    if (response.ok) {
      setEnviado(true)
      setForm({
        nombre: '',
        email: '',
        telefono: '',
        motivo: '',
        mensaje: '',
        acepta_politicas: false,
      })
    }
  }

  return (
    <div className="w-full">
      {enviado ? (
        <p className="text-green-600 text-center text-lg font-medium">
          ¡Gracias por tu mensaje! 💌
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 text-foreground text-sm"
        >
          {/* Campo base */}
          {[
            { name: 'nombre', label: 'Nombre completo', type: 'text' },
            { name: 'email', label: 'Correo electrónico', type: 'email' },
            { name: 'telefono', label: 'Número de teléfono', type: 'tel' },
          ].map(({ name, label, type }) => (
            <div className="relative" key={name}>
              <input
                name={name}
                id={name}
                type={type}
                value={(form as any)[name]}
                onChange={handleChange}
                placeholder=" "
                required
                className="peer w-full px-4 pt-6 pb-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-transparent"
              />
              <label
                htmlFor={name}
                className="absolute left-4 top-2.5 text-sm text-muted-foreground transition-all duration-200
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground
                peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-primary"
              >
                {label}
              </label>
            </div>
          ))}

          {/* Motivo */}
          <div className="relative">
            <select
              name="motivo"
              id="motivo"
              value={form.motivo}
              onChange={handleChange}
              required
              className="peer w-full px-4 pt-6 pb-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            >
              <option value="" disabled hidden />
              <option value="Consulta general">Consulta general</option>
              <option value="Soporte técnico">Soporte técnico</option>
              <option value="Ventas">Ventas</option>
              <option value="Otro">Otro</option>
            </select>
            <label
              htmlFor="motivo"
              className="absolute left-4 top-2.5 text-sm text-muted-foreground peer-focus:text-primary"
            >
              Motivo de contacto
            </label>
          </div>

          {/* Mensaje */}
          <div className="relative">
            <textarea
              name="mensaje"
              id="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              placeholder=" "
              required
              rows={4}
              className="peer w-full px-4 pt-6 pb-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-transparent resize-none"
            />
            <label
              htmlFor="mensaje"
              className="absolute left-4 top-2.5 text-sm text-muted-foreground transition-all duration-200
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground
                peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-primary"
            >
              Escribe tu mensaje
            </label>
          </div>

          {/* Políticas */}
          <div className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="acepta_politicas"
              checked={form.acepta_politicas}
              onChange={handleChange}
              className="mt-1 accent-primary"
              required
            />
            <label htmlFor="acepta_politicas" className="text-muted-foreground">
              Acepto las{' '}
              <a
                href="/politicas"
                className="text-primary underline font-medium"
              >
                políticas de privacidad
              </a>
            </label>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold tracking-wide hover:bg-primary/90 transition-all shadow-md"
          >
            Enviar mensaje
          </button>
        </form>
      )}
    </div>
  )
}
