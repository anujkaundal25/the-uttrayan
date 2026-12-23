import './globals.css';
import { loaderSpeedScript } from '@/lib/loader';
import SmoothScroll from "@/components/ui/SmoothScroll";
import FloatingContactLinks from '@/components/ui/FloatingContactLinks';
export const metadata = { title: 'The Uttrayan | Luxury Meets Tranquility', description: 'A mountain hotel with wood-lined rooms, dining and valley views.' };
export default function Layout({ children }) {
  return (<html lang="en" suppressHydrationWarning><head>{/* Hide the scrollbar while the intro loader is on screen; inline so it applies before the stylesheet loads */}<style>{`html:has([data-loader]:not(.opacity-0)){overflow:hidden;scrollbar-width:none}html:has([data-loader]:not(.opacity-0))::-webkit-scrollbar{display:none}`}</style>{/* Runs as soon as the page starts loading so the intro video is slow from its first frame */}<script dangerouslySetInnerHTML={{ __html: loaderSpeedScript }} /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Great+Vibes&family=Josefin+Sans:wght@300;400;600&family=Marcellus&display=swap" /></head><body suppressHydrationWarning><SmoothScroll />{children}<FloatingContactLinks /></body></html>);
}
