import { connectToDatabase } from "../../lib/mongodb";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const data = req.body;

      const client = await connectToDatabase();
      const db = client.db("meetups");

      const meetupsCollection = db.collection("meetupsCollection");

      const result = await meetupsCollection.insertOne(data);

      res.status(201).json({
        message: "Meetup inserted!",
        id: result.insertedId,
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        message: "Database connection failed",
      });
    }
  }
}