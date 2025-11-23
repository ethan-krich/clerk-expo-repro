module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        "babel-preset-expo",
        {
          jsxImportSource: "nativewind",
          // Use the automatic JSX runtime for React 19
          jsxRuntime: "automatic",
        },
      ],
      "nativewind/babel",
    ],
  };
};
