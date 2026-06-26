'use client';

import { useState, useEffect } from 'react';

export default function GrupoEtnicoPage() {
  const [grupos, setGrupos] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    fetch('/api/grupo-etnico')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setGrupos(data);
      });
  }, []);

  const filtrados = grupos.filter((g) =>
    g.GRUPO_ETNICO?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Grupo Étnico</h1>

      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Listado</h5>
          <input
            type="text"
            className="form-control w-25"
            placeholder="Buscar..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Grupo Étnico</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.length === 0 ? (
                  <tr>
                    <td colSpan="2" className="text-center">No hay datos</td>
                  </tr>
                ) : (
                  filtrados.map((g) => (
                    <tr key={g.Id_Grupo_etnico}>
                      <td>{g.Id_Grupo_etnico}</td>
                      <td>{g.GRUPO_ETNICO}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}