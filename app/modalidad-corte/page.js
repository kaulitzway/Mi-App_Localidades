'use client';

import { useState, useEffect } from 'react';

export default function ModalidadCortePage() {
  const [modalidades, setModalidades] = useState([]);
  const [formulario, setFormulario] = useState({ ID: '', MODALIDADCORTE: '' });
  const [alerta, setAlerta] = useState(null);

  const mostrarAlerta = (mensaje, tipo) => {
    setAlerta({ mensaje, tipo });
    setTimeout(() => setAlerta(null), 3000);
  };

  const cargar = async () => {
    const res = await fetch('/api/modalidad-corte');
    const data = await res.json();
    if (Array.isArray(data)) setModalidades(data);
  };

  useEffect(() => { cargar(); }, []);

  const handleGuardar = async () => {
    try {
      const res = await fetch('/api/modalidad-corte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Modalidad creada correctamente', 'success');
      setFormulario({ ID: '', MODALIDADCORTE: '' });
      cargar();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gestión de Modalidad de Corte</h1>

      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`} role="alert">
          {alerta.mensaje}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Nueva Modalidad</h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">ID</label>
              <input
                type="number"
                className="form-control"
                placeholder="Ingrese el ID"
                value={formulario.ID}
                onChange={(e) => setFormulario({ ...formulario, ID: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Modalidad</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ingrese la modalidad"
                value={formulario.MODALIDADCORTE}
                onChange={(e) => setFormulario({ ...formulario, MODALIDADCORTE: e.target.value })}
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
          <h5 className="mb-0">Listado de Modalidades</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Modalidad</th>
                </tr>
              </thead>
              <tbody>
                {modalidades.length === 0 ? (
                  <tr>
                    <td colSpan="2" className="text-center">No hay modalidades registradas</td>
                  </tr>
                ) : (
                  modalidades.map((m) => (
                    <tr key={m.ID}>
                      <td>{m.ID}</td>
                      <td>{m.MODALIDADCORTE}</td>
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