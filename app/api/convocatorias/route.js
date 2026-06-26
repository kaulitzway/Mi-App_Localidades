import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM convocatorias');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Id_convocatoria, CONVOCATORIA } = await request.json();
    await pool.query('INSERT INTO convocatorias (Id_convocatoria, CONVOCATORIA) VALUES (?, ?)', [Id_convocatoria, CONVOCATORIA]);
    return NextResponse.json({ message: 'Convocatoria creada correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
