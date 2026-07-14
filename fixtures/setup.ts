import test from '@playwright/test';

test('Project setup', async ({ page }, testInfo) => {
  console.info(`Setting up project: ${testInfo.project.name}`);
});
