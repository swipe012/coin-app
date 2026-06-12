module.exports = {
  apps: [
    {
      name: "ai-trader",
      script: "node_modules/next/dist/bin/next",
      args: "dev",
      cwd: "C:/Users/pc/coin-app",
      interpreter: "node",
      windowsHide: true,
      watch: false,
      autorestart: true,
      restart_delay: 5000,
      env: {
        NODE_ENV: "development",
      },
    },
  ],
};