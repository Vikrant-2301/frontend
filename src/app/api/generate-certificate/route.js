import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const dynamic = 'force-dynamic';

// Helper function for the main descriptive text
const getCertificateText = (type, position) => {
  const competitionName = "The Social Hub";
  const year = "2025";
  switch (type) {
    case 'winner':
      return `<tspan>for securing the </tspan><tspan font-weight="bold">${position} Position</tspan><tspan> in </tspan><tspan font-weight="bold">${competitionName}</tspan><tspan> design competition ${year}.</tspan>`;
    case 'honorableMention':
      return `<tspan>for securing an </tspan><tspan font-weight="bold">Honorable Mention</tspan><tspan> in the </tspan><tspan font-weight="bold">${competitionName}</tspan><tspan> design competition ${year}.</tspan>`;
    case 'top50':
      return `<tspan>for securing a </tspan><tspan font-weight="bold">TOP 50</tspan><tspan> position in the </tspan><tspan font-weight="bold">${competitionName}</tspan><tspan> design competition ${year}.</tspan>`;
    case 'participation':
      return `<tspan>for participating in the </tspan><tspan font-weight="bold">${competitionName}</tspan><tspan> design competition ${year}.</tspan>`;
    default:
      return '';
  }
};

// Helper for the main yellow award box (only for achievement certificate)
const getAwardSection = (type, position) => {
    const isAward = ["winner", "honorableMention", "top50"].includes(type);
    if (!isAward) return '';
  
    let awardText = '';
    if (type === 'winner') awardText = `${position} Position`;
    else if (type === 'honorableMention') awardText = 'Honorable Mention';
    else if (type === 'top50') awardText = 'TOP 50';
  
    return `
      <g transform="translate(180, 750)">
        <rect x="0" y="0" width="450" height="90" style="fill:#FFD900;"/>
        <text xml:space="preserve" style="font-size:32px;font-family:'DM Sans', sans-serif;font-weight:bold;fill:#000000;" x="225" y="55" text-anchor="middle">
          ${awardText}
        </text>
      </g>
    `;
};

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const name = searchParams.get("name");
    const certificateId = searchParams.get("certificateId");
    const type = searchParams.get("type");
    const position = searchParams.get("position");

    if (!name || !certificateId || !type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // --- Core Logic: Choose the correct SVG file ---
    const isAward = ["winner", "honorableMention", "top50"].includes(type);
    const svgFileName = isAward
      ? "certificate-template.svg" // For winners, top50, etc.
      : "certificate-participation.svg"; // For participants

    const svgPath = path.join(process.cwd(), "public", "certificates", svgFileName);
    let svgContent = await fs.readFile(svgPath, "utf-8");

    // Generate dynamic content
    const certificateText = getCertificateText(type, position);
    const awardSection = getAwardSection(type, position);
    
    // Replace all placeholders
    svgContent = svgContent.replace(/{{NAME}}/g, name);
    svgContent = svgContent.replace(/{{CERTIFICATE_TEXT}}/g, certificateText);
    svgContent = svgContent.replace(/{{AWARD_SECTION}}/g, awardSection); // This will be empty for participation certs
    svgContent = svgContent.replace(/{{CERTIFICATE_ID}}/g, `DA/A/${certificateId.replace("DAA", "")}`);

    return new NextResponse(svgContent, {
      status: 200,
      headers: { "Content-Type": "image/svg+xml", "Content-Disposition": `inline; filename="certificate-${certificateId}.svg"` },
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to generate certificate" }, { status: 500 });
  }
}