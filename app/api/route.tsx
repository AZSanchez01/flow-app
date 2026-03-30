import { NextResponse } from "next/server";
import { dummyData } from "@/data/dummyData";

export async function GET() {
  // Get function
  const data = dummyData;

  // Return it as a JSON response
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  // Parse the JSON body from the request
  const body = await request.json();

  // Process the data
  const { student, course } = body;
  dummyData.students.push(student);
  dummyData.courses.push(course);

  // --- RETURN STATEMENT ---
  // Return the processed data as a JSON response back to client (if needed)
  return NextResponse.json(student);

  // Or if not returning any data back to client at all (uncomment below)
  // return new NextResponse(null, { status: 204 });
}
