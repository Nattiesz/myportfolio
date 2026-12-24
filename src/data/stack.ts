/**
 * Language mix (% of own source code, measured from each project's folder — vendor libs,
 * generated files and platform templates excluded) and tech stack grouped by layer.
 * Re-measure with scratchpad langstats.py when projects change.
 */
export interface Stack {
  languages: [string, number][]
  groups: [string, string[]][]
}

export const stacks: Record<string, Stack> = {
  'srisawan-health-app': {
    languages: [['Dart', 81.8], ['PHP', 17.6], ['Other', 0.6]],
    groups: [['Mobile', ['Flutter', 'Dart', 'flutter_bloc', 'Provider', 'GetX']], ['Integrations', ['Firebase Messaging', 'Agora video call', 'Apple Health / Health Connect', 'flutter_map', 'Google Generative AI', 'LINE & Apple sign-in', 'Local auth (biometrics)']], ['Data', ['Dio / HTTP', 'Hive', 'Secure storage']], ['Backend', ['PHP API']], ['UI', ['Lottie', 'fl_chart', 'Syncfusion charts', 'Google Fonts']]],
  },
  'srisawan-chat': {
    languages: [['Dart', 86.2], ['PHP', 11.8], ['HTML', 1.0], ['Python', 0.8], ['Other', 0.2]],
    groups: [['Mobile', ['Flutter', 'Dart', 'Provider']], ['Realtime', ['MQTT', 'Firebase Messaging', 'Background service']], ['Data', ['Dio / HTTP', 'SQLite (sqflite)', 'Cache manager']], ['Backend', ['PHP API']], ['UI', ['Phosphor icons', 'Emoji picker', 'Markdown messages', 'Skeleton loaders']]],
  },
  'smart-queue-printer': {
    languages: [['Dart', 85.9], ['CSS', 6.8], ['HTML', 5.2], ['JavaScript', 2.1]],
    groups: [['Mobile', ['Flutter', 'Dart', 'Provider']], ['Hardware', ['Bluetooth LE (flutter_blue_plus)', 'ESC/POS thermal printing']], ['UI', ['QR codes', 'Image rendering']]],
  },
  'hospital-white-label-app': {
    languages: [['TypeScript', 100.0]],
    groups: [['Mobile', ['Expo', 'React Native', 'TypeScript']], ['Architecture', ['Monorepo (apps + shared core)', 'hospital.json theming']]],
  },
  'kids-club-design-system': {
    languages: [['PHP', 51.6], ['Blade', 27.8], ['CSS', 11.6], ['JavaScript', 8.6], ['Other', 0.4]],
    groups: [['Design', ['Design tokens', 'UI patterns', 'Component inventory']], ['Frontend', ['Blade templates', 'CSS', 'JavaScript']], ['Backend', ['PHP', 'Laravel']], ['Infra', ['Docker', 'Nginx', 'MySQL']]],
  },
  'personalized-care-ux': {
    languages: [['PHP', 100.0]],
    groups: [['Design', ['Staff workflow mapping', 'Worklist UX', 'UAT rounds']], ['Backend', ['PHP', 'PHPUnit tests']], ['Infra', ['Docker', 'MySQL']]],
  },
  'crm-customer-care': {
    languages: [['PHP', 99.6], ['Other', 0.4]],
    groups: [['Backend', ['PHP (modular)', 'n8n automation', 'Node notifier']], ['Data', ['MySQL / MariaDB']], ['Infra', ['Docker Compose', 'Nginx', 'Prometheus']]],
  },
  'wellness-longevity-platform': {
    languages: [['PHP', 47.3], ['CSS', 27.5], ['JavaScript', 20.1], ['TypeScript', 4.3], ['HTML', 0.7], ['Other', 0.1]],
    groups: [['Frontend', ['Tailwind CSS', 'KTUI', 'TypeScript', 'ApexCharts', 'FullCalendar', 'Leaflet', 'TinyMCE']], ['Backend', ['PHP']], ['Build', ['Webpack', 'PostCSS', 'Vitest']]],
  },
  'health-package-shop': {
    languages: [['Blade', 77.4], ['PHP', 21.9], ['Other', 0.7]],
    groups: [['Backend', ['Laravel 12', 'PHP', 'Sanctum']], ['Frontend', ['Blade templates']], ['Integrations', ['Omise payments', 'Excel export', 'QR codes']], ['Data', ['MySQL']]],
  },
  'hospital-website': {
    languages: [['TypeScript', 36.4], ['PHP', 30.2], ['Blade', 20.7], ['CSS', 4.6], ['SCSS', 4.5], ['JavaScript', 3.5], ['Other', 0.1]],
    groups: [['Frontend', ['Next.js', 'React', 'TypeScript', 'Sass', 'Swiper', 'React Hook Form + Yup']], ['CMS', ['Laravel', 'Sanctum', 'DataTables']], ['Data', ['MySQL']]],
  },
  'hospital-internal-tools': {
    languages: [['PHP', 68.6], ['JavaScript', 15.8], ['CSS', 12.6], ['SCSS', 1.4], ['HTML', 1.2], ['Other', 0.4]],
    groups: [['Backend', ['PHP']], ['Frontend', ['JavaScript', 'CSS / SCSS', 'Shared UI kit', 'ECharts', 'Select2', 'FullCalendar']], ['Infra', ['Docker', 'Nginx', 'MySQL']]],
  },
  'my-little-studio': {
    languages: [['TypeScript', 90.8], ['CSS', 9.2]],
    groups: [['Frontend', ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Motion']], ['Content', ['Markdown (build-time)']], ['Deploy', ['GitHub Pages', 'GitHub Actions']], ['Design', ['Hand-drawn SVG room']]],
  },
  'moodrobe': {
    languages: [['JavaScript', 57.4], ['CSS', 27.8], ['HTML', 14.8]],
    groups: [
      ['Frontend', ['HTML5', 'CSS3', 'Vanilla JavaScript']],
      ['Storage', ['IndexedDB']],
      ['Web APIs', ['Canvas API', 'Web Share API']],
    ],
  },
  'calicat-food-plan': {
    languages: [['JavaScript', 71.3], ['CSS', 27.4], ['HTML', 1.3]],
    groups: [['Frontend', ['HTML', 'CSS', 'Vanilla JavaScript (ES modules)', 'PWA']], ['Build & test', ['Vite', 'Vitest', 'GitHub Actions']], ['AI (user key)', ['Gemini API', 'Claude API']], ['Data', ['On-device storage']]],
  },
  'fitness-room-camera': {
    languages: [['Python', 54.6], ['PHP', 24.6], ['CSS', 12.8], ['JavaScript', 4.8], ['HTML', 2.8], ['Other', 0.4]],
    groups: [['Model training', ['RT-DETR (Ultralytics)', 'PyTorch', 'Custom labelling & review tools']], ['Vision service', ['Python', 'OpenCV', 'FastAPI']], ['Web & API', ['PHP', 'JWT REST API', 'MySQL']], ['Infra', ['Docker']]],
  },
}

/** GitHub linguist colours */
export const langColor: Record<string, string> = {
  Dart: '#00B4AB',
  PHP: '#4F5D95',
  Blade: '#f7523f',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  SCSS: '#c6538c',
  Python: '#3572A5',
  'C++': '#f34b7d',
  C: '#555555',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Shell: '#89e051',
  Other: '#cbbfb2',
}
