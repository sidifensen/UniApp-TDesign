const path = require('path');
const fs = require('fs');
const { writeFileSync, readFileSync, execCommand } = require('t-comm');


function copyDist({
  source,
  target,
  packageJson,
  readme,
  uniModulesPackageJson
}) {
  if (!fs.existsSync(source)) {
    console.warn(`[init] 跳过同步：找不到源码目录 ${source}`);
    console.warn('[init] 如果你需要同步构建产物，请先把 tdesign-miniprogram 仓库放到约定位置，或设置 TDESIGN_MINIPROGRAM_DIR 环境变量。');
    return;
  }

  if (!fs.existsSync(packageJson)) {
    console.warn(`[init] 跳过同步：找不到 package.json ${packageJson}`);
    return;
  }

  if (!fs.existsSync(readme)) {
    console.warn(`[init] 跳过同步：找不到 README ${readme}`);
    return;
  }

  execCommand(`rm -rf ${target}/* && mkdir -p ${target} && cp -r ${source}/* ${target}`);

  const pkg = readFileSync(uniModulesPackageJson, true)
  const newPkg = readFileSync(packageJson, true)
  pkg.version = newPkg.version
  
  writeFileSync(path.resolve(target, '../', './package.json'), pkg, true)
  writeFileSync(path.resolve(target, '../', './readme.md'), readFileSync(readme))
}

module.exports = {
  copyDist,
}
