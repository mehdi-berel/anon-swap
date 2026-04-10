import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const endpoint = searchParams.get('endpoint') || 'assets';
  const limit = searchParams.get('limit') || '100';
  const id = searchParams.get('id') || '';

  try {
    // Build URL
    let url: string;
    if (id) {
      url = `https://api.coincap.io/v2/assets/${id}`;
    } else {
      url = `https://api.coincap.io/v2/assets?limit=${limit}`;
    }

    console.log('[CoinCap API] Fetching:', url);

    // Make request to CoinCap
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    console.log('[CoinCap API] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[CoinCap API] Error response:', errorText);
      return NextResponse.json(
        { error: `CoinCap API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('[CoinCap API] Success, data items:', data.data?.length || 0);
    
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('[CoinCap API] Exception:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Server error: ${errorMessage}` },
      { status: 500 }
    );
  }
}
