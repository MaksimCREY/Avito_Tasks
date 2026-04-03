module.exports = {
  testEnvironment: 'node',
  testTimeout: 30000,
  verbose: true,
  collectCoverage: false,
  reporters: [
    'default',
    [
      'jest-allure',
      {
        outputDir: 'allure-results',
        cleanOutput: true,
      },
    ],
  ],
};
