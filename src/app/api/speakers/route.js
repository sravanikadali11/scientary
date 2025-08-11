


let speakers = []; // In-memory storage

export async function GET() {
  return new Response(JSON.stringify(speakers), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request) {
  const newSpeaker = await request.json();
  speakers.push(newSpeaker);
  return new Response(JSON.stringify({ message: "Speaker added", speakers }), {
    headers: { "Content-Type": "application/json" },
  });
}
