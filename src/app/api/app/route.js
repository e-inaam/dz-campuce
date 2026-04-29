// src/app/api/app/route.js
import { NextResponse } from 'next/server';

export async function POST(req) {
  const body = await req.json();
  const { action, payload } = body;

  // Decide what to do based on "action"
  if (action === 'signup') {
    const { firstName, lastName, email, password, confirmPassword } = payload;

    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: 'Passwords do not match' },
        { status: 400 }
      );
    }

    // TODO: create user in DB here

    return NextResponse.json(
      { success: true, message: 'User created successfully' },
      { status: 201 }
    );
  }

  if (action === 'login') {
    const { email, password } = payload;
    // TODO: check user credentials in DB here
    return NextResponse.json(
      { success: true, message: 'Logged in successfully' },
      { status: 200 }
    );
  }

  // Add more actions here

  return NextResponse.json(
    { success: false, message: 'Unknown action' },
    { status: 400 }
  );
}
