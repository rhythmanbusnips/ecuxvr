// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    reporters: [['github-actions', { silent: false }], 'default'],
    testEnvironment: 'node',
    testTimeout: 15000,
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
    },
    transform: {
        '^.+\\.(t|j)sx?$': '@swc/jest',
    },
}
