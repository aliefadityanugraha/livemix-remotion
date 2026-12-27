import React, { useState } from 'react';
import { Img, staticFile } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface AssetImgProps {
  /** Path relative to `public/`, e.g. `assets/image_97dd13.jpg` */
  src: string;
  /** Human-readable crop label displayed if the file is missing */
  cropLabel: string;
  /** Short hint shown below the label inside the fallback card */
  cropHint?: string;
  alt?: string;
  style?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
  objectFit?: 'cover' | 'contain' | 'fill';
  objectPosition?: string;
}

export const AssetImg: React.FC<AssetImgProps> = ({
  src,
  cropLabel,
  cropHint,
  alt,
  style,
  imgStyle,
  objectFit = 'cover',
  objectPosition = 'center center',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: COLORS.card,
          backgroundImage: `linear-gradient(135deg, rgba(45, 212, 191, 0.08) 0%, rgba(13, 19, 26, 0.92) 55%, rgba(56, 189, 248, 0.08) 100%)`,
          border: `2px dashed ${COLORS.borderStrong}`,
          borderRadius: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 36,
          textAlign: 'center',
          boxSizing: 'border-box',
          gap: 14,
          ...style,
        }}
      >
        <div
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: COLORS.amberSoft,
            border: `1px solid ${COLORS.amber}`,
            color: COLORS.amber,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          ASSET BELUM TERSEDIA
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.textPrimary,
            lineHeight: 1.25,
          }}
        >
          {cropLabel}
        </div>

        {cropHint ? (
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 21,
              fontWeight: 500,
              color: COLORS.textSecondary,
              maxWidth: 680,
              lineHeight: 1.4,
            }}
          >
            {cropHint}
          </div>
        ) : null}

        <div
          style={{
            marginTop: 6,
            padding: '8px 16px',
            borderRadius: 10,
            backgroundColor: COLORS.bgDeep,
            border: `1px solid ${COLORS.border}`,
            fontFamily: FONTS.mono,
            fontSize: 17,
            color: COLORS.sky,
          }}
        >
          public/{src}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        alt={alt ?? cropLabel}
        onError={() => setFailed(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit,
          objectPosition,
          display: 'block',
          ...imgStyle,
        }}
      />
    </div>
  );
};
