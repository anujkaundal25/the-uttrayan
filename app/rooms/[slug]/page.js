import { notFound } from 'next/navigation';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { roomTypes, roomSlug } from '@/lib/data';
import { RoomHero, RoomFacilities, RoomGallery, RoomBook } from './Sections';

const findRoom = (slug) => roomTypes.find((r) => roomSlug(r) === slug);

// One page per room, built ahead of time: /rooms/deluxe-room, /rooms/kings-villa, ...
export function generateStaticParams() {
  return roomTypes.map((r) => ({ slug: roomSlug(r) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const room = findRoom((await params).slug);
  if (!room) return {};
  return {
    title: `${room.name} | The Uttrayan, Chakrata`,
    description: `${room.name} at The Uttrayan, Chakrata: ${room.features.slice(0, -1).join(', ').toLowerCase()}. ${room.features.at(-1)}.`,
  };
}

export default async function RoomPage({ params }) {
  const room = findRoom((await params).slug);
  if (!room) notFound();
  return (
    <>
      <Header />
      <main>
        <RoomHero room={room} />
        <RoomFacilities room={room} />
        <RoomGallery room={room} />
        <RoomBook room={room} />
      </main>
      <Footer />
    </>
  );
}
