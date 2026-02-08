/** @type {import('postcss-load-config').Config} */
import path from "path";

const config = {
  plugins: {
    autoprefixer: {},
    "postcss-import": {
      resolve: (id, basedir) => {
        if (id.startsWith("@postcss/")) {
          return path.resolve("app/postcss", id.replace("@postcss/", ""));
        }
        if (id.startsWith("@styles/")) {
          return path.resolve("styles", id.replace("@styles/", ""));
        }
        if (id.startsWith("@")) {
          return path.resolve("app/postcss", id.slice(1));
        }
        return path.resolve(basedir, id);
      },
    },
    "postcss-mixins": {},
    "postcss-media-minmax": {},
    "postcss-nested": {},
    "postcss-preset-env": {
      stage: 0,
      clamp: false,
      "logical-properties-and-values": false,
      features: {
        "nesting-rules": true,
      },
      autoprefixer: { grid: false },
    },
  },
};

export default config;
