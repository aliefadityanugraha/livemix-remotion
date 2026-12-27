import React from 'react';
import { COLORS, FONTS } from '../theme';

export const CreditLine: React.FC = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      marginTop: 4,
    }}
  >
    <div
      style={{
        fontFamily: FONTS.mono,
        fontSize: 21,
        fontWeight: 800,
        color: COLORS.sky,
        letterSpacing: 0.4,
      }}
    >
      aliefadityanugraha.github.io/livemix/
    </div>
    <div
      style={{
        fontFamily: FONTS.mono,
        fontSize: 17,
        fontWeight: 600,
        color: COLORS.textMuted,
        letterSpacing: 0.3,
      }}
    >
      forked from github.com/mrbocao/livemix
    </div>
  </div>
);
