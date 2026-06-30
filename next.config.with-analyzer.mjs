import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

// Import your existing config
import baseConfig from './next.config.mjs';

// Wrap and export
export default withBundleAnalyzer(baseConfig);