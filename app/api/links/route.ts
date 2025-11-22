import { NextRequest, NextResponse } from 'next/server';
import { createLink, getAllLinks, getLinkByCode } from '@/lib/db';
import { createLinkSchema, generateRandomCode } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    // Check if DATABASE_URL is configured
    if (!process.env.DATABASE_URL) {
      console.error('DATABASE_URL is not configured');
      return NextResponse.json(
        { error: 'Database not configured. Please set DATABASE_URL in your .env file.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const validation = createLinkSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const { url, code: customCode } = validation.data;
    let code = customCode;

    // Generate random code if not provided
    if (!code) {
      let attempts = 0;
      do {
        code = generateRandomCode();
        const existing = await getLinkByCode(code);
        if (!existing) break;
        attempts++;
        if (attempts > 10) {
          return NextResponse.json(
            { error: 'Failed to generate unique code' },
            { status: 500 }
          );
        }
      } while (true);
    } else {
      // Check if custom code already exists
      const existing = await getLinkByCode(code);
      if (existing) {
        return NextResponse.json(
          { error: 'Code already exists' },
          { status: 409 }
        );
      }
    }

    const link = await createLink(code, url);
    return NextResponse.json(link, { status: 201 });
  } catch (error) {
    console.error('Error creating link:', error);
    
    // Provide more helpful error messages
    let errorMessage = 'Internal server error';
    if (error instanceof Error) {
      const errorStr = error.message.toLowerCase();
      if (errorStr.includes('connection') || errorStr.includes('database') || errorStr.includes('neon')) {
        errorMessage = 'Database connection failed. Please check your DATABASE_URL in .env file.';
      } else if (errorStr.includes('timeout')) {
        errorMessage = 'Database connection timeout. Please check your internet connection and database status.';
      } else {
        // In development, show the actual error for debugging
        if (process.env.NODE_ENV === 'development') {
          errorMessage = `Error: ${error.message}`;
        }
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const links = await getAllLinks();
    return NextResponse.json(links);
  } catch (error) {
    console.error('Error fetching links:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

