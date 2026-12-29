import { profile } from "@/content/profile";

export function SocialLinks() {
  const { github, linkedin } = profile.contact ?? {};
  return (
    <>
      {github && (
        <a href={github} aria-label="GitHub" className="social">
          <svg aria-hidden viewBox="0 0 24 24" width="23" fill="currentColor">
            <path d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.24.75-.53v-2.06c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.69.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91a4.25 4.25 0 0 1 1.13 2.95c0 4.23-2.57 5.16-5.02 5.43.4.35.75 1.01.75 2.04v3.03c0 .3.2.64.76.53A11 11 0 0 0 12 1Z" />
          </svg>
        </a>
      )}
      {linkedin && (
        <a href={linkedin} aria-label="LinkedIn" className="social">
          <svg aria-hidden viewBox="0 0 24 24" width="22" fill="currentColor">
            <circle cx="4" cy="4" r="2.4" />
            <path d="M2 8h4v14H2zm7 0h4v2c1-1.6 2.4-2.3 4.1-2.3 3.8 0 5 2.4 5 6V22H18v-7.6c0-2.1-.7-3-2.3-3-1.8 0-2.7 1.3-2.7 3.2V22H9Z" />
          </svg>
        </a>
      )}
    </>
  );
}
