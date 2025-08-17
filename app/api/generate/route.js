import clientPromise from "@/app/lib/mongodb";

export async function POST(request) {
  const body = await request.json();
  const client = await clientPromise;
  const db = client.db("bitlinks");
  const collection = db.collection("url");

  const doc = await collection.findOne({ shorturl: body.shorturl });
  if (doc) {
    return Response.json({
      message: "URL already exist",
      success: false,
      error: true,
    });
  }

  return Response.json({
    message: "URL generated successfully",
    success: true,
    error: false,
  });
}
