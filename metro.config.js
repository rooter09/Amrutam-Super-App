const path = require('path');

const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  resolver: {
    extraNodeModules: {
      '@/app': path.resolve(__dirname, 'src/app'),
      '@/core': path.resolve(__dirname, 'src/core'),
      '@/infra': path.resolve(__dirname, 'src/infrastructure'),
      '@/modules': path.resolve(__dirname, 'src/modules'),
      '@/shared': path.resolve(__dirname, 'src/shared'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
