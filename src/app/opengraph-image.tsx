import { ImageResponse } from 'next/og';

export const alt = 'Nana Kofi Agyin | Full-Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#0B0B0C',
          color: '#FAFAF9',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          border: '1px solid #232326',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: 20,
            color: '#A3A3AA',
            letterSpacing: '0.04em',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: '#4E9F85',
            }}
          />
          <span>ACCRA, GHANA · GMT</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#FAFAF9',
            }}
          >
            Nana Kofi Agyin
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: '#A3A3AA',
            }}
          >
            Full-Stack Developer
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #232326',
            paddingTop: '28px',
            fontSize: 20,
            color: '#A3A3AA',
          }}
        >
          <span>TypeScript · React · Next.js · Node.js · PostgreSQL</span>
          <span style={{ color: '#4E9F85' }}>nana-kofi-agyin.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
