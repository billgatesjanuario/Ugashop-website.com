interface IconProps {
  className?: string;
}

export function XLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="X">
      <path
        fill="#000000"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

export function InstagramLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Instagram">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#igGrad)" />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

export function WhatsAppLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="WhatsApp">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 20.5h-.01a8.44 8.44 0 0 1-4.3-1.18l-.31-.18-3.2.84.85-3.12-.2-.32a8.45 8.45 0 0 1-1.3-4.5c0-4.67 3.8-8.46 8.47-8.46 2.26 0 4.39.88 5.99 2.48a8.42 8.42 0 0 1 2.48 5.99c0 4.66-3.8 8.45-8.47 8.45m7.2-15.65A10.12 10.12 0 0 0 12.05 1.9C6.46 1.9 1.92 6.44 1.91 12.03c0 1.79.47 3.53 1.36 5.07L1.83 22.4l5.42-1.42a10.14 10.14 0 0 0 4.8 1.22h.01c5.58 0 10.13-4.54 10.13-10.13 0-2.71-1.05-5.25-2.94-7.22"
      />
    </svg>
  );
}

export function FacebookLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Facebook">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.88 15.46l.53-3.46h-3.32V9.75c0-.95.46-1.87 1.95-1.87h1.51V4.94s-1.37-.23-2.68-.23c-2.73 0-4.52 1.66-4.52 4.66V12H6.31v3.46h3.04V23.9a12.1 12.1 0 0 0 3.74 0v-8.44z"
      />
    </svg>
  );
}

export function TikTokLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="TikTok">
      <rect width="24" height="24" rx="6" fill="#010101" />
      <path
        fill="#25F4EE"
        d="M15.62 6.8a3.9 3.9 0 0 1-.82-1.8h-.56v8.8a2.38 2.38 0 0 1-2.37 2.3 2.36 2.36 0 0 1-1.1-.27 2.38 2.38 0 0 0 3.95-1.78V5.25h.9v1.55zm-6.1 5.05a2.38 2.38 0 0 0-.9 3.84 2.37 2.37 0 0 1 .27-3.48c.2-.17.41-.29.63-.36z"
        transform="translate(-0.75, -0.55)"
      />
      <path
        fill="#FE2C55"
        d="M16.12 7.35a3.88 3.88 0 0 0 2.02.98v2.26a6.12 6.12 0 0 1-2.4-.52v4.36a4.68 4.68 0 1 1-4.02-4.63v2.38a2.36 2.36 0 1 0 1.66 2.25V5h2.29a3.9 3.9 0 0 0 .45 2.35z"
        transform="translate(0.5, 0.45)"
      />
      <path
        fill="#FFFFFF"
        d="M15.9 7.2a3.9 3.9 0 0 0 2.1.98v2.3a6.1 6.1 0 0 1-2.48-.54v4.4a4.68 4.68 0 1 1-4.02-4.63v2.38a2.36 2.36 0 1 0 1.66 2.25V5h2.33a3.9 3.9 0 0 0 .41 2.2z"
      />
    </svg>
  );
}

export function DiscordLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Discord">
      <rect width="24" height="24" rx="6" fill="#5865F2" />
      <path
        fill="#FFFFFF"
        d="M17.3 7.75a12.3 12.3 0 0 0-3.04-.94.05.05 0 0 0-.05.02c-.13.23-.28.54-.38.78a11.35 11.35 0 0 0-3.42 0 8.5 8.5 0 0 0-.39-.78.05.05 0 0 0-.05-.02 12.26 12.26 0 0 0-3.04.94.04.04 0 0 0-.02.02c-1.93 2.89-2.46 5.71-2.2 8.5 0 .01 0 .02.02.03a12.34 12.34 0 0 0 3.72 1.88.05.05 0 0 0 .05-.02c.29-.39.54-.8.76-1.24a.05.05 0 0 0-.03-.06 8.1 8.1 0 0 1-1.16-.56.05.05 0 0 1 0-.08l.23-.18a.05.05 0 0 1 .05 0c2.43 1.11 5.06 1.11 7.46 0a.05.05 0 0 1 .05 0l.23.18a.05.05 0 0 1 0 .08c-.37.21-.76.4-1.16.56a.05.05 0 0 0-.02.06c.22.43.47.85.75 1.24a.05.05 0 0 0 .05.02 12.3 12.3 0 0 0 3.73-1.88.05.05 0 0 0 .02-.03c.31-3.22-.52-6.02-2.21-8.5a.04.04 0 0 0-.02-.02zM9.68 14.55c-.73 0-1.33-.67-1.33-1.49s.59-1.5 1.33-1.5c.75 0 1.35.68 1.33 1.5 0 .82-.58 1.49-1.33 1.49zm4.85 0c-.73 0-1.33-.67-1.33-1.49s.59-1.5 1.33-1.5c.75 0 1.35.68 1.33 1.5 0 .82-.58 1.49-1.33 1.49z"
      />
    </svg>
  );
}
