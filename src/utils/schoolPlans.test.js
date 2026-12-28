import { packageFor } from '../data/schoolPlans';
import { schoolEnquiry, localisedEnquiryPath } from './schoolReferral';

test.each([[1,30],[30,30],[31,100],[100,100],[101,300],[300,300],[301,undefined],[0,undefined],[-1,undefined],[1.5,undefined],['',undefined]])(
  'smallest eligible package for %s', (n, capacity) => {
    expect(packageFor(n)?.count).toBe(capacity);
  });

test('trial details stay together across languages and reject unrecognised options', () => {
  const search = '?from=school-trial&pupils=27&lab=circuits&device=mixed&goal=predict';
  expect(localisedEnquiryPath('/fr/contact/', search + '&email=private')).toBe('/fr/contact/' + search);
  expect(schoolEnquiry(search).plan.subject).toBe('physics');
  for (const value of ['mixed', 'predict', 'circuits', '27']) {
    expect(schoolEnquiry(search.replace(value, 'private'))).toEqual({ source: 'school-trial', count: '' });
  }
});
