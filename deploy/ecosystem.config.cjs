module.exports = {
  apps: [
    {
      name: "sm-technologies",
      cwd: "/var/www/sm-technologies",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3010",
      env: {
        NODE_ENV: "production",
        PORT: "3010",
      },
    },
  ],
};
