import { NextResponse } from 'next/server';
import { goalMap } from '@/lib/seedData';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get('stage');

    const goals = goalMap[stage] || [];

    return NextResponse.json({ goals });
  } catch (error) {
    console.error('Error fetching goals:', error);
    return NextResponse.json({ error: 'Failed to fetch goals' }, { status: 500 });
  }
}