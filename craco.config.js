module.exports = {
  devServer: {
    setupMiddlewares: function (middlewares, devServer) {
      // logic middleware tùy chỉnh
      return middlewares;
    },
  },
};