export type PageRoute = 'home' | 'about' | 'services' | 'contact';

export type ServiceOption =
  | 'Fashion Event Production'
  | 'Brand Strategy'
  | 'Communication & AI';

export const MEDIA_ASSETS = {
  heroRunway: '/src/assets/images/hero_fashion_runway_1796655889427.jpg',
  aboutRunwayVideo: '/assets/aistudio/Ikrame-Hero_image_62382187.mp4',
  chromeCathedralPrimary:
    'https://lh3.googleusercontent.com/aida/ALJJyrDotap0CCGMA35my79b5c6Nf1wLljq9zJrK6YwK3_7Fm63HJwuvC8U9zFBO2cMEdgTlJqUTOBbEKtkl5RUSbZOwcc-xuIRvjwa1SqVoS7_cYuIytQgnHauE0T3E9PHgTZz4kTGMIRT9XmPndv8vAIOTJIgAmDWEis91q33Et16LFLaPHjT-ngHI2Ggqy9gbFqlhb45l_t-W3-4Na9W996qfC8itPWM-O5qSjseqfNdxW2n7RcTPTcnTCNQ',
  chromeCathedralFallback:
    '/src/assets/images/ikee_chrome_cathedral_1796655889405.jpg',
} as const;

export const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'IKEE — Avant-Garde Fashion Production & Brand Strategy',
  about: 'IKEE — About Ikrame El Barbouchi',
  services: 'IKEE — Services & Strategic Advisory',
  contact: 'IKEE — Contact & Inquiries',
};
