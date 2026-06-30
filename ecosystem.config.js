// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'myWebsite',
    script: 'node_modules/next/dist/bin/next',
    args: 'start',
    instances: 'max', // Use all available CPU cores
    exec_mode: 'cluster', // Enable clustering
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    max_memory_restart: '1G',
    // Restart if memory usage exceeds 1GB
    watch: false,
    // Don't watch files in production
    autorestart: true,
    // Auto restart if app crashes
    max_restarts: 10,
    min_uptime: '10s',
    // App must run for 10s to be considered started
    
    // Graceful shutdown
    kill_timeout: 5000,
    listen_timeout: 3000,
    
    // Environment specific configurations
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    env_development: {
      NODE_ENV: 'development',
      PORT: 3000,
      watch: true,
      ignore_watch: ['node_modules', '.next', '.git', 'logs']
    }
  }]
};