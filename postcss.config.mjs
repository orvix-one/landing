/** @type {import('postcss-load-config').Config} */
import path from "path";

const config = {
  plugins: {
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
    "postcss-media-minmax": {},
    "postcss-nested": {},
    "postcss-preset-env": {
      stage: 3,
      features: {
        "nesting-rules": false,
        "custom-properties": false,
        "color-functional-notation": false,
      },
      autoprefixer: { grid: false },
    },
  },
};

export default config;
