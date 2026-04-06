module.exports = {
  apps: [{
    name: 'rasheqa',
    script: '.next/standalone/server.js',
    cwd: '/var/www/rasheqa/.next/standalone',  // Changed to run from standalone directory
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: 3001,
      HOSTNAME: '0.0.0.0'
    },
    env_file: '.env',
    error_file: '/root/.pm2/logs/rasheqa-error.log',
    out_file: '/root/.pm2/logs/rasheqa-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M'
  }]
};
