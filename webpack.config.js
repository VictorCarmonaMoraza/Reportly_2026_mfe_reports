const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const shareAll = require('@angular-architects/module-federation/webpack').shareAll;

module.exports = withModuleFederationPlugin(
  {
    name: 'reports',

    filename: 'remoteEntry.js',

    exposes: {
      './Module': './src/app/remote-entry/entry.module.ts'
    },

    shared: {
      ...shareAll({
        singleton: true,
        strictVersion: true,
        requiredVersion: 'auto',
      }),
    },
  }
);
