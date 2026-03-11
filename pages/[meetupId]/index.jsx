import MeetupDetail from "../../components/meetups/MeetupDetail";
import { connectToDatabase } from "../../lib/mongodb";
import { ObjectId } from "mongodb";
import Head from "next/head";

export default function MeetupDetails({ meetupData }) {
  return (
    <>
      <Head>
        <title>{meetupData.title}</title>
        <meta name="description" content={meetupData.description} />
      </Head>
      <MeetupDetail {...meetupData} />
    </>
  );
}

export async function getStaticPaths() {
  const client = await connectToDatabase();

  const db = client.db("meetups");
  const collection = db.collection("meetupsCollection");

  const meetups = await collection.find({}, { _id: 1 }).toArray();

  return {
    fallback: "blocking",
    paths: meetups.map((meetup) => ({
      params: { meetupId: meetup._id.toString() },
    })),
  };
}

export async function getStaticProps(context) {
  // fetch data for a single meetup

  const meetupId = context.params.meetupId;

  const client = await connectToDatabase();

  const db = client.db("meetups");
  const collection = db.collection("meetupsCollection");

  const selectedMeetup = await collection.findOne({
    _id: new ObjectId(meetupId),
  });

  return {
    props: {
      meetupData: {
        id: selectedMeetup._id.toString(),
        title: selectedMeetup.title,
        address: selectedMeetup.address,
        image: selectedMeetup.image,
        description: selectedMeetup.description,
      },
    },
  };
}
