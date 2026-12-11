import { MetadataRoute } from 'next';
import { STATE_SLUG_MAP } from '@/lib/taxRates2026';
import { STATE_SLUG_TO_CODE } from '@/lib/teacherCalc';

const BASE_URL = 'https://www.privatepaycheck.com';

const STATE_SLUGS = [
  'alabama','alaska','arizona','arkansas','california','colorado','connecticut',
  'delaware','florida','georgia','hawaii','idaho','illinois','indiana','iowa',
  'kansas','kentucky','louisiana','maine','maryland','massachusetts','michigan',
  'minnesota','mississippi','missouri','montana','nebraska','nevada','new-hampshire',
  'new-jersey','new-mexico','new-york','north-carolina','north-dakota','ohio',
  'oklahoma','oregon','pennsylvania','rhode-island','south-carolina','south-dakota',
  'tennessee','texas','utah','vermont','virginia','washington','west-virginia',
  'wisconsin','wyoming','washington-dc',
];

const UNEMPLOYMENT_SLUGS = [
  'alabama','california','florida','illinois','louisiana','maine','massachusetts',
  'montana','new-hampshire','new-jersey','new-mexico','ohio','pennsylvania',
  'texas','washington','west-virginia',
];

const BLOG_SLUGS = [
  '10-dollars-an-hour-after-taxes',
  '100k-a-year-after-taxes',
  '12-dollars-an-hour-after-taxes',
  '120k-a-year-after-taxes',
  '15-dollars-an-hour-after-taxes',
  '150k-a-year-after-taxes',
  '17-dollars-an-hour-after-taxes',
  '18-dollars-an-hour-after-taxes',
  '20-dollars-an-hour-after-taxes',
  '200k-a-year-after-taxes',
  '2026-federal-tax-brackets',
  '25-dollars-an-hour-after-taxes',
  '250k-a-year-after-taxes',
  '30-dollars-an-hour-after-taxes',
  '35-dollars-an-hour-after-taxes',
  '40-dollars-an-hour-after-taxes',
  '401k-contribution-limits-2026',
  '45-dollars-an-hour-after-taxes',
  '50k-a-year-after-taxes',
  '60k-a-year-after-taxes',
  '70k-a-year-after-taxes',
  '75k-a-year-after-taxes',
  '80k-a-year-after-taxes',
  '90k-a-year-after-taxes',
  'biweekly-paycheck-after-taxes',
  'california-minimum-wage-2026',
  'california-paycheck-calculator-guide',
  'california-paycheck-deductions-explained',
  'electrician-salary-after-taxes',
  'florida-unemployment-benefits-2026',
  'florida-vs-new-york-salary',
  'how-much-is-50k-a-year-hourly',
  'how-much-of-my-raise-do-i-keep',
  'how-to-calculate-paycheck-taxes',
  'how-to-calculate-take-home-pay-2026',
  'how-to-increase-take-home-pay',
  'how-to-read-your-pay-stub',
  'hsa-contribution-limits-2026',
  'married-filing-jointly-paycheck-2026',
  'nevada-vs-california-salary',
  'no-income-tax-states-2026',
  'no-tax-on-tips-explained',
  'trump-account-calculator',
  'nurse-paycheck-calculator',
  'one-big-beautiful-bill-tax-calculator-2026',
  'overtime-pay-rules-by-state',
  'overtime-tax-calculator-2026',
  'police-officer-salary-after-taxes',
  'software-engineer-take-home-pay',
  'software-engineer-salary-after-taxes',
  'teacher-salary-after-taxes',
  'firefighter-salary-after-taxes',
  'texas-paycheck-calculator-guide',
  'texas-vs-california-salary',
  'truck-driver-salary-after-taxes',
  'two-jobs-tax-withholding',
  'washington-vs-california-salary',
  'what-is-fica-tax',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const stateSlugs = Object.keys(STATE_SLUG_MAP);
  const now = new Date('2026-10-21T00:00:00Z'); // update only when page content actually changes
  const updatedByAudit = new Date('2026-11-06T00:00:00Z');
  const minWageUpdated = new Date('2026-12-04T00:00:00Z'); // state min-wage data corrected 2026-12-04 (OR/NJ/VA/NY + central table)

  return [
      { url: `https://www.privatepaycheck.com/compare-states-taxes`, lastModified: new Date('2026-08-21T00:00:00Z') },
      { url: `https://www.privatepaycheck.com/housekeeper`, lastModified: new Date('2026-08-25T00:00:00Z') },
      { url: `https://www.privatepaycheck.com/nanny`, lastModified: new Date('2026-08-25T00:00:00Z') },
      { url: `https://www.privatepaycheck.com/housekeeper-tax-guide`, lastModified: new Date('2026-08-25T00:00:00Z') },
      { url: `https://www.privatepaycheck.com/nanny-tax-guide`, lastModified: new Date('2026-08-25T00:00:00Z') },
    { url: BASE_URL,                                      lastModified: updatedByAudit, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE_URL}/all-states`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/bonus-tax-calculator`,            lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/blog`,                            lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE_URL}/no-tax-on-overtime-deduction`,    lastModified: updatedByAudit, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/no-tax-on-tips-calculator`,       lastModified: updatedByAudit, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/raise-calculator`,                lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/signing-bonus-tax-calculator`,    lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/two-jobs-tax-calculator`,         lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/w4-withholding-calculator`,       lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/senior-deduction-calculator`,     lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/trump-account-calculator`,        lastModified: updatedByAudit, changeFrequency: 'monthly', priority: 0.8 },

    { url: `${BASE_URL}/federal-paycheck-calculator`,          lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${BASE_URL}/1099-paycheck-calculator`,             lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${BASE_URL}/2026-tax-changes`,                     lastModified: updatedByAudit, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE_URL}/how-we-calculate`,                     lastModified: now, changeFrequency: 'yearly'  as const, priority: 0.5 },
    { url: `${BASE_URL}/methodology`,                          lastModified: updatedByAudit, changeFrequency: 'yearly'  as const, priority: 0.5 },
    { url: `${BASE_URL}/wep-lump-sum-calculator`,              lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE_URL}/teacher-paycheck-calculator`,          lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE_URL}/overtime-calculator`,      lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${BASE_URL}/compare-states-paycheck`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },

        { url: `${BASE_URL}/privacy-policy`,                  lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE_URL}/terms`,                           lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },

    ...stateSlugs.map(slug => ({
      url: `${BASE_URL}/${slug}-paycheck-calculator`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),

    ...STATE_SLUGS.map(slug => ({
      url: `${BASE_URL}/overtime-calculator/${slug}`,
      lastModified: slug === 'california' ? updatedByAudit : now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),



    ...STATE_SLUGS.map(slug => ({
      url: `${BASE_URL}/bonus-tax-calculator/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),

    ...stateSlugs.map(slug => ({
      url: `${BASE_URL}/minimum-wage/${slug}`,
      lastModified: minWageUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),






    ...STATE_SLUGS.map(slug => ({
      url: `${BASE_URL}/hourly-paycheck-calculator/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),

    ...STATE_SLUGS.map(slug => ({
      url: `${BASE_URL}/tip-calculator/${slug}`,
      lastModified: updatedByAudit,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),

    { url: `${BASE_URL}/unemployment-calculator`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.75 },

    ...UNEMPLOYMENT_SLUGS.map(slug => ({
      url: `${BASE_URL}/unemployment-calculator/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    { url: `${BASE_URL}/nurse-paycheck-calculator`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    ...stateSlugs.map(slug => ({
      url: `${BASE_URL}/nurse-paycheck-calculator/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    ...Object.keys(STATE_SLUG_TO_CODE).map(slug => ({
      url: `${BASE_URL}/teacher-paycheck-calculator/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    ...BLOG_SLUGS.map(slug => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: slug === 'no-tax-on-tips-explained' || slug === 'trump-account-calculator' ? updatedByAudit : now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

  ];
}
