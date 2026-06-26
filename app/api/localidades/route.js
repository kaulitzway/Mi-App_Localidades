import { NextResponse } from 'next/server';
import LocalidadModel from '../../../models/localidadModel';

// Obtener todas las localidades
export async function GET() {
  try {
    const localidades = await LocalidadModel.getAll();
    return NextResponse.json(localidades);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// Crear una localidad
export async function POST(request) {
  try {
    const { Cod_localidad, Localidad } = await request.json();

    await LocalidadModel.create(Cod_localidad, Localidad);

    return NextResponse.json({
      message: 'Localidad creada correctamente'
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
