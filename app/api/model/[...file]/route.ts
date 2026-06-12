import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const { file } = await params;
  const filePath = path.join('C:\\Users\\user\\Downloads\\iron_throne', ...file);
  
  try {
    const data = await fs.promises.readFile(filePath);
    
    let contentType = 'application/octet-stream';
    if (filePath.endsWith('.gltf')) contentType = 'model/gltf+json';
    else if (filePath.endsWith('.bin')) contentType = 'application/octet-stream';
    else if (filePath.endsWith('.png')) contentType = 'image/png';
    else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) contentType = 'image/jpeg';
    
    return new NextResponse(data, {
      headers: {
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (err) {
    console.error('Error reading model file:', err);
    return new NextResponse('File not found', { status: 404 });
  }
}
