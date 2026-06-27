import Link from "next/link";
import styles from "./page.module.css";

const secciones = [
  { title: "Localidades", description: "Administra los registros principales del sistema.", href: "/localidades" },
  { title: "Universidades", description: "Consulta instituciones y datos académicos.", href: "/universidades" },
  { title: "Zonas", description: "Organiza la información territorial por áreas.", href: "/zona" },
  { title: "Convocatorias", description: "Revisa los procesos disponibles en un solo lugar.", href: "/convocatorias" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Panel de administración</span>
          <h1>Una interfaz más fresca para tus catálogos.</h1>
          <p>
            Este proyecto conserva la misma funcionalidad, pero ahora se ve con un estilo moderno,
            limpio y sencillo para facilitar su uso diario.
          </p>
          <div className={styles.ctas}>
            <Link className={styles.primary} href="/localidades">
              Explorar catálogos
            </Link>
            <Link className={styles.secondary} href="/universidades">
              Ver universidades
            </Link>
          </div>
        </div>

        <div className={styles.panel}>
          <h2>Secciones destacadas</h2>
          <div className={styles.grid}>
            {secciones.map((item) => (
              <Link key={item.href} className={styles.card} href={item.href}>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
