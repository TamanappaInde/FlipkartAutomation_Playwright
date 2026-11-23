import dotenv from 'dotenv';

dotenv.config()

export const env = {
    baseUrl: process.env.BASE_URL || 'https://wwww.flipkart.com',
    browser: process.env.BROWSER || 'chromium',
    headless: process.env.HEADLESS !== 'false',
    slowMo: Number(process.env.SLOW_MO || 0),
    actionTimeout: Number(process.env.ACTION_TIMEOUT || 15000),
    navigationTimeout: Number(process.env.NAVGIATION_TIMEOUT || 30000)

};
