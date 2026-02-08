import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, stage, question } = body;

    if (!name || !email || !stage || !question) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || 'tiuni_database');

    const query = {
      id: Date.now().toString(),
      name,
      email,
      stage,
      question,
      created_at: new Date().toISOString(),
    };

    await db.collection('expert_queries').insertOne(query);

    return NextResponse.json({
      id: query.id,
      name,
      email,
      stage,
      question,
      created_at: query.created_at,
    });
  } catch (error) {
    console.error('Error submitting query:', error);
    return NextResponse.json(
      { error: 'Failed to submit query' },
      { status: 500 }
    );
  }
}