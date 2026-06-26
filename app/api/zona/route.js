import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM zona');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { Id_zona, ZONA_COLEGIO_GRADUACION_MEDIA } = await request.json();
    await pool.query('UPDATE zona SET ZONA_COLEGIO_GRADUACION_MEDIA = ? WHERE Id_zona = ?', [ZONA_COLEGIO_GRADUACION_MEDIA, Id_zona]);
    return NextResponse.json({ message: 'Zona actualizada correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}