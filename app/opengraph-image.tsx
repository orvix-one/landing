import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { CONTACT, HERO, SITE } from '@/content/site';

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const COLORS = {
  bg: '#0c0a14',
  text: '#f3f0ff',
  subtle: '#a49dc2',
  accent: '#c4b5fd',
  underline: '#9af2cf',
};

async function isotypeDataUri(color: string) {
  const svg = await readFile(join(process.cwd(), 'public/brand/isotype.svg'), 'utf8');
  const filled = svg.replace('<path ', `<path fill="${color}" `);
  return `data:image/svg+xml;base64,${Buffer.from(filled).toString('base64')}`;
}

export default async function OpenGraphImage() {
  const [instrument, geist, isotype] = await Promise.all([
    readFile(join(process.cwd(), 'assets/og/InstrumentSans-SemiBold.ttf')),
    readFile(join(process.cwd(), 'assets/og/Geist-SemiBold.ttf')),
    isotypeDataUri(COLORS.accent),
  ]);
  const statement = HERO.statement.split('*');

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily: 'Instrument Sans',
        position: 'relative',
      }}
    >
      <img
        src={isotype}
        alt=""
        width={560}
        height={560}
        style={{ position: 'absolute', right: -120, bottom: -140, opacity: 0.1 }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <img src={isotype} alt="" width={60} height={60} />
        <span style={{ fontFamily: 'Geist', fontSize: 52, letterSpacing: '-0.03em' }}>orvix</span>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          maxWidth: 980,
          fontSize: 76,
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
        }}
      >
        {statement.map((part, index) =>
          index % 2 === 1 ? (
            <span
              key={part}
              style={{ color: COLORS.accent, borderBottom: `6px solid ${COLORS.underline}` }}
            >
              {part}
            </span>
          ) : (
            <span key={part} style={{ whiteSpace: 'pre-wrap' }}>
              {part}
            </span>
          )
        )}
      </div>

      <div style={{ display: 'flex', gap: 28, fontSize: 28, color: COLORS.subtle }}>
        <span style={{ color: COLORS.text }}>{new URL(SITE.url).host}</span>
        <span>{CONTACT.location}</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Instrument Sans', data: instrument, weight: 600, style: 'normal' },
        { name: 'Geist', data: geist, weight: 600, style: 'normal' },
      ],
    }
  );
}
