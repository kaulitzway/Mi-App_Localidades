'use client';

import { useState, useEffect } from 'react';

export default function Saber11Page() {
  const [registros, setRegistros] = useState([]);
  const [alerta, setAlerta] = useState(null);

  const mostrarAlerta = (mensaje, tipo) => {
    setAlerta({ mensaje, tipo });
    setTimeout(() => setAlerta(null), 3000);
  };

  const cargar = async () => {
    const res = await fetch('/api/saber-11');
    const data = await res.json();
    if (Array.isArray(data)) setRegistros(data);
  };

  useEffect(() => { cargar(); }, []);

  const handleEliminar = async (Id_Saber_11) => {
    if (!confirm('¿Estás seguro de eliminar este registro?')) return;
    try {
      const res = await fetch('/api/saber-11', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Id_Saber_11 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Registro eliminado correctamente', 'success');
      cargar();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gestión de Saber 11</h1>

      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`} role="alert">
          {alerta.mensaje}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Listado de Percentiles Saber 11</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Percentil Global</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {registros.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center">No hay registros</td>
                  </tr>
                ) : (
                  registros.map((r) => (
                    <tr key={r.Id_Saber_11}>
                      <td>{r.Id_Saber_11}</td>
                      <td>{r.SABER11_PERCENTIL_GLOBAL}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleEliminar(r.Id_Saber_11)}
                        >
                          Eliminar
                        </button>
                      </td>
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