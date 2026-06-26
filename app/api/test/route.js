import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT NOW() AS fecha');

    return NextResponse.json({
      mensaje: 'Conexión exitosa',
      fecha: rows[0].fecha
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}