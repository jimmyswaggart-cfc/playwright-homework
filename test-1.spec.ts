import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dpetlin%26oq%3Dpetlin%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDUyOTlqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DbGaQauHdCcKqhbIP5da2mQ4&q=EgRazGKjGOzMwdQGIjCAU5Zst9ahuqeTzHyJu7a23upGNEPxhoLnIHr6UD_ivE9Ryhd737mmKnkHRTIKv8YyAVJaAUM');
});