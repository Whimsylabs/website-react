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
