/**
 * ✏️  YOUR INFO — edit this file first.
 * Long-form text lives in /content/*.md instead.
 */
export const site = {
  /** Shown in the top bar and page title. */
  name: 'Nattiesz',
  /** The two lines written on the room's wall. */
  greeting: "Hi, I'm Nat",
  greetingSub: 'have a good day ♡',
  /** One-line role. */
  role: 'Full-stack Developer',

  /** Skill bars shown in "About me". level is 0–100. */
  // TODO: set your own levels — these are placeholders
  skills: [
    { name: 'Flutter · Dart', level: 85 },
    { name: 'PHP · Laravel', level: 85 },
    { name: 'React · Next.js · TypeScript', level: 70 },
    { name: 'APIs · MySQL · Docker', level: 75 },
    { name: 'UI Design', level: 55 },
  ],

  /** Contact links shown on the corkboard ("Say hi"). Remove any you don't use. */
  // The logo on each card comes from the label (src/components/BrandIcon.tsx); `icon` is unused.
  socials: [
    // TODO: replace with your real addresses
    { label: 'Email', href: 'mailto:hello@example.com', icon: '💌' },
    { label: 'GitHub', href: 'https://github.com/Nattiesz', icon: '🐙' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: '💼' },
    { label: 'Dribbble', href: 'https://dribbble.com/', icon: '🎀' },
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: '📷' },
  ],

  /** Optional resume file placed in /public (e.g. 'resume.pdf'). Leave '' to hide. */
  resume: 'resume.pdf',

  /* ------------------------------------------------------------------
     🎨 ART — see docs/AI-ART-GUIDE.md
  ------------------------------------------------------------------ */

  /**
   * Your AI-generated room picture (16:9, e.g. 2560×1440), placed in /public.
   * Leave '' to use the built-in drawn room.
   * Example: 'room/room-day.webp'
   */
  roomImage: '',
  /** Optional night version of the same picture. Without it, night mode just dims the day picture. */
  roomImageNight: '',

  /**
   * Optional Spline 3D scene: in Spline click Export → Code → React and copy the
   * "scene" URL (ends with .splinecode). Leave '' to turn off.
   */
  splineScene: '',
  /** Where the Spline scene sits on the room picture, in percent. */
  splineBox: { x: 40, y: 30, w: 30, h: 40 },
} as const
