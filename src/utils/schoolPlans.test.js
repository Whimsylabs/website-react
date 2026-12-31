import { estimateFor } from '../data/schoolPlans';
import { schoolEnquiry, localisedEnquiryPath } from './schoolReferral';

test.each([[1,600],[30,600],[31,606],[60,771],[100,1000],[101,1003],[200,1250],[300,1500],
  [301,undefined],[0,undefined],[-1,undefined],[1.5,undefined],['',undefined]])(
  'early bird estimate for %s', (n, net) => {
    expect(estimateFor(n)?.net).toBe(net);
  });

test('smooth, non-decreasing estimates throughout the published range', () => {
  for (let n = 2; n <= 300; n++) {
    const difference = estimateFor(n).net - estimateFor(n - 1).net;
    expect(difference).toBeGreaterThanOrEqual(n <= 30 ? 0 : 1);
    expect(difference).toBeLessThanOrEqual(6);
  }
});

test('trial details stay together across languages and reject unrecognised options', () => {
  const search = '?from=school-trial&pupils=27&lab=circuits&device=mixed&goal=predict';
  expect(localisedEnquiryPath('/fr/contact/', search + '&email=private')).toBe('/fr/contact/' + search);
  expect(schoolEnquiry(search).plan.subject).toBe('physics');
  for (const value of ['mixed', 'predict', 'circuits', '27']) {
    expect(schoolEnquiry(search.replace(value, 'private'))).toEqual({ source: 'school-trial', count: '' });
  }
});

test.each([[30,750,450],[60,964,578.5],[100,1250,750],[150,1500,937.5],[200,1750,1125],[300,2250,1500]])(
  'annual base and first year price for %s pupils', (size, annual, due) => {
    const result = estimateFor(size);
    expect(result.annual.net).toBe(annual);
    expect(result.due.net).toBe(due);
    expect(result.due.net).toBe(annual - result.net / 2);
  });

test.each([[30,750,950],[100,1250,1750],[300,2250,3000],[500,3250,4500],[1000,5500,8000]])(
  'school rates for %s', (n, core, complete) => {
    const quote = estimateFor(n, true);
    expect(quote.annual.net).toBe(core);
    expect(quote.complete.net).toBe(complete);
    if (n > 300) expect(quote.credit).toBeUndefined();
    else expect(quote.completeDue.net).toBe(complete - quote.net / 2);
  });

test('only known pricing options survive language changes', () => {
  expect(localisedEnquiryPath('/fr/contact/', '?from=school-pricing&plan=Conversion')).toContain('plan=Conversion');
  expect(localisedEnquiryPath('/fr/contact/', '?from=school-pricing&plan=private')).not.toContain('private');
  expect(estimateFor(1001, true)).toBeUndefined();
});
