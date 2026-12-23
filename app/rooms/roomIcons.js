import {
  BedDouble, BedSingle, Mountain, Tv, Refrigerator, Bath, Layers, DoorOpen, Sofa, Maximize, Lock, Fence, Users, Check,
} from 'lucide-react';

// Pick an icon for a room feature from the words in it (used on /rooms and each room's page).
const iconRules = [
  [/jacuzzi|bathroom/i, Bath], [/tv/i, Tv], [/fridge/i, Refrigerator], [/bunk|individual/i, BedSingle],
  [/bed/i, BedDouble], [/balcony/i, Fence], [/view/i, Mountain], [/level|villa|decker/i, Layers],
  [/connect|door/i, DoorOpen], [/sitting/i, Sofa], [/spacious|separate/i, Maximize], [/privacy/i, Lock],
  [/room/i, Users],
];
export const iconFor = (text) => iconRules.find(([re]) => re.test(text))?.[1] ?? Check;
