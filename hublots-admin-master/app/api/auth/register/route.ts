import { NextRequest, NextResponse } from 'next/server';
import { API_BASE_URL } from '@/utils/constants'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (response.status == 200 || response.status == 201) {
      return NextResponse.json(
        { message: 'Inscription réussie! Un OTP a été envoyé à votre numéro de téléphone.' },
        { status: 201 }
      );
    } else {
      const data = await response.json();
      console.error('API Error:', data); // Log the error for debugging

      // Ensure the error message is always a string
      const errorMessage = typeof data.message === 'string' 
        ? data.message 
        : 'Une erreur est survenue lors de l\'inscription.';

      return NextResponse.json(
        { message: errorMessage },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error('Server Error:', error); // Log the server error for debugging
    return NextResponse.json(
      { message: 'Erreur serveur lors de l\'inscription.' },
      { status: 500 }
    );
  }
}