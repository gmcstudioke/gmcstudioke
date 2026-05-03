// Scrolling logo marquee — uniform tile size, infinite loop, pauses on hover
const CLIENT_LOGOS = [
  { src: 'assets/clients/uon.jpg',           alt: 'University of Nairobi' },
  { src: 'assets/clients/usaid.png',         alt: 'USAID' },
  { src: 'assets/clients/biomerieux.jpg',    alt: 'bioMérieux' },
  { src: 'assets/clients/tunu.png',          alt: 'Tunu Consulting Hub' },
  { src: 'assets/clients/world-friends.png', alt: 'World Friends' },
  { src: 'assets/clients/nms.png',           alt: 'Nairobi Metropolitan Services' },
  { src: 'assets/clients/nphi.png',          alt: 'Kenya National Public Health Institute' },
  { src: 'assets/clients/wsu.png',           alt: 'Washington State University' },
  { src: 'assets/clients/copecsa.jpg',       alt: 'COPECSA' },
  { src: 'assets/clients/kap.jpg',           alt: 'Kenya Association of Physicians' },
  { src: 'assets/clients/idsk.jpeg',         alt: 'Infectious Diseases Society of Kenya' },
  { src: 'assets/clients/kdsg.png',          alt: 'Kenya Diabetes Study Group' },
];

const LogoTile = ({ src, alt }) => (
  <div className="logo-tile" aria-label={alt}>
    <img src={src} alt={alt} loading="lazy" />
  </div>
);

const LogoMarquee = ({ duration = 50 }) => {
  // Render the list TWICE so the translateX(-50%) loop is seamless
  return (
    <div className="logo-marquee">
      <div className="logo-marquee-track" style={{ animationDuration: duration + 's' }}>
        {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((l, i) => (
          <LogoTile key={i} {...l} />
        ))}
      </div>
      <div className="logo-marquee-fade logo-marquee-fade-l" />
      <div className="logo-marquee-fade logo-marquee-fade-r" />
    </div>
  );
};

Object.assign(window, { LogoMarquee, CLIENT_LOGOS });
