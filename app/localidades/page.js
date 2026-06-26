'use client';

import { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

export default function LocalidadesPage() {
  const [localidades, setLocalidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);
  const [localidadEditar, setLocalidadEditar] = useState({ Id_localidad: '', CODLOC: '', LOCALIDAD: '' });
  const [formulario, setFormulario] = useState({ CODLOC: '', LOCALIDAD: '' });
  const [alerta, setAlerta] = useState(null);

  const mostrarAlerta = (mensaje, tipo) => {
    setAlerta({ mensaje, tipo });
    setTimeout(() => setAlerta(null), 3000);
  };

  const cargarLocalidades = async () => {
    try {
      const res = await fetch('/api/localidades');
      const data = await res.json();
      if (Array.isArray(data)) {
        setLocalidades(data);
      } else {
        setLocalidades([]);
      }
    } catch (error) {
      mostrarAlerta('Error al cargar las localidades', 'danger');
    }
  };

  useEffect(() => {
    cargarLocalidades();
  }, []);

  const handleGuardar = async () => {
    try {
      const res = await fetch('/api/localidades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Localidad creada correctamente', 'success');
      setFormulario({ CODLOC: '', LOCALIDAD: '' });
      cargarLocalidades();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  const handleEditar = (item) => {
    setLocalidadEditar(item);
    setMostrarModal(true);
  };

  const handleActualizar = async () => {
    try {
      const res = await fetch('/api/localidades', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(localidadEditar),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Localidad actualizada correctamente', 'success');
      setMostrarModal(false);
      cargarLocalidades();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  const handleEliminar = async (Id_localidad) => {
    if (!confirm('¿Estás seguro de eliminar esta localidad?')) return;
    try {
      const res = await fetch('/api/localidades', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Id_localidad }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      mostrarAlerta('Localidad eliminada correctamente', 'success');
      cargarLocalidades();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  const localidadesFiltradas = localidades.filter((loc) =>
    loc.LOCALIDAD?.toLowerCase().includes(busqueda.toLowerCase()) ||
    loc.CODLOC?.toString().includes(busqueda)
  );

  return (
    <div className="container mt-4">

      <h1 className="mb-4">Gestión de Localidades</h1>

      {alerta && (
        <div className={`alert alert-${alerta.tipo} alert-dismissible`} role="alert">
          {alerta.mensaje}
          <button type="button" className="btn-close" onClick={() => setAlerta(null)}></button>
        </div>
      )}

      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Nueva Localidad</h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Código</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ingrese el código"
                value={formulario.CODLOC}
                onChange={(e) => setFormulario({ ...formulario, CODLOC: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Localidad</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ingrese la localidad"
                value={formulario.LOCALIDAD}
                onChange={(e) => setFormulario({ ...formulario, LOCALIDAD: e.target.value })}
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
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Listado de Localidades</h5>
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
                  <th>Código</th>
                  <th>Localidad</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {localidadesFiltradas.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">No hay localidades registradas</td>
                  </tr>
                ) : (
                  localidadesFiltradas.map((loc) => (
                    <tr key={loc.Id_localidad}>
                      <td>{loc.Id_localidad}</td>
                      <td>{loc.CODLOC}</td>
                      <td>{loc.LOCALIDAD}</td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => handleEditar(loc)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleEliminar(loc.Id_localidad)}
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

      <Modal show={mostrarModal} onHide={() => setMostrarModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Editar Localidad</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <label className="form-label">Código</label>
            <input
              type="text"
              className="form-control"
              value={localidadEditar.CODLOC}
              onChange={(e) => setLocalidadEditar({ ...localidadEditar, CODLOC: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Localidad</label>
            <input
              type="text"
              className="form-control"
              value={localidadEditar.LOCALIDAD}
              onChange={(e) => setLocalidadEditar({ ...localidadEditar, LOCALIDAD: e.target.value })}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setMostrarModal(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleActualizar}>
            Guardar cambios
          </Button>
        </Modal.Footer>
      </Modal>

    </div>
  );
}