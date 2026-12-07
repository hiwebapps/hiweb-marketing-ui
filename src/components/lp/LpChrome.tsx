import { useEffect, useRef, useState } from 'react';
import { LP_PICKER_ICONS } from '../../data/lp/picker-icons';
import { withAttribution } from '../../lib/attribution';
import { CalendarTool } from '../growth/CalendarTool';
import { NavIcon } from '../sections/NavIcon';
import type { CalendarPageCopy } from '../../lib/content/calendar-page';
import type { LpCalendarCopy, LpHeroSection, LpPicker } from '../../lib/content/lp-types';
import type { SiteIdentity } from '../../lib/site-identity';
import { LpLeadForm } from './LpLeadForm';

type LpLead = Pick<
  LpHeroSection,
  'landingName' | 'interests' | 'formMessageTab' | 'formCallTab' | 'formTitle' | 'formSubtitle' | 'formSizes' | 'formBudgets'
>;

type LpChromeProps = {
  picker?: LpPicker;
  autoOpen?: boolean;
  calendarCopy: LpCalendarCopy;
  calendar: CalendarPageCopy;
  site: SiteIdentity;
  lead: LpLead;
};

export function LpChrome({ picker, autoOpen = false, calendarCopy, calendar, site, lead }: LpChromeProps) {
  const leadRef = useRef<HTMLDialogElement>(null);
  const pickerRef = useRef<HTMLDialogElement>(null);
  const [leadTab, setLeadTab] = useState<'message' | 'call'>('message');
  const [callReady, setCallReady] = useState(false);

  const openLead = (tab: 'message' | 'call') => {
    if (tab === 'call') setCallReady(true);
    setLeadTab(tab);
    const dialog = leadRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const contactLink = target.closest('a[href="#contacto"], a[href$="#contacto"]');
      if (contactLink) {
        event.preventDefault();
        openLead('message');
      }
      if (target.closest('[data-lead]')) {
        event.preventDefault();
        openLead('message');
      }
      if (target.closest('[data-cal]')) {
        event.preventDefault();
        openLead('call');
      }
      if (target.closest('[data-open-picker]')) {
        event.preventDefault();
        pickerRef.current?.showModal();
      }
      const bundle = target.closest('[data-bundle]');
      if (bundle) {
        event.preventDefault();
        const slugs = (bundle.getAttribute('data-bundle') ?? '')
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);
        window.dispatchEvent(new CustomEvent('lp-set-interests', { detail: slugs }));
        openLead('message');
      }
      const dialog = target.closest('dialog');
      if (dialog && target === dialog) dialog.close();
    };
    const onOpenLead = () => openLead('message');
    // Runs before the browser follows the link, including Ctrl+click and middle click.
    const carryAttribution = (event: Event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const next = withAttribution(anchor.href);
      if (next !== anchor.href) anchor.href = next;
    };
    document.addEventListener('pointerdown', carryAttribution, true);
    document.addEventListener('click', carryAttribution, true);
    document.addEventListener('click', onClick);
    window.addEventListener('lp-open-lead', onOpenLead);
    const timer = autoOpen ? window.setTimeout(() => pickerRef.current?.showModal(), 350) : 0;
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('pointerdown', carryAttribution, true);
      document.removeEventListener('click', carryAttribution, true);
      document.removeEventListener('click', onClick);
      window.removeEventListener('lp-open-lead', onOpenLead);
    };
  }, [autoOpen]);

  return (
    <>
      <dialog
        ref={leadRef}
        className={leadTab === 'call' ? 'lp-dialog lp-dialog--calendar' : 'lp-dialog lp-dialog--lead'}
        aria-label={leadTab === 'call' ? calendarCopy.title : lead.formTitle}
      >
        <div className="lp-lead">
          <div className="lp-lead__bar">
            <div className="lp-tabs" role="tablist" aria-label="Forma de contacto">
              <button type="button" role="tab" aria-selected={leadTab === 'message'} onClick={() => setLeadTab('message')}>
                {lead.formMessageTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leadTab === 'call'}
                onClick={() => {
                  setCallReady(true);
                  setLeadTab('call');
                }}
              >
                {lead.formCallTab}
              </button>
            </div>
            <button type="button" className="lp-dialog__close" aria-label="Cerrar" onClick={() => leadRef.current?.close()}>×</button>
          </div>

          <div className="lp-form-card !bg-transparent !p-0 !shadow-none" hidden={leadTab !== 'message'}>
            <p className="font-sans text-lg font-semibold tracking-tight text-ink">{lead.formTitle}</p>
            <p className="mt-1 mb-3 text-sm text-muted">{lead.formSubtitle}</p>
            <LpLeadForm
              landingName={lead.landingName}
              interests={lead.interests}
              sizes={lead.formSizes}
              budgets={lead.formBudgets}
            />
          </div>

          {callReady ? (
            <div hidden={leadTab !== 'call'}>
              <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">{calendarCopy.title}</h2>
              <p className="mt-1 mb-4 text-sm text-muted">{calendarCopy.description}</p>
              <CalendarTool copy={calendar} site={site} embedded successHref="/gracias?origen=agenda" />
            </div>
          ) : null}
        </div>
      </dialog>

      {picker ? (
        <dialog ref={pickerRef} className="lp-dialog lp-dialog--picker" aria-labelledby="lp-picker-title">
          <div className="lp-picker-dialog">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 id="lp-picker-title" className="font-display text-2xl font-medium tracking-[-0.03em]">{picker.title}</h2>
                <p className="mt-1 text-sm text-muted">{picker.subtitle}</p>
              </div>
              <button type="button" className="lp-dialog__close" aria-label="Cerrar" onClick={() => pickerRef.current?.close()}>×</button>
            </div>
            <div className="lp-picker-grid">
              {picker.options.map((option) => (
                <a key={option.slug} href={option.href} className="lp-picker-card">
                  <span className="lp-picker-card__icon" aria-hidden="true">
                    <NavIcon name={option.icon || LP_PICKER_ICONS[option.slug] || 'grid'} />
                  </span>
                  <span className="lp-picker-card__title">{option.title}</span>
                  <span className="lp-picker-card__text">{option.description}</span>
                </a>
              ))}
            </div>
            <a href={picker.allHref} className="lp-picker-all">
              {picker.allLabel}
            </a>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
