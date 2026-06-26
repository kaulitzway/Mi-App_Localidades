import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM modalidad_corte');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { ID, MODALIDADCORTE } = await request.json();
    await pool.query('INSERT INTO modalidad_corte (ID, MODALIDADCORTE) VALUES (?, ?)', [ID, MODALIDADCORTE]);
    return NextResponse.json({ message: 'Modalidad creada correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}