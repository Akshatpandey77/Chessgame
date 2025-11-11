import { connectToDatabase } from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { db } = await connectToDatabase();
    await db.command({ ping: 1 });
    console.log("Database connection successful");
    return NextResponse.json({
      status: "ok",
      message: "Database connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    return NextResponse.json(
      { status: "error", message: String(error) },
      { status: 500 }
    );
  }
}
