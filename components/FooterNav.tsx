'use client';

import Link from 'next/link';
import { ADS_ENABLED } from '../lib/site';
import PrivacyChoicesButton from './PrivacyChoicesButton';
import { useI18n } from './I18nProvider';

/** The footer's links, in the language the visitor chose. */
export default function FooterNav() {
    const { t } = useI18n();
    return (
        <nav aria-label={t('footer.nav')}>
            <ul>
                <li><Link href="/how-to-play">{t('footer.howto')}</Link></li>
                <li><Link href="/techniques">{t('footer.techniques')}</Link></li>
                <li><Link href="/book-guide">{t('footer.bookGuide')}</Link></li>
                <li><Link href="/about">{t('footer.about')}</Link></li>
                <li><Link href="/privacy">{t('footer.privacy')}</Link></li>
                <li><Link href="/accessibility">{t('footer.accessibility')}</Link></li>
                {ADS_ENABLED && <li><PrivacyChoicesButton /></li>}
            </ul>
        </nav>
    );
}
