import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

function getPublicConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';
  return { url, anonKey };
}

export async function GET() {
  const { url, anonKey } = getPublicConfig();
  if (!url || !anonKey) {
    return NextResponse.json(
      { error: 'Supabase is not configured.' },
      { status: 500 }
    );
  }
  return NextResponse.json({ url, anonKey });
}

export async function POST(req: Request) {
  const { url, anonKey } = getPublicConfig();
  if (!url || !anonKey) {
    return NextResponse.json(
      { error: 'Authentication is not configured yet.' },
      { status: 500 }
    );
  }

  let email: unknown;
  let password: unknown;
  try {
    const body = await req.json();
    email = body?.email;
    password = body?.password;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    password.length < 6
  ) {
    return NextResponse.json(
      { error: 'Enter a valid email and a password of at least 6 characters.' },
      { status: 400 }
    );
  }

  const auth = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const normalizedEmail = email.trim().toLowerCase();

  // 1. Existing user: normal password sign-in.
  const { data: signInData, error: signInError } =
    await auth.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

  if (!signInError && signInData.session) {
    return NextResponse.json({
      session: signInData.session,
      user: signInData.user,
    });
  }

  // 2. Unknown email: auto-create the account (login-only flow, no register
  // screen). Email confirmation is off, so sign-up returns a session directly.
  const { data: signUpData, error: signUpError } = await auth.auth.signUp({
    email: normalizedEmail,
    password,
  });

  if (signUpData?.session) {
    return NextResponse.json({
      session: signUpData.session,
      user: signUpData.user,
    });
  }

  if (signUpError) {
    if (/already|exists|registered/i.test(signUpError.message)) {
      return NextResponse.json(
        { error: 'Wrong password for this email.' },
        { status: 401 }
      );
    }
    return NextResponse.json(
      { error: signUpError.message },
      { status: 400 }
    );
  }

  // Sign-up succeeded but no session came back: email confirmation is on for
  // this project, so the user must confirm via email before signing in.
  return NextResponse.json(
    {
      error:
        'Account created. A confirmation email was sent — confirm it, then sign in again.',
    },
    { status: 403 }
  );
}
