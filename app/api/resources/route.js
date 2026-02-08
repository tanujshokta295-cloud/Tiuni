import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { resources as seedResources } from '@/lib/seedData';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get('stage');
    const goal = searchParams.get('goal');

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME || 'tiuni_database');
    
    // Seed if empty
    const count = await db.collection('resources').countDocuments();
    if (count === 0) {
      await db.collection('resources').insertMany(seedResources);
    }

    const query = {};
    if (stage) query.stage = stage;
    if (goal) query.goal = goal;

    const resources = await db.collection('resources')
      .find(query)
      .project({ _id: 0 })
      .toArray();

    return NextResponse.json(resources);
  } catch (error) {
    console.error('Error fetching resources:', error);
    return NextResponse.json({ error: 'Failed to fetch resources' }, { status: 500 });
  }
}