const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "https://script.google.com",
      changeOrigin: true,
      pathRewrite: {
        "^/api": "/macros/s/AKfycbwcCpbVNTrTKhUrvci-Ee1Zaz5hQNDjZv3uz8_oU2rJLTVNlf8txewT7YX_H1ndOzPm/exec",
      },
    })
  );
};
