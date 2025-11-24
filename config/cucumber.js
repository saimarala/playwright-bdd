module.exports = {
  default: {
    require: ["src/test/steps/*.ts", "src/test/support/*.ts"],
    requireModule: ["ts-node/register"],
    paths: ["src/test/features/*.feature"],
    publishQuiet: true,
    format: ["progress"]
  }
};