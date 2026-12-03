'use strict';

const fs = require('fs');
const errorOverlayMiddleware = require('react-dev-utils/errorOverlayMiddleware');
const evalSourceMapMiddleware = require('react-dev-utils/evalSourceMapMiddleware');
const noopServiceWorkerMiddleware = require('react-dev-utils/noopServiceWorkerMiddleware');
const ignoredFiles = require('react-dev-utils/ignoredFiles');
const redirectServedPath = require('react-dev-utils/redirectServedPathMiddleware');
const paths = require('./paths');
const getHttpsConfig = require('./getHttpsConfig');

const host = process.env.HOST || '0.0.0.0';

module.exports = function (proxy, allowedHost) {
  const httpsConfig = getHttpsConfig();
  const disableHostCheck =
    !proxy || process.env.DANGEROUSLY_DISABLE_HOST_CHECK === 'true';

  return {
    compress: true,
    static: {
      directory: paths.appPublic,
      publicPath: paths.publicUrlOrPath,
      watch: true,
    },
    hot: true,
    client: {
      logging: 'none',
      overlay: false,
    },
    webSocketServer: 'ws',
    devMiddleware: {
      publicPath: paths.publicUrlOrPath.slice(0, -1),
    },
    server: httpsConfig
      ? { type: 'https', options: httpsConfig }
      : 'http',
    host,
    allowedHosts: disableHostCheck ? 'all' : [allowedHost].filter(Boolean),
    historyApiFallback: {
      disableDotRule: true,
      index: paths.publicUrlOrPath,
    },
    proxy,
    watchFiles: {
      paths: paths.appPublic,
      options: {
        ignored: ignoredFiles(paths.appSrc),
      },
    },
    setupMiddlewares(middlewares, devServer) {
      middlewares.unshift({
        name: 'error-overlay',
        middleware: errorOverlayMiddleware(),
      });
      middlewares.unshift({
        name: 'eval-source-map',
        middleware: evalSourceMapMiddleware(devServer),
      });

      if (fs.existsSync(paths.proxySetup)) {
        require(paths.proxySetup)(devServer.app);
      }

      middlewares.push({
        name: 'redirect-served-path',
        middleware: redirectServedPath(paths.publicUrlOrPath),
      });
      middlewares.push({
        name: 'noop-service-worker',
        middleware: noopServiceWorkerMiddleware(paths.publicUrlOrPath),
      });

      return middlewares;
    },
  };
};
