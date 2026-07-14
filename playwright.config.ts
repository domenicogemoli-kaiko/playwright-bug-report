import { defineConfig, devices } from '@playwright/test';

function getEnvProjects(environment: string) {
  const baseURL = `https://${environment}.example.com`;
  return [
      {
        name: `${environment}-setup`,
        testDir: './fixtures',
        testMatch: /setup\.ts$/,
        use: {
          ...devices['Desktop Chrome'],
          baseURL,
        },
      },
      {
        name: environment,
        testDir: './tests',
        dependencies: [`${environment}-setup`],
        use: {
          ...devices['Desktop Chrome'],
          baseURL,
        },
      },
    ]
}

const projects = [
  ...getEnvProjects('dev'),
  ...getEnvProjects('staging'),
  ...getEnvProjects('production')
]

console.info(projects.map(p => p.name));

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  reporter: 'dot',
  use: {
    trace: 'on-first-retry',
  },
  projects
});
