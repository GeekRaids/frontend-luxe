import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ 
    message: "Ready to integrate NextAuth/Auth.js. Add your providers and secrets here." 
  });
}

export async function POST() {
  return NextResponse.json({ 
    message: "Ready to integrate NextAuth/Auth.js. Add your providers and secrets here." 
  });
}
