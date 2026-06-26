import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM discapacidad');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { Id_Discapacidad } = await request.json();
    await pool.query('DELETE FROM discapacidad WHERE Id_Discapacidad = ?', [Id_Discapacidad]);
    return NextResponse.json({ message: 'Registro eliminado correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}