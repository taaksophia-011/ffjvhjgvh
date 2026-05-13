import { NextResponse } from 'next/server';

export async function GET() {
  const SHEET_ID = "1j_IOqUATkTtY84g6HC792pQ4Z96TNy9yjz_RXDMXrIo";
  // Fetching as CSV via Google Visualization API for real-time access
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`;

  try {
    const response = await fetch(url, { next: { revalidate: 0 } });
    const csvData = await response.text();
    
    // Parse CSV rows
    const rows = csvData.split('\n').slice(1); 
    const data = rows.map((row, index) => {
      const cols = row.split(',').map(c => c.replace(/"/g, '').trim());
      if (cols.length < 4) return null;
      return {
        rank: index + 1,
        region: cols[0],
        location: cols[1],
        officerType: cols[2],
        value: parseInt(cols[3]) || 0,
      };
    }).filter(Boolean);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}