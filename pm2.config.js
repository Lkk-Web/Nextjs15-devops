module.exports = {
  apps: [
    {
      name: "nextjs-devops",
      script: "npm",
      args: "start",
      cwd: "./",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 30002,
        NEXT_PUBLIC_BASE_PATH: "/nextjs",
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 30002,
        NEXT_PUBLIC_BASE_PATH: "/nextjs",
      },
    },
  ],
};
