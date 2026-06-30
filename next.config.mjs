/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better error detection
  reactStrictMode: true,
  
  // Compress responses
  compress: true,

  images: {
    // Keep your existing domains
    domains: ['googleusercontent.com','istockphoto.com', 'lh3.googleusercontent.com','placehold.co', 'img.youtube.com'],
    
    // Keep your existing remote patterns
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.istockphoto.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "istockphoto.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: 'http', 
        hostname: 'googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'drive.google.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      }
    ],
    
    
    // Add optimization settings
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days cache
  },

  // Headers for better caching and security
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          }
        ],
      },
      {
        // Cache static assets for 1 year
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache images for 1 year - but revalidate
        source: '/_next/image(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Public images - shorter cache with revalidation
        source: '/homepage/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
        ],
      },
      {
        // Course and product images - shorter cache
        source: '/courses/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
        ],
      },
      {
        // Cache fonts for 1 year
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Experimental features for better performance
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },

  // Webpack optimization
  webpack: (config, { dev, isServer }) => {
    // Production optimizations
    if (!dev && !isServer) {
      // Better code splitting
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          default: false,
          vendors: false,
          // Vendor chunk for node_modules
          vendor: {
            name: 'vendor',
            chunks: 'all',
            test: /node_modules/,
            priority: 20,
            // Only create vendor chunk if it's > 50kb
            minSize: 50000,
          },
          // Common chunk for code used in multiple pages
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 10,
            reuseExistingChunk: true,
            enforce: true
          },
          // Separate chunks for heavy libraries
          react: {
            name: 'react',
            test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/,
            chunks: 'all',
            priority: 30,
          },
          icons: {
            name: 'icons',
            test: /[\\/]node_modules[\\/]react-icons[\\/]/,
            chunks: 'all',
            priority: 25,
          },
        }
      };

      // Minimize bundle size
      config.optimization.minimize = true;
      
      // Use content hash for better caching
      config.optimization.moduleIds = 'deterministic';
      config.optimization.runtimeChunk = 'single';
    }

    // Ignore certain modules to reduce bundle size
    config.resolve.alias = {
      ...config.resolve.alias,
      // If you're not using Moment.js, this saves ~250kb
      'moment': 'moment/min/moment.min.js',
    };

    return config;
  },

  // Redirects (if needed)
  async redirects() {
    return [
      // Add any redirects here
    ];
  },

  // Rewrites (if needed)
  async rewrites() {
    return [
      // Add any rewrites here
    ];
  },

  // Environment variables to expose to the browser
  env: {
    // Add any public env vars here
  },

  // Output configuration
  output: 'standalone', // For better Docker support
  
  // Disable x-powered-by header
  poweredByHeader: false,

  // Generate ETags for better caching
  generateEtags: true,
};

export default nextConfig;