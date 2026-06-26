'use client';

import { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

export default function SectorPage() {
  const [sectores, setSectores] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [sectorEditar, setSectorEditar] = useState({ Id_sector: '', SECTOR_COLEGIO_GRADUACION_MEDIA: '' });
  const [alerta, setAlerta] = useState(null);

  const mostrarAlerta = (mensaje, tipo) => {
    setAlerta({ mensaje, tipo });
    setTimeout(() => setAlerta(null), 3000);
  };

  const cargar = async () => {
    const res = await fetch('/api/sector');
    const data = await res.json();
    if (Array.isArray(data)) setSectores(data);
  };

  useEffect(() => { cargar(); }, []);

  const handleEditar = (item) => {
    setSectorEditar(item);
    setMostrarModal(true);
  };

  const handleActualizar = async () => {
    try {
      const res = await fetch('/api/sector', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sectorEditar),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Sector actualizado correctamente', 'success');
      setMostrarModal(false);
      cargar();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gestión de Sectores</h1>

      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`} role="alert">
          {alerta.mensaje}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Listado de Sectores</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Sector</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {sectores.map((s) => (
                  <tr key={s.Id_sector}>
                    <td>{s.Id_sector}</td>
                    <td>{s.SECTOR_COLEGIO_GRADUACION_MEDIA}</td>
                    <td>
                      <button className="btn btn-warning btn-sm" onClick={() => handleEditar(s)}>
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal show={mostrarModal} onHide={() => setMostrarModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Editar Sector</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <label className="form-label">Sector</label>
            <input
              type="text"
              className="form-control"
              value={sectorEditar.SECTOR_COLEGIO_GRADUACION_MEDIA}
              onChange={(e) => setSectorEditar({ ...sectorEditar, SECTOR_COLEGIO_GRADUACION_MEDIA: e.target.value })}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setMostrarModal(false)}>Cancelar</Button>
          <Button variant="primary" onClick={handleActualizar}>Guardar cambios</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}