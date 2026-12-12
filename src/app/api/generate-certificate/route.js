import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import QRCode from "qrcode";
import { escapeXml } from "@/lib/portfolioAuth";

export const dynamic = 'force-dynamic';

// Helper function for the main descriptive text
const getCertificateText = (type, position, competitionName = "The Social Hub") => {
  const isSPA = competitionName === "Student Project Award 2025";
  const isArchitopia2 = competitionName === "Architopia 2.0" || competitionName === "ARCHITOPIA 2.0" || competitionName === "Architopia 2" || competitionName === "ARCHITOPIA 2";
  const year = isArchitopia2 ? "2026" : "2025";

  // Use preferred display name
  let displayCompetitionName = competitionName;
  if (isSPA) displayCompetitionName = "The Student Project Awards 2025";
  if (isArchitopia2) displayCompetitionName = "Architopia 2.0";

  // Suffix: SPA ends with ".", Architopia 2.0 gets " design competition 2026.", etc.
  const suffix = isSPA ? "." : ` design competition ${year}.`;

  switch (type) {
    case 'winner':
      if (position && position.toLowerCase().includes("public choice")) {
        return `<tspan>for securing </tspan><tspan font-weight="bold">1st position</tspan><tspan> in </tspan><tspan font-weight="bold">Public Choice Award</tspan><tspan> category in </tspan><tspan font-weight="bold">The Student</tspan><tspan x="50" dy="25" font-weight="bold">  Project Awards 2025</tspan><tspan>${suffix}</tspan>`;
      }
      const positionText = position === "Voting Winner" ? position : `${position} Position`;
      return `<tspan>for securing the </tspan><tspan font-weight="bold">${positionText}</tspan><tspan> in </tspan><tspan font-weight="bold">${displayCompetitionName}</tspan><tspan>${suffix}</tspan>`;
    case 'honorableMention':
      return `<tspan>for securing an </tspan><tspan font-weight="bold">Honorable Mention</tspan><tspan> in the </tspan><tspan font-weight="bold">${displayCompetitionName}</tspan><tspan>${suffix}</tspan>`;
    case 'top50':
      return `<tspan>for securing a </tspan><tspan font-weight="bold">TOP 50</tspan><tspan> position in the </tspan><tspan font-weight="bold">${displayCompetitionName}</tspan><tspan>${suffix}</tspan>`;
    case 'participation':
      return `<tspan>for participating in the </tspan><tspan font-weight="bold">${displayCompetitionName}</tspan><tspan>${suffix}</tspan>`;
    default:
      return '';
  }
};

