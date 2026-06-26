'use client';

import { useState, useEffect } from 'react';

export default function UniversidadesPage() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    fetch('/api/universidades')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setUniversidades(data);
      });
  }, []);

  const filtradas = universidades.filter((u) =>
    u.NOMBRE_INSTITUCION_EDUCACION_SUPERIOR?.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.CODIGO_SNIES_IES?.toString().includes(busqueda)
  );

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Universidades</h1>

      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Listado de Universidades</h5>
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
                  <th>Código SNIES</th>
                  <th>Nombre Institución</th>
                </tr>
              </thead>
              <tbody>
                {filtradas.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center">No hay datos</td>
                  </tr>
                ) : (
                  filtradas.map((u) => (
                    <tr key={u.Id_Universidades}>
                      <td>{u.Id_Universidades}</td>
                      <td>{u.CODIGO_SNIES_IES}</td>
                      <td>{u.NOMBRE_INSTITUCION_EDUCACION_SUPERIOR}</td>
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