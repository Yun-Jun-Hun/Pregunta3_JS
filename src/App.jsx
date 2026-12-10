import React, { useEffect, useMemo, useState } from "react";
import { getUniversityDepartment } from "./universityDepartments.js";

const UNIVERSITIES_URL =
  "https://universities.hipolabs.com/search?country=Peru";

function UniversityCard({ university }) {
  const website = university.web_pages?.[0];
  const department = getUniversityDepartment(university);

  return (
    <article className="university-card">
      <div className="card-mark" aria-hidden="true">
        {university.name.charAt(0)}
      </div>
      <div className="card-content">
        <p className="card-eyebrow">
          {department || "Departamento no informado"}
        </p>
        <h2>{university.name}</h2>
        {university.domains?.[0] && (
          <p className="card-domain">{university.domains[0]}</p>
        )}
        {website ? (
          <a href={website} target="_blank" rel="noreferrer">
            Visitar sitio web <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="no-website">Sitio web no disponible</span>
        )}
      </div>
      <span className="card-arrow" aria-hidden="true">
        ↗
      </span>
    </article>
  );
}

export default function App() {
  const [universities, setUniversities] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUniversities() {
      try {
        const response = await fetch(UNIVERSITIES_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`La solicitud respondió con estado ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("La respuesta de la API no tiene el formato esperado.");
        }

        setUniversities(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(
            "No pudimos cargar las universidades. Comprueba tu conexión e inténtalo de nuevo.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUniversities();
    return () => controller.abort();
  }, []);

  const filteredUniversities = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es");
    if (!query) return universities;

    return universities.filter((university) =>
      [
        university.name,
        getUniversityDepartment(university),
        ...(university.domains ?? []),
      ]
        .filter(Boolean)
        .some((value) => value.toLocaleLowerCase("es").includes(query)),
    );
  }, [search, universities]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Universidades Perú, inicio">
          <span className="brand-icon" aria-hidden="true">
            U
          </span>
          <span>universidades<span className="brand-dot">.</span>pe</span>
        </a>
        <span className="topbar-note">DIRECTORIO ACADÉMICO</span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> EXPLORA · CONOCE · ELIGE</p>
          <h1 id="page-title">
            Encuentra tu
            <br />
            <span>próxima universidad.</span>
          </h1>
          <p className="hero-description">
            Explora instituciones de educación superior en todo el Perú.
            Un buen futuro comienza con una búsqueda.
          </p>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>PE</span>
          <span className="stamp-line" />
          <span>18° S</span>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <span>EDUCACIÓN</span>
          <span>FUTURO</span>
          <span>PERÚ</span>
        </div>
      </section>

      <section className="directory" aria-labelledby="directory-title">
        <div className="directory-heading">
          <div>
            <p className="section-label">EL DIRECTORIO</p>
            <h2 id="directory-title">Instituciones destacadas</h2>
          </div>
          {!loading && !error && (
            <span className="result-count">
              {filteredUniversities.length}{" "}
              {filteredUniversities.length === 1
                ? "institución"
                : "instituciones"}
            </span>
          )}
        </div>

        <label className="search-box">
          <span className="search-icon" aria-hidden="true">
            ⌕
          </span>
          <span className="visually-hidden">Buscar universidad</span>
          <input
            type="search"
            placeholder="Busca por nombre, dominio o departamento..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>

        {loading && (
          <p className="status-message" role="status">
            <span className="spinner" aria-hidden="true" />
            Cargando universidades...
          </p>
        )}

        {!loading && error && (
          <div className="status-message error-message" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>
              Volver a intentar
            </button>
          </div>
        )}

        {!loading && !error && filteredUniversities.length > 0 && (
          <div className="university-list">
            {filteredUniversities.map((university, index) => (
              <UniversityCard
                key={`${university.name}-${university.domains?.[0] ?? university.web_pages?.[0] ?? index}`}
                university={university}
              />
            ))}
          </div>
        )}

        {!loading && !error && filteredUniversities.length === 0 && (
          <p className="status-message empty-message" role="status">
            No encontramos universidades que coincidan con “{search}”.
            Prueba con otro término.
          </p>
        )}
      </section>

      <footer className="footer">
        <span>HECHO PARA DESCUBRIR NUEVOS CAMINOS</span>
        <span>DATOS: HIPOLOBS UNIVERSITIES API</span>
      </footer>
    </main>
  );
}
