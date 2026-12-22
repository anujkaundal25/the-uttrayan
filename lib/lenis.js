// Shared handle to the page's Lenis instance, so other components can pause
// smooth scrolling (e.g. while the loader or the mobile menu is open).
export const lenisRef = { current: null };

export const stopScroll = () => lenisRef.current?.stop();
export const startScroll = () => lenisRef.current?.start();
