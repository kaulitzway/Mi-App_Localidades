import pool from '../db/connection';

const LocalidadModel = {

  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM localidades');
    return rows;
  },

  create: async (CODLOC, LOCALIDAD) => {
    const query = 'INSERT INTO localidades (CODLOC, LOCALIDAD) VALUES (?, ?)';
    const [result] = await pool.query(query, [CODLOC, LOCALIDAD]);
    return result;
  },

  update: async (Id_localidad, CODLOC, LOCALIDAD) => {
    const query = 'UPDATE localidades SET CODLOC = ?, LOCALIDAD = ? WHERE Id_localidad = ?';
    const [result] = await pool.query(query, [CODLOC, LOCALIDAD, Id_localidad]);
    return result;
  },

  delete: async (Id_localidad) => {
    const query = 'DELETE FROM localidades WHERE Id_localidad = ?';
    const [result] = await pool.query(query, [Id_localidad]);
    return result;
  }

};

export default LocalidadModel;