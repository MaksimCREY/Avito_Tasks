module.exports = {
  env: {
    node: true,
    jest: true,
    es2021: true,
  },
  extends: ['eslint:recommended', 'prettier'],
  parserOptions: {
    ecmaVersion: 2021,
  },
  ignorePatterns: ['debug-api.js', 'test-results/**'], // Игнорируем debug файл
  rules: {
    'no-console': 'warn',
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'prefer-const': 'error',
    'no-empty': ['error', { allowEmptyCatch: true }], // Разрешаем пустые catch
  },
};