'use client';

import { useState, useEffect } from 'react';

export default function DiscapacidadPage() {
  const [discapacidades, setDiscapacidades] = useState([]);
  const [alerta, setAlerta] = useState(null);

  const mostrarAlerta = (mensaje, tipo) => {
    setAlerta({ mensaje, tipo });
    setTimeout(() => setAlerta(null), 3000);
  };

  const cargar = async () => {
    const res = await fetch('/api/discapacidad');
    const data = await res.json();
    if (Array.isArray(data)) setDiscapacidades(data);
  };

  useEffect(() => { cargar(); }, []);

  const handleEliminar = async (Id_Discapacidad) => {
    if (!confirm('¿Estás seguro de eliminar este registro?')) return;
    try {
      const res = await fetch('/api/discapacidad', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Id_Discapacidad }),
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
      <h1 className="mb-4">Gestión de Discapacidad</h1>

      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`} role="alert">
          {alerta.mensaje}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Listado de Discapacidades</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Discapacidad</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {discapacidades.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center">No hay registros</td>
                  </tr>
                ) : (
                  discapacidades.map((d) => (
                    <tr key={d.Id_Discapacidad}>
                      <td>{d.Id_Discapacidad}</td>
                      <td>{d.DISCAPACIDAD}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleEliminar(d.Id_Discapacidad)}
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