// src/app/api/proxy-universities/route.js
import { NextResponse } from 'next/server';

// Add this export to make the route dynamic
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    // Get the URL parameters
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name');
    const country = searchParams.get('country');
    
    // Build the API URL
    let apiUrl = `https://universities.hipolabs.com/search?`;
    if (name) apiUrl += `name=${encodeURIComponent(name)}`;
    if (country) apiUrl += `&country=${encodeURIComponent(country)}`;
    
    // Fetch data from the universities API
    const response = await fetch(apiUrl);
    const data = await response.json();
    
    // Return the data
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in proxy-universities API:', error);
    return NextResponse.json({ error: 'Failed to fetch university data' }, { status: 500 });
  }
}