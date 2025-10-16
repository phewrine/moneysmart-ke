import { NextResponse } from 'next/server';

// GET - Fetch current exchange rates for KES
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from') || 'KES';
    
    // Using free exchangerate-api.com (no API key required for basic use)
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${from}`,
      {
        next: { revalidate: 3600 } // Cache for 1 hour
      }
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rates');
    }
    
    const data = await response.json();
    
    // Return the most commonly needed currencies
    return NextResponse.json({
      success: true,
      base: data.base,
      rates: {
        USD: data.rates.USD,
        EUR: data.rates.EUR,
        GBP: data.rates.GBP,
        KES: data.rates.KES,
        UGX: data.rates.UGX, // Uganda Shilling
        TZS: data.rates.TZS, // Tanzania Shilling
      },
      lastUpdate: data.date,
    });
    
  } catch (error) {
    console.error('Exchange rate API error:', error);
    
    // Return fallback rates if API fails
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch live rates',
      fallbackRates: {
        USD: 0.0077,
        EUR: 0.0071,
        GBP: 0.0061,
        KES: 1,
      },
      message: 'Using approximate rates. Please try again later for live rates.',
    }, { status: 500 });
  }
}