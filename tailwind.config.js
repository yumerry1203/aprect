import efPreset from './ef-common/src/tailwind/preset.js'

/** @type {import('tailwindcss').Config} */
export default {
  // ef-common 프리셋 사용 (공통 설정)
  presets: [efPreset],
  
  // 프로젝트별 content 경로
  content: [
    './index.html',
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/routes/**/*.{js,ts,jsx,tsx}',
    './src/features/**/*.{js,ts,jsx,tsx}',
    './src/shared/**/*.{js,ts,jsx,tsx}',
    './src/core/**/*.{js,ts,jsx,tsx}',
  ],
  
  // ef-app 전용 확장
  theme: {
    extend: {
      // 모바일 앱 전용 설정이 필요한 경우 여기에 추가
      backgroundImage: {
        'light-gradient': 'var(--primary-gradient2)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.2s linear infinite',
      },
    }
  },
  
  // 추가 플러그인
  plugins: [
    require('tailwindcss-animate'),
    // 모바일 안전 영역 유틸리티 (ef-app 전용)
    function({ addUtilities }) {
      addUtilities({
        '.safe-area-bottom': {
          'padding-bottom': 'env(safe-area-inset-bottom, 0)',
        },
        '.safe-area-top': {
          'padding-top': 'env(safe-area-inset-top, 0)',
        },
        '.safe-area-left': {
          'padding-left': 'env(safe-area-inset-left, 0)',
        },
        '.safe-area-right': {
          'padding-right': 'env(safe-area-inset-right, 0)',
        },
      })
    },
  ],
}

