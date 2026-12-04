import { useEffect, useRef } from 'react';
import type { CreatorLocale } from '../../data/creators';
import { CreatorInquiry } from './CreatorInquiry';
import './CreatorInquiryDialog.css';

type CreatorInquiryDialogProps = {
  locale: CreatorLocale;
  creatorName: string;
};

export function CreatorInquiryDialog({ locale, creatorName }: CreatorInquiryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest('[data-creator-inquiry]')) return;
      event.preventDefault();
      dialogRef.current?.showModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="creator-inquiry"
      aria-labelledby="creator-inquiry-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <CreatorInquiry locale={locale} creatorName={creatorName} onClose={() => dialogRef.current?.close()} />
    </dialog>
  );
}
