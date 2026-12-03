import CaseSensitivePathsPlugin from 'case-sensitive-paths-webpack-plugin';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  async redirects() {
    return [
      {
        source: '/Projects/zombie-jungle-survival',
        destination: '/Projects/dead-trail',
        permanent: true,
      },
    ];
  },

  webpack(config, { isServer }) {
    config.plugins.push(new CaseSensitivePathsPlugin());

    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@': path.resolve(__dirname),
      '@config': path.resolve(__dirname, 'src/config'),
    };

    config.resolve.extensions = ['.js', '.jsx', '.ts', '.tsx', ...(config.resolve.extensions || [])];

    return config;
  },
};
