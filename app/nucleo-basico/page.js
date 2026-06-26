'use client';

import { useState, useEffect } from 'react';

export default function NucleoBasicoPage() {
  const [nucleos, setNucleos] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    fetch('/api/nucleo-basico')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setNucleos(data);
      });
  }, []);

  const filtrados = nucleos.filter((n) =>
    n.NUCLEO_BASICO_DEL_CONOCIMIENTO_PROGRAMA?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Núcleo Básico del Conocimiento</h1>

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
                  <th>Núcleo Básico del Conocimiento</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.length === 0 ? (
                  <tr>
                    <td colSpan="2" className="text-center">No hay datos</td>
                  </tr>
                ) : (
                  filtrados.map((n) => (
                    <tr key={n.Id_nucleo}>
                      <td>{n.Id_nucleo}</td>
                      <td>{n.NUCLEO_BASICO_DEL_CONOCIMIENTO_PROGRAMA}</td>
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