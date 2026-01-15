'use client';

import { useEffect } from 'react';
import { useHeaderTheme, isColorDark } from '@/components/HeaderThemeProvider';

interface SectionHeaderThemeProps {
  gradientFrom: string | null;
  gradientTo: string | null;
}

export default function SectionHeaderTheme({ gradientFrom, gradientTo }: SectionHeaderThemeProps) {
  const { setTheme, resetTheme } = useHeaderTheme();

  useEffect(() => {
    // Determine if we should use light text based on the gradient colors
    // Use the "from" color as the primary indicator since it's at the top
    let useLightText = true;
    
    if (gradientFrom) {
      useLightText = isColorDark(gradientFrom);
    }

    setTheme({
      gradientFrom,
      gradientTo,
      useLightText,
      hasHeroBlend: true,
    });

    // Reset theme when component unmounts
    return () => {
      resetTheme();
    };
  }, [gradientFrom, gradientTo, setTheme, resetTheme]);

  // This component doesn't render anything visible
  return null;
}
