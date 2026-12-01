import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { projectTypes } from '../data/content';

const ContactContext = createContext(null);

/**
 * Shares the contact form's project type, so "Start with this" (Services) and
 * the Work call-to-action card can pre-fill it.
 */
export function ContactProvider({ children }) {
  const [projectType, setProjectType] = useState(projectTypes[0][0]);

  const startWith = useCallback((type, scroll = true) => {
    setProjectType(type);
    if (scroll) document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const value = useMemo(() => ({ projectType, setProjectType, startWith }), [projectType, startWith]);
  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContactForm() {
  return useContext(ContactContext);
}
