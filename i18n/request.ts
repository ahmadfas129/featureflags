import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;

    if (!locale || !['en', 'es', 'fr', 'de', 'ar', 'zh', 'ja', 'ko', 'hi', 'ur', 'pt', 'ru', 'it', 'tr', 'id', 'th', 'vi', 'bn', 'fa', 'ms'].includes(locale)) {
        locale = 'en';
    }

    return {
        locale,
        messages: (await import(`../messages/${locale}.json`)).default
    };
});
