import type {Config} from 'jest';

const config: Config = {
  preset: 'react-native',
  moduleNameMapper: {
    '^@/app/(.*)$': '<rootDir>/src/app/$1',
    '^@/core/(.*)$': '<rootDir>/src/core/$1',
    '^@/infra/(.*)$': '<rootDir>/src/infrastructure/$1',
    '^@/modules/(.*)$': '<rootDir>/src/modules/$1',
    '^@/shared/(.*)$': '<rootDir>/src/shared/$1',
  },
  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
};

export default config;
