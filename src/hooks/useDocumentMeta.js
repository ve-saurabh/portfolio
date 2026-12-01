import { useEffect } from 'react';

/** Sets the page <title> and meta description. */
export default function useDocumentMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description !== undefined) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
