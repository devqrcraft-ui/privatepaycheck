import type { Metadata } from 'next';
import Link from 'next/link';
import { STATE_TAXES, STATE_SLUG_MAP, STATE_MIN_WAGE } from '@/lib/taxRates2026';

export const metadata: Metadata = {
  title: 'Minimum Wage by State 2026 — All 50 States + DC',
  description: 'Current minimum wage rates for all 50 US states and DC in 2026. See hourly, weekly, monthly and annual earnings for every state. Federal minimum: $7.25/hr.',
  alternates: { canonical: 'https://www.privatepaycheck.com/minimum-wage' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Minimum Wage by State 2026 — All 51 States',
    description: 'Find your state minimum wage for 2026. Updated rates, tipped worker rules, and take-home pay calculator.',
    url: 'https://www.privatepaycheck.com/minimum-wage',
  },
};

const FEDERAL_MIN = 7.25;

const wageOf = (slug: string): number => STATE_MIN_WAGE[STATE_SLUG_MAP[slug]]?.hourly ?? FEDERAL_MIN;
const nameOf = (slug: string): string => STATE_TAXES[STATE_SLUG_MAP[slug]]?.name ?? slug;
const slugsAll = Object.keys(STATE_SLUG_MAP);
const ranked = slugsAll
  .map((slug) => ({ slug, wage: wageOf(slug), name: nameOf(slug) }))
  .sort((a, b) => b.wage - a.wage);
const leader = ranked[0];
const onlyStates = ranked.filter((r) => STATE_SLUG_MAP[r.slug] !== 'dc');
const topState = onlyStates[0];
const secondState = onlyStates[1];
const aboveCount = ranked.filter((r) => r.wage > FEDERAL_MIN).length;
const federalNames = ranked.filter((r) => r.wage <= FEDERAL_MIN).map((r) => r.name).sort();
const money = (n: number) => n.toFixed(2);
const yearly = (n: number) => Math.round(n * 2080).toLocaleString('en-US');

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is the federal minimum wage in 2026?', acceptedAnswer: { '@type': 'Answer', text: `The federal minimum wage is $${FEDERAL_MIN}/hour in 2026. States can set higher rates, and ${aboveCount} of the 51 jurisdictions listed here do. The highest rate listed is ${leader.name} at $${money(leader.wage)}/hour.` } },
    { '@type': 'Question', name: 'Which state has the highest minimum wage in 2026?', acceptedAnswer: { '@type': 'Answer', text: `${leader.name} has the highest minimum wage at $${money(leader.wage)}/hour. Among the 50 states, ${topState.name} leads at $${money(topState.wage)}/hour, followed by ${secondState.name} at $${money(secondState.wage)}/hour.` } },
    { '@type': 'Question', name: 'Which states follow the federal minimum wage in 2026?', acceptedAnswer: { '@type': 'Answer', text: `States that follow the federal minimum wage of $${FEDERAL_MIN}/hour include ${federalNames.join(', ')}.` } },
    { '@type': 'Question', name: 'How much is minimum wage per year in 2026?', acceptedAnswer: { '@type': 'Answer', text: `At the federal minimum wage of $${FEDERAL_MIN}/hour, a full-time worker (40 hours a week, 52 weeks) earns $${yearly(FEDERAL_MIN)} per year before taxes. At ${topState.name}'s $${money(topState.wage)}/hour, that is $${yearly(topState.wage)} per year.` } },
  ],
};

