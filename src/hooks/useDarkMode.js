import { useEffect, useState } from 'react';

export const useDarkMode = () => {
  const [dark, setDark] = useState(() => localStorage.getItem('careerpilot_theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('careerpilot_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return { dark, setDark };
};
