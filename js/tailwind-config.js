tailwind.config = {
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        surface: '#FFFFFF',
        surfaceMuted: '#F3F1EC',
        hairline: '#E6E3DC',
        hairlineStrong: '#D5D1C8',
        ink: '#141413',
        inkSecondary: '#5C5B57',
        inkMuted: '#8A8882',
        coral: '#E05A3A',
        coralHover: '#C94A2C',
        coralSoft: '#FDF1EE',
        ocean: '#2563EB',
        oceanSoft: '#EFF6FF',
        sage: '#2E6F40',
        sageSoft: '#F0F7F2',
        amberAccent: '#C27803',
        amberSoft: '#FEF9EC'
      },
      fontFamily: {
        // 旅遊休閒圓潤手感無襯線字體作為全站基礎字體
        sans: ['"Plus Jakarta Sans"', '"Zen Maru Gothic"', 'sans-serif'],
        // 旅遊雜誌與手帳封面風格標題襯線字體
        serif: ['"Fraunces"', '"Noto Serif TC"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        'editorial': '0 1px 2px rgba(20, 20, 19, 0.04), 0 8px 24px -4px rgba(20, 20, 19, 0.05)',
        'atlas': '0 20px 45px -12px rgba(20, 20, 19, 0.10), 0 4px 12px -2px rgba(20, 20, 19, 0.04)',
        'pin': '0 4px 10px rgba(20, 20, 19, 0.16)'
      }
    }
  }
};