export default function MinWageHubPage() {
  const slugs = slugsAll;
  const getWage = wageOf;

  return (
    <main style={{ minHeight: '100vh', background: '#091526', color: 'white', fontFamily: 'system-ui,sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: '{"@context":"https://schema.org","@type":"Organization","name":"PrivatePaycheck","url":"https://www.privatepaycheck.com","logo":"https://www.privatepaycheck.com/og-image.svg","description":"Free paycheck calculators for all 50 US states. Federal + state taxes, FICA, 401k. 100% private."}' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.privatepaycheck.com"},{"@type":"ListItem","position":2,"name":"Minimum Wage","item":"https://www.privatepaycheck.com/minimum-wage"}]}' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: '{"@context":"https://schema.org","@type":"WebPage","name":"Minimum Wage","datePublished":"2026-01-15","dateModified":"2026-06-11","author":{"@type":"Organization","name":"the PrivatePaycheck Team","url":"https://www.privatepaycheck.com"},"publisher":{"@type":"Organization","name":"PrivatePaycheck","url":"https://www.privatepaycheck.com"},"mainEntityOfPage":{"@type":"WebPage","@id":"https://www.privatepaycheck.com/minimum-wage"}}' }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Minimum Wage by State 2026',
        url: 'https://www.privatepaycheck.com/minimum-wage',
        description: 'Current 2026 minimum wage rates for all 51 US states and DC.',
      })}} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 16px' }}>
        <div style={{ fontSize: '13px', opacity: 0.8, marginBottom: '24px' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          {' › '}
          <span>Minimum Wage by State</span>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '20px', padding: '6px 16px', fontSize: '13px', marginBottom: '16px', color: '#6ee7b7' }}>
             2026 Rates — All 50 States + DC
          </div>
          <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 900, margin: '0 0 16px', lineHeight: 1.15 }}>
            Minimum Wage by State 2026
          </h1>
          <p style={{ fontSize: '17px', opacity: 0.65, maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            The federal minimum wage is ${FEDERAL_MIN}/hour, but {aboveCount} of the 51 jurisdictions listed here pay more. {leader.name} leads at ${money(leader.wage)}/hr, and among the 50 states {topState.name} leads at ${money(topState.wage)}/hr. Find your state below.
          </p>
        </div>

        <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '12px', padding: '20px 24px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.6, marginBottom: '4px' }}>FEDERAL MINIMUM WAGE 2026</div>
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#10b981' }}>${FEDERAL_MIN}/hr</div>
          </div>
          <div style={{ opacity: 0.6, fontSize: '14px', maxWidth: '400px' }}>
            States can set higher minimums. If your state has a higher rate, that rate applies to most workers.
          </div>
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '20px' }}>All 50 States — 2026 Minimum Wage</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '10px' }}>
          {slugs.map(slug => {
            const st = STATE_TAXES[STATE_SLUG_MAP[slug]];
            const wage = getWage(slug);
            const aboveFederal = wage > FEDERAL_MIN;
            return (
              <Link key={slug} href={`/minimum-wage/${slug}`} style={{
                display: 'block',
                background: aboveFederal ? 'rgba(16,185,129,0.07)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${aboveFederal ? 'rgba(16,185,129,0.25)' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '10px', padding: '14px 16px', color: 'white', textDecoration: 'none',
              }}>
                <div style={{ fontWeight: 700, fontSize: '14px' }}>{st?.name ?? slug}</div>
                <div style={{ fontSize: '16px', fontWeight: 800, marginTop: '6px', color: aboveFederal ? '#10b981' : 'rgba(255,255,255,0.5)' }}>
                  ${wage.toFixed(2)}/hr
                </div>
              </Link>
            );
          })}
        </div>

        <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px' }}>
          <Link href="/overtime-calculator" style={{ display: 'block', background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.25)', borderRadius: '12px', padding: '18px', color: 'white', textDecoration: 'none' }}>
            <div style={{ fontSize: '20px', marginBottom: '8px' }}></div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>Overtime Calculator</div>
            <div style={{ fontSize: '12px', opacity: 0.55 }}>Calculate overtime pay by state →</div>
          </Link>
          <Link href="/unemployment-calculator" style={{ display: 'block', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)', borderRadius: '12px', padding: '18px', color: 'white', textDecoration: 'none' }}>
            <div style={{ fontSize: '20px', marginBottom: '8px' }}></div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>Unemployment Calculator</div>
            <div style={{ fontSize: '12px', opacity: 0.55 }}>Estimate unemployment benefits →</div>
          </Link>
          <Link href="/" style={{ display: 'block', background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.25)', borderRadius: '12px', padding: '18px', color: 'white', textDecoration: 'none' }}>
            <div style={{ fontSize: '20px', marginBottom: '8px' }}></div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>Paycheck Calculator</div>
            <div style={{ fontSize: '12px', opacity: 0.55 }}>Calculate take-home pay →</div>
          </Link>
        </div>
      </div>

      <footer style={{ textAlign: 'center', padding: '24px', fontSize: '12px', opacity: 0.8, borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '16px' }}>
        © 2026 PrivatePaycheck.com · <Link href="/privacy-policy" style={{ color: 'inherit' }}>Privacy Policy</Link> · <Link href="/terms" style={{ color: 'inherit' }}>Terms</Link>
      </footer>
    </main>
  );
}
