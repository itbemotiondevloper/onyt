import React from 'react';

interface AccentHeadingProps {
  text: string;
  accentClassName?: string;
}

/**
 * Highlights the trailing 1–2 important words of a dynamic heading in ONYT accent orange.
 */
export function AccentHeading({ text, accentClassName = 'text-[#FF4D00]' }: AccentHeadingProps) {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) {
    return <span className={accentClassName}>{text}</span>;
  }
  const splitCount = words.length > 2 ? 2 : 1;
  const prefix = words.slice(0, -splitCount).join(' ');
  const highlight = words.slice(-splitCount).join(' ');

  return (
    <>
      {prefix}{' '}
      <span className={accentClassName}>{highlight}</span>
    </>
  );
}
