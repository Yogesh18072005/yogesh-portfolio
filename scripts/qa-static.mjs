import fs from "node:fs";
const css = fs.readFileSync("app/globals.css", "utf8");
const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
const banned = ["three", "@react-three/fiber", "@react-three/drei", "framer-motion", "gsap", "lenis"];
const sourcePaths = ["app", "components"];
const source = sourcePaths.map(path => fs.readdirSync(path, { recursive: true })
  .filter(name => /\.(tsx?|jsx?)$/.test(name))
  .map(name => fs.readFileSync(path + "/" + name, "utf8")).join("\n")).join("\n");
const report = {
  importantRules: (css.match(/!important/gi) || []).length,
  infiniteAnimationDeclarations: (css.match(/animation\s*:[^;]*infinite/gi) || []).length,
  blurFunctions: (css.match(/blur\s*\(/gi) || []).length,
  backdropFilterDeclarations: (css.match(/backdrop-filter\s*:/gi) || []).length,
  forbiddenDependencies: banned.filter(name => pkg.dependencies?.[name] || pkg.devDependencies?.[name]),
  forbiddenImports: banned.filter(name => source.includes("from \"" + name) || source.includes("from '" + name))
};
console.log(JSON.stringify(report, null, 2));
if (report.importantRules || report.infiniteAnimationDeclarations || report.blurFunctions || report.backdropFilterDeclarations > 1 || report.forbiddenDependencies.length || report.forbiddenImports.length) process.exitCode = 1;
