import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const ALLOWED_EMAIL = 'koqxmar@gmail.com';
const ALLOWED_PASSWORD = 'Om1326@';

export async function POST(req: Request) {
  let email: unknown;
  let password: unknown;
  try {
    const body = await req.json();
    email = body?.email;
    password = body?.password;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    return NextResponse.json(
      { error: 'Email and password are required.' },
      { status: 400 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail !== ALLOWED_EMAIL ||
    password !== ALLOWED_PASSWORD
  ) {
    return NextResponse.json(
      { error: 'Wrong email or password.' },
      { status: 401 }
    );
  }

  return NextResponse.json({
    session: {
      user: { email: ALLOWED_EMAIL },
    },
  });
}
