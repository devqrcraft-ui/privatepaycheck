'use client';

type Props = {
  stateName: string;
  slug: string;
  code: string;
  median: number;
  annual: number;
  monthly: number;
  biweekly: number;
  noTax: boolean;
};

export default function NurseSaveButtons({ stateName, slug, code, median, annual, monthly, biweekly, noTax }: Props) {
  const money = (n: number) => '$' + n.toLocaleString('en-US');

  function copyFigures(btn: HTMLButtonElement) {
    const lines = [
      `${stateName} nurse paycheck example 2026 (checked 11 December 2026)`,
      `Illustrative salary ${money(median)} -> estimated take-home ${money(annual)}/year (${money(monthly)}/month, ${money(biweekly)} biweekly). Single filer, standard deduction, no benefits or 401(k) modeled.`,
      noTax
        ? `State income tax: $0 modeled (${stateName} has no individual income tax). Federal tax and FICA still apply.`
        : 'State tax: simplified estimate only; local taxes and credits not modeled.',
      ...(code === 'tx'
        ? ['Texas source: Texas.gov business taxes overview (no state personal income tax; other business taxes may apply).']
        : []),
      'Next federal estimated deadline: January 15, 2027 (Q4 2026). Estimates only, not tax advice.',
      `Source: https://www.privatepaycheck.com/nurse-paycheck-calculator/${slug}`,
    ];
    const text = lines.join('\n');
    const done = () => {
      const old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = old; }, 2000);
    };
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch { btn.textContent = 'Copy failed'; }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function downloadCalendar() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//PrivatePaycheck//Estimated Tax//EN',
      'BEGIN:VEVENT',
      'UID:q4-2026-estimated-20270115@privatepaycheck.com',
      'DTSTAMP:20261211T120000Z',
      'DTSTART;VALUE=DATE:20270115',
      'SUMMARY:Federal estimated tax due - Q4 2026 (Form 1040-ES)',
      'DESCRIPTION:January 15, 2027 - Q4 2026 federal estimated tax payment due. State estimated tax may also apply; check your state tax agency. IRS: https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes',
      'BEGIN:VALARM',
      'TRIGGER:-P7D',
      'ACTION:DISPLAY',
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'federal-estimated-jan-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  const btnStyle: React.CSSProperties = {
    background: 'rgba(74,222,128,0.1)',
    border: '1px solid rgba(74,222,128,0.35)',
    color: '#4ade80',
    fontWeight: 700,
    fontSize: '14px',
    padding: '10px 18px',
    borderRadius: '10px',
    cursor: 'pointer',
  };

  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '36px' }}>
      <button type="button" style={btnStyle} onClick={(e) => copyFigures(e.currentTarget)}>
        Copy key figures
      </button>
      <button type="button" style={btnStyle} onClick={downloadCalendar}>
        Add Jan 15 deadline to calendar (.ics)
      </button>
    </div>
  );
}
