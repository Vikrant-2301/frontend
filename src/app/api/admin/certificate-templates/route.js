import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const certificatesDir = path.join(process.cwd(), "public", "certificates");
    
    try {
      await fs.access(certificatesDir);
    } catch {
      return NextResponse.json({ templates: [] }, { status: 200 });
    }

    const files = await fs.readdir(certificatesDir);
    const svgFiles = files.filter(file => file.toLowerCase().endsWith('.svg'));

    return NextResponse.json({ templates: svgFiles }, { status: 200 });
  } catch (error) {
    console.error("Error reading certificate templates:", error);
    return NextResponse.json({ error: "Failed to load templates" }, { status: 500 });
  }
}
