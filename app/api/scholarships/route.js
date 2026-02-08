import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { scholarships as seedScholarships } from '@/lib/seedData';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get('stage');

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || 'tiuni_database');
    
    // Seed if empty
    const count = await db.collection('scholarships').countDocuments();
    if (count === 0) {
      await db.collection('scholarships').insertMany(seedScholarships);
    }

    const query = {};
    if (stage) {
      query.stages = stage;
    }

    const scholarships = await db.collection('scholarships')
      .find(query)
      .project({ _id: 0 })
      .toArray();

    return NextResponse.json(scholarships);
  } catch (error) {
    console.error('Error fetching scholarships:', error);
    return NextResponse.json({ error: 'Failed to fetch scholarships' }, { status: 500 });
  }
}