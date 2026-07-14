import { ImageResponse } from 'next/og';
 
// Route segment config
export const runtime = 'edge';
 
// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';
 
// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          background: '#C06040', // terracotta-500
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px', // rounded look
          color: 'white',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1.5" />
          <path d="M19 17h2a2 2 0 002-2V9a2 2 0 00-2-2h-1.5" />
          <path d="M5 7l2-4h10l2 4" />
          <path d="M5 17h14" />
          <path d="M5 7h14v10H5V7z" />
          <circle cx="8" cy="17" r="2" fill="white" stroke="none" />
          <circle cx="16" cy="17" r="2" fill="white" stroke="none" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
