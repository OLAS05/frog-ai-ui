export default function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Primary cyan orb — top left */}
      <div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          top: '-200px',
          left: '-150px',
          background:
            'radial-gradient(circle, rgba(14,165,233,0.12) 0%, rgba(14,165,233,0.04) 50%, transparent 75%)',
          filter: 'blur(60px)',
          animation: 'orb-drift-1 18s ease-in-out infinite',
        }}
      />

      {/* Violet orb — bottom right */}
      <div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          bottom: '-180px',
          right: '-120px',
          background:
            'radial-gradient(circle, rgba(124,58,237,0.1) 0%, rgba(124,58,237,0.03) 50%, transparent 75%)',
          filter: 'blur(70px)',
          animation: 'orb-drift-2 22s ease-in-out infinite',
        }}
      />

      {/* Soft blue orb — center */}
      <div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          top: '30%',
          left: '40%',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'orb-drift-3 26s ease-in-out infinite',
        }}
      />

      {/* Light ray 1 */}
      <div
        className="absolute"
        style={{
          width: '2px',
          height: '55vh',
          top: 0,
          left: '22%',
          background:
            'linear-gradient(to bottom, transparent, rgba(34,211,238,0.06), transparent)',
          animation: 'light-ray 8s ease-in-out infinite',
        }}
      />

      {/* Light ray 2 */}
      <div
        className="absolute"
        style={{
          width: '2px',
          height: '40vh',
          top: 0,
          left: '68%',
          background:
            'linear-gradient(to bottom, transparent, rgba(139,92,246,0.05), transparent)',
          animation: 'light-ray 11s ease-in-out 3s infinite',
        }}
      />

      {/* Noise/grain overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.04\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
          opacity: 0.35,
        }}
      />
    </div>
  );
}
