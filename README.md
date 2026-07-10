# UniApp-TDesign

基于 TDesign 官方模板整理的 UniApp 全栈项目模板，包含后台管理端、用户端和 UniCloud 云开发目录。

## 目录结构

```text
UniApp-TDesign/
├── admin/       # TDesign Vue Next Starter 后台管理端
├── user/        # TDesign UniApp Vue 3 启动模板
├── uniCloud/    # UniCloud 云函数与数据库
├── AGENTS.md    # 项目开发规范
└── mcp.json     # TDesign MCP 配置
```

## 管理端

```powershell
cd admin
npm install
npm run dev
```

构建管理端：

```powershell
npm run build
```

## 用户端

用户端采用 HBuilderX 项目结构，可直接使用 HBuilderX 打开 `user` 目录运行，也可以执行项目中已有的 npm 脚本。

```powershell
cd user
npm install
npm run init
```

## UniCloud

`uniCloud` 目录预留了空的 `cloudfunctions` 和 `database` 文件夹。请在 HBuilderX 中为项目关联对应的 UniCloud 服务空间后，再添加、上传或运行云函数与数据库定义。

## TDesign MCP

根目录 `mcp.json` 已配置 TDesign MCP Server：

```text
npx -y tdesign-mcp-server@latest
```

支持项目级 MCP 配置的工具可直接读取该文件；Codex 的全局配置仍由用户目录下的 `config.toml` 管理。
