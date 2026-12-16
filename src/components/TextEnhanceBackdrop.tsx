import React from 'react';

export interface TextEnhanceBackdropProps {
  /**
   * Layout position of the text on the banner:
   * - 'left': text-overlay-left (darker on left, fading smoothly rightwards)
   * - 'right': text-overlay-right (darker on right, fading smoothly leftwards)
   * - 'center': text-overlay-center (radial elliptical dark centered behind text)
   */
  position?: 'left' | 'right' | 'center';
  className?: string;
  children?: React.ReactNode;
}

/**
 * TextEnhanceBackdrop
 * Reusable banner text readability enhancement layer.
 *
 * Implements a Photoshop-style soft brush darkening + localized optical background blur:
 * 1. STRICTLY ZERO border-radius, ZERO cards, ZERO pill borders, ZERO rectangular outline.
 * 2. Layer 1: Localized backdrop blur (backdrop-filter: blur(10px) brightness(0.84))
 *    feathered 360° to 0% opacity by a broad radial-gradient mask.
 * 3. Layer 2: Soft low-opacity dark gradient (peak <= 0.34, fading to 0%)
 *    further diffused with Gaussian filter blur (10px) and scale (1.06).
 * 4. Foreground text remains crisp white (z-index: 10, relative, untouched).
 */
export const TextEnhanceBackdrop: React.FC<TextEnhanceBackdropProps> = ({
  position = 'center',
  className = '',
  children,
}) => {
  const positionClass =
    position === 'left'
      ? 'text-overlay-left'
      : position === 'right'
      ? 'text-overlay-right'
      : 'text-overlay-center';

  const enhanceElement = (
    <div
      aria-hidden="true"
      className={`text-enhance-container ${positionClass} ${className}`}
    >
      {/* Layer 1: Localized optical backdrop blur, fully feathered without hard edges */}
      <div className="text-enhance-blur" />
      {/* Layer 2: Soft Photoshop-style dark brush, feathered & diffused */}
      <div className="text-enhance-shadow" />
    </div>
  );

  if (children) {
    return (
      <div className="relative">
        {enhanceElement}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  return enhanceElement;
};

export default TextEnhanceBackdrop;
