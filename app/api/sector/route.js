import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM sector');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { Id_sector, SECTOR_COLEGIO_GRADUACION_MEDIA } = await request.json();
    await pool.query('UPDATE sector SET SECTOR_COLEGIO_GRADUACION_MEDIA = ? WHERE Id_sector = ?', [SECTOR_COLEGIO_GRADUACION_MEDIA, Id_sector]);
    return NextResponse.json({ message: 'Sector actualizado correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}