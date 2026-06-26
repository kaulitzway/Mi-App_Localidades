'use client';

import { useState, useEffect } from 'react';

export default function ConvocatoriasPage() {
  const [convocatorias, setConvocatorias] = useState([]);
  const [formulario, setFormulario] = useState({ Id_convocatoria: '', CONVOCATORIA: '' });
  const [alerta, setAlerta] = useState(null);

  const mostrarAlerta = (mensaje, tipo) => {
    setAlerta({ mensaje, tipo });
    setTimeout(() => setAlerta(null), 3000);
  };

  const cargar = async () => {
    const res = await fetch('/api/convocatorias');
    const data = await res.json();
    if (Array.isArray(data)) setConvocatorias(data);
  };

  useEffect(() => { cargar(); }, []);

  const handleGuardar = async () => {
    try {
      const res = await fetch('/api/convocatorias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Convocatoria creada correctamente', 'success');
      setFormulario({ Id_convocatoria: '', CONVOCATORIA: '' });
      cargar();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gestión de Convocatorias</h1>

      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`} role="alert">
          {alerta.mensaje}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Nueva Convocatoria</h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">ID</label>
              <input
                type="number"
                className="form-control"
                placeholder="Ingrese el ID"
                value={formulario.Id_convocatoria}
                onChange={(e) => setFormulario({ ...formulario, Id_convocatoria: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Convocatoria</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ingrese la convocatoria"
                value={formulario.CONVOCATORIA}
                onChange={(e) => setFormulario({ ...formulario, CONVOCATORIA: e.target.value })}
              />
            </div>
            <div className="col-md-3 d-flex align-items-end">
              <button className="btn btn-primary w-100" onClick={handleGuardar}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Listado de Convocatorias</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Convocatoria</th>
                </tr>
              </thead>
              <tbody>
                {convocatorias.length === 0 ? (
                  <tr>
                    <td colSpan="2" className="text-center">No hay convocatorias registradas</td>
                  </tr>
                ) : (
                  convocatorias.map((c) => (
                    <tr key={c.Id_convocatoria}>
                      <td>{c.Id_convocatoria}</td>
                      <td>{c.CONVOCATORIA}</td>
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