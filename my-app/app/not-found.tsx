"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__content">
        <h1 className="not-found__title">404</h1>
        <p className="not-found__message">¡Uy! Esta ruta no existe</p>
        <Link href="/">Volver al inicio</Link>
      </div>
    </div>
  );
}