const getAwardSection = (type, position) => {
  const isAward = ["winner", "honorableMention", "top50"].includes(type);
  if (!isAward) return '';

  let awardText = '';
  if (type === 'winner') {
    if (position && position.toLowerCase().includes("public choice")) {
      awardText = 'Public Choice Award';
    } else {
      awardText = position === "Voting Winner" ? position : `${position} Position`;
    }
  } else if (type === 'honorableMention') {
    awardText = 'Honorable Mention';
  } else if (type === 'top50') {
    awardText = 'TOP 50';
  }

  // Adjust font size for longer texts
  let fontSize = '32px';
  if (awardText === 'Public Choice Award' || awardText === 'Honorable Mention') fontSize = '28px';

  return `
      <g transform="translate(180, 750)">
        <rect x="0" y="0" width="450" height="90" style="fill:#FFD900;"/>
        <text xml:space="preserve" style="font-size:${fontSize};font-family:'DM Sans', sans-serif;font-weight:bold;fill:#000000;" x="225" y="55" text-anchor="middle">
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
    const event = searchParams.get("event") || "The Social Hub";
    const svgTemplate = searchParams.get("svgTemplate");

    if (!name || !certificateId || !type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const competitionName = event;
    const isArchitopia2 = competitionName === "Architopia 2.0" || competitionName === "ARCHITOPIA 2.0" || competitionName === "Architopia 2" || competitionName === "ARCHITOPIA 2";
    let issueDate = "August 25, 2025";
    if (competitionName === "Student Project Award 2025") {
      issueDate = "April 10, 2026";
    } else if (isArchitopia2) {
      issueDate = "August 16, 2026";
    }

    // --- Core Logic: Choose the correct SVG file ---
    const isAward = ["winner", "honorableMention", "top50"].includes(type);
    
    // The user wants to map SVG in the public folder to be mapped with the competition.
    let svgFileName = svgTemplate ? path.basename(svgTemplate) : null;
    
    // Fallback logic if no specific template is mapped for this certification
    if (!svgFileName) {
      try {
        const isDev = process.env.NODE_ENV === "development";
        const backendBaseUrl =
          process.env.NEXT_PUBLIC_API_BASE_URL ||
          (isDev ? "http://localhost:8000/api/v1" : "https://backend-09d7.onrender.com/api/v1");
        const res = await fetch(`${backendBaseUrl}/competitions/all`);
        if (res.ok) {
          const comps = await res.json();
          // Find competition by matching name or slug-like comparison
          const comp = comps.find(c => c.name === competitionName || c.name.toLowerCase() === competitionName.toLowerCase());
          if (comp) {
            const rawTpl = isAward ? comp.achievementTemplate : comp.participationTemplate;
            svgFileName = rawTpl ? path.basename(rawTpl) : null;
          }
        }
      } catch (err) {
        console.error("Failed to fetch competition templates", err);
      }
    }

    if (!svgFileName) {
      if (isArchitopia2) {
        svgFileName = isAward ? "architopia2-achievement.svg" : "architopia2-participation.svg";
      } else if (competitionName === "Student Project Award 2025") {
        svgFileName = isAward ? "spa-template.svg" : "spa-participation.svg";
      } else {
        svgFileName = isAward ? "certificate-template.svg" : "certificate-participation.svg";
      }
    }

    if (!/^[a-zA-Z0-9._-]+\.svg$/.test(svgFileName)) {
      return NextResponse.json({ error: "Invalid certificate template" }, { status: 400 });
    }

    const certDir = path.resolve(process.cwd(), "public", "certificates");
    const svgPath = path.resolve(certDir, svgFileName);
    if (!svgPath.startsWith(certDir + path.sep)) {
      return NextResponse.json({ error: "Invalid certificate template path" }, { status: 400 });
    }
    let svgContent = await fs.readFile(svgPath, "utf-8");

    // Generate dynamic content
    const certificateText = getCertificateText(type, position, competitionName);
    const awardSection = getAwardSection(type, position);

    // Replace all placeholders with XML-escaped values
    svgContent = svgContent.replace(/{{NAME}}/g, escapeXml(name));
    svgContent = svgContent.replace(/{{CERTIFICATE_TEXT}}/g, escapeXml(certificateText));
    svgContent = svgContent.replace(/{{AWARD_SECTION}}/g, awardSection);
    svgContent = svgContent.replace(/{{CERTIFICATE_ID}}/g, escapeXml(`DA/A/${certificateId.replace("DAA", "")}`));
    svgContent = svgContent.replace(/{{ISSUE_DATE}}/g, escapeXml(issueDate));

    // Generate QR code for verification
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";
    const verificationUrl = `${siteUrl}/competitions/get-certificate/${certificateId}`;
    const qrCodeDataUrl = await QRCode.toDataURL(verificationUrl, {
      margin: 1,
      width: 200,
      color: {
        dark: "#000000",
        light: "#ffffff"
      }
    });
    svgContent = svgContent.replace(/{{QR_CODE}}/g, qrCodeDataUrl);

    return new NextResponse(svgContent, {
      status: 200,
      headers: { "Content-Type": "image/svg+xml", "Content-Disposition": `inline; filename="certificate-${certificateId}.svg"` },
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to generate certificate" }, { status: 500 });
  }
}