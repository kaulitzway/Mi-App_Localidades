import { NextResponse } from 'next/server';
import pool from '../../../db/connection';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM saber_11');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { Id_Saber_11 } = await request.json();
    await pool.query('DELETE FROM saber_11 WHERE Id_Saber_11 = ?', [Id_Saber_11]);
    return NextResponse.json({ message: 'Registro eliminado correctamente' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}