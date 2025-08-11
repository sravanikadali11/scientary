let sponsors = []; // Temporary in-memory storage

// GET Sponsors
export async function GET() {
  return Response.json(sponsors);
}

// POST Sponsor
export async function POST(request) {
  const newSponsor = await request.json();
  sponsors.push(newSponsor);
  return Response.json(
    { message: "Sponsor added successfully", sponsor: newSponsor },
    { status: 201 }
  );
}

// DELETE Sponsor
export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const index = searchParams.get("index");

  if (index !== null && sponsors[index]) {
    sponsors.splice(index, 1);
    return Response.json({ message: "Sponsor deleted successfully" });
  } else {
    return Response.json({ message: "Sponsor not found" }, { status: 404 });
  }
}
