"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const PageLoader = () => {
  const [loading, setLoading] = useState(true);
  const [dots, setDots] = useState(""); // Animación de los puntos "..."

  useEffect(() => {
    const MINIMUM_LOADING_TIME = 3000; // Tiempo mínimo del loader (2.5 segundos)
    const startTime = Date.now();

    // Animación de los puntos "..."
    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);

    const handleLoad = () => {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = MINIMUM_LOADING_TIME - elapsedTime;

      setTimeout(() => {
        setLoading(false);
        clearInterval(dotsInterval);
      }, remainingTime > 0 ? remainingTime : 0);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => {
        window.removeEventListener("load", handleLoad);
        clearInterval(dotsInterval);
      };
    }
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-whitev   backdrop-blur-md z-50">
      {/* ✨ Luz de la vela (efecto de glow animado) */}
      <motion.div
        className="absolute w-72 h-72 bg-yellow-300 rounded-full opacity-30 blur-3xl"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0.5, 1.3, 1], opacity: [0, 0.5, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "mirror" }}
      />

      {/* 🔥 Imagen de la vela */}
      <Image
        src="/vela.png"
        alt="Vela"
        width={200}
        height={300}
        className="relative"
      />

      {/* 🔄 Texto "Cargando..." con puntos animados */}
      <p className="mt-10 text-4xl font-bold text-gray-800 font-[family-name:var(--font-rouge-script)]">
        Cargando<span>{dots}</span>
      </p>
    </div>
  );
};

export default PageLoader;
