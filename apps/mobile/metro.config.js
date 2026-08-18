const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Set the project root to this app directory, NOT the monorepo root
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Tell Metro to watch the monorepo but resolve from THIS project
config.projectRoot = projectRoot;
config.watchFolders = [workspaceRoot];

// Node modules resolution order: local first, then workspace
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Disable looking in parent directories for node_modules
config.resolver.disableHierarchicalLookup = false;

module.exports = config;
