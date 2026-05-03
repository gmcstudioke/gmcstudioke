// Simple line icons in the style of the reference (1.5 stroke, rounded)
const I = ({ children, size=20, stroke="currentColor", className="" }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const IconBook = (p) => <I {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5a2.5 2.5 0 0 0-2.5 2.5V4.5Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/></I>;
const IconLayers = (p) => <I {...p}><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/></I>;
const IconShield = (p) => <I {...p}><path d="M12 3 4 6v6c0 4.5 3.4 8.5 8 9 4.6-.5 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></I>;
const IconSpark = (p) => <I {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></I>;
const IconBox = (p) => <I {...p}><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></I>;
const IconChart = (p) => <I {...p}><path d="M4 4v16h16"/><path d="m8 14 3-3 3 3 5-6"/></I>;
const IconCheck = (p) => <I {...p}><path d="M20 7 9 18l-5-5"/></I>;
const IconArrowR = (p) => <I {...p}><path d="M5 12h14M13 6l6 6-6 6"/></I>;
const IconArrowL = (p) => <I {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></I>;
const IconStar = (p) => <I {...p}><path d="m12 3 2.7 5.5 6 .9-4.4 4.3 1 6L12 17l-5.4 2.7 1-6L3.3 9.4l6-.9L12 3Z"/></I>;
const IconPlay = (p) => <I {...p}><path d="m6 4 14 8-14 8V4Z"/></I>;
const IconMail = (p) => <I {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></I>;
const IconPhone = (p) => <I {...p}><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z"/></I>;
const IconPin = (p) => <I {...p}><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z"/><circle cx="12" cy="10" r="3"/></I>;
const IconQuote = (p) => <I {...p}><path d="M7 7h4v6H7zM13 7h4v6h-4z"/><path d="M7 13c0 2-1 4-3 4M13 13c0 2-1 4-3 4"/></I>;
const IconLogo = ({ size=28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id="gmclg" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#1F4F46"/>
        <stop offset="1" stopColor="#0E2326"/>
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="14" fill="url(#gmclg)"/>
    <path d="M22 11.2A7 7 0 1 0 23 16h-7" stroke="#E3FFCC" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="22.4" cy="11.4" r="2.2" fill="#E3FFCC"/>
  </svg>
);

Object.assign(window, {
  IconBook, IconLayers, IconShield, IconSpark, IconBox, IconChart,
  IconCheck, IconArrowR, IconArrowL, IconStar, IconPlay,
  IconMail, IconPhone, IconPin, IconQuote, IconLogo
});
