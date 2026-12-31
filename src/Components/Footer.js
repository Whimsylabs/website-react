import React from 'react';
import './Footer.css';
import journeys from '../i18n/journeys.json';
import launch from '../i18n/launch.json';
import audienceCopy from '../i18n/students.json';
import practicalEmails from '../i18n/practicalEmails.json';
import { copy as audiences, routes as audienceRoutes } from '../data/audiences';
import withTranslation from './withTranslation';
import { getLocalizedPath } from '../i18n';
// Icons now served from public directory

const Footer = ({ t, currentLang }) => {
    return (
        <footer className="footer-container">
            <p>{t('footer.copyright')}</p>
            <ul className="footer-links" aria-label={t('footer.navigation')}>
                <li><a href={getLocalizedPath("/", currentLang)} className="nav-link" aria-label={t('footer.homeLabel')}>{t('footer.home')}</a></li>
                <li><a href={getLocalizedPath("/features", currentLang)} className="nav-link" aria-label={t('footer.featuresLabel')}>{t('footer.features')}</a></li>
                <li><a href={getLocalizedPath("/biology", currentLang)} className="nav-link" aria-label={t('footer.biologyLabel')}>{t('footer.biology')}</a></li>
                <li><a href={getLocalizedPath("/chemistry", currentLang)} className="nav-link" aria-label={t('footer.chemistryLabel')}>{t('footer.chemistry')}</a></li>
                <li><a href={getLocalizedPath("/physics", currentLang)} className="nav-link" aria-label={t('footer.physicsLabel')}>{t('footer.physics')}</a></li>
                <li><a href={getLocalizedPath("/choose-virtual-lab", currentLang)} className="nav-link" aria-label={t('footer.chooseVirtualLabLabel')}>{t('footer.chooseVirtualLab')}</a></li>
                <li><a href={getLocalizedPath("/send", currentLang)} className="nav-link" aria-label={t('footer.sendLabel')}>{t('footer.send')}</a></li>
                <li><a href={getLocalizedPath("/educators", currentLang)} className="nav-link" aria-label={audienceCopy[currentLang].educators}>{audienceCopy[currentLang].educators}</a></li>
                {Object.entries(audienceRoutes).map(([key, route]) => (
                    <li key={key}><a href={getLocalizedPath(route, currentLang)} className="nav-link">{audiences[currentLang].shared.nav[key]}</a></li>
                ))}
                <li><a href={getLocalizedPath("/school-pricing/", currentLang)} className="nav-link">{journeys[currentLang].pricing}</a></li>
                <li><a href={getLocalizedPath("/school-trial/", currentLang)} className="nav-link">{journeys[currentLang].trial}</a></li>
                <li><a href={getLocalizedPath("/free-labs/", currentLang)} className="nav-link">{launch[currentLang].free}</a></li>
                <li><a href={getLocalizedPath("/ai-grading/", currentLang)} className="nav-link">{launch[currentLang].audit}</a></li>
                <li><a href={getLocalizedPath("/school-pricing/", currentLang) + "#early-bird"} className="nav-link">{launch[currentLang].early}</a></li>
                <li><a href={getLocalizedPath("/students", currentLang)} className="nav-link">{audienceCopy[currentLang].students}</a></li>
                <li><a href="/industrial/" className="nav-link">{audienceCopy[currentLang].industry} · SafeLab</a></li>
                <li><a href={getLocalizedPath("/bett/", currentLang)} className="nav-link">Bett 2027</a></li>
                <li><a href={getLocalizedPath("/bett-2026/", currentLang)} className="nav-link" aria-label={t('footer.bettLabel')}>{t('footer.bett')}</a></li>
                <li><a href={getLocalizedPath("/contact", currentLang)} className="nav-link" aria-label={t('footer.contactLabel')}>{t('footer.contact')}</a></li>
                <li><a href={getLocalizedPath("/blog", currentLang)} className="nav-link" aria-label={t('footer.blogLabel')}>{t('footer.blog')}</a></li>
                <li><a href={getLocalizedPath("/", currentLang) + '#practical-emails'} className="nav-link">{practicalEmails[currentLang]?.footer || practicalEmails.en.footer}</a></li>
                <li><a href={getLocalizedPath("/faq", currentLang)} className="nav-link" aria-label={t('footer.faqLabel')}>{t('footer.faq')}</a></li>
                <li><a href={getLocalizedPath("/privacy", currentLang)} className="nav-link" aria-label={t('footer.privacyLabel')}>{t('footer.privacy')}</a></li>
                <li><a href={getLocalizedPath("/data-security", currentLang)} className="nav-link" aria-label="Data Security">Data Security</a></li>
            </ul>
            
            {/* Social Media Icons */}
            <div className="social-icons">
                <a href="https://bsky.app/profile/whimsylabs.bsky.social" target="_blank" rel="noopener noreferrer" aria-label={t('footer.blueskyLabel')}>
                    <img src="/images/blueskylogosmall.png" alt={t('footer.blueskyAlt')} className="social-icon"/>
                </a>
                <a href="https://www.youtube.com/@whimsylabs" target="_blank" rel="noopener noreferrer" aria-label={t('footer.youtubeLabel')}>
                    <img src="/images/youtube-iconsmalll.png" alt={t('footer.youtubeAlt')} className="social-icon"/>
                </a>
            </div>
        </footer>
    );
};

export default withTranslation(Footer);
