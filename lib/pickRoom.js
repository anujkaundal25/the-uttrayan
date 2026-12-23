import { lenisRef } from '@/lib/lenis';

export const PICK_ROOM_EVENT = 'uttrayan:pick-room';

// Pre-fill the booking form with a room and glide down to it.
export function pickRoom(name) {
  window.dispatchEvent(new CustomEvent(PICK_ROOM_EVENT, { detail: name }));
  const form = document.getElementById('book');
  if (!form) return;
  if (lenisRef.current) lenisRef.current.scrollTo(form, { offset: -80, duration: 1.6 });
  else form.scrollIntoView({ behavior: 'smooth' });
}
