import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Catálogos Territoriales",
  description: "Panel visual y sencillo de gestión de localidades y catálogos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />
      </head>
      <body>
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <a className="navbar-brand" href="/">
              <span className="brand-mark">C</span>
              <span>
                <strong>Catálogos</strong>
                <small>Territoriales</small>
              </span>
            </a>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link" href="/localidades">Localidades</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/universidades">Universidades</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/nucleo-basico">Núcleo Básico</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/grupo-etnico">Grupo Étnico</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/zona">Zonas</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/sector">Sectores</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/convocatorias">Convocatorias</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/modalidad-corte">Modalidad de Corte</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/discapacidad">Discapacidad</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/saber-11">Saber 11</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}