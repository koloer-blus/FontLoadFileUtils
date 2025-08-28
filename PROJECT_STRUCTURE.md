# 项目结构说明

## 📁 版本控制文件（应该提交到 Git）

以下文件是项目的核心源代码和文档，应该被版本控制：

```
font-load-transform/
├── .gitignore                    # Git 忽略规则
├── package.json                  # 项目配置和依赖
├── font-config-generator.js      # 基础字体生成器脚本
├── advanced-font-generator.js    # 高级字体生成器脚本
├── test-all.js                   # 功能测试脚本
├── README.md                     # 项目说明文档
├── USAGE.md                      # 详细使用说明
├── PROJECT_SUMMARY.md            # 项目总结文档
└── PROJECT_STRUCTURE.md          # 项目结构说明（本文件）
```

## 🚫 被忽略的文件（不提交到 Git）

以下文件会被 `.gitignore` 自动忽略，不应该被版本控制：

### 自动生成的文件
```
fonts-config.json                 # 基础配置文件（自动生成）
fontFamilys.css                   # 基础 CSS 文件（自动生成）
advanced-fonts-config.json        # 高级配置文件（自动生成）
advanced-fontFamilys.css          # 高级 CSS 文件（自动生成）
fonts-config.d.ts                 # TypeScript 类型定义（自动生成）
fonts-config.scss                 # SCSS 变量文件（自动生成）
advanced-font-preview.html        # 字体预览页面（自动生成）
test-fonts.html                   # 测试页面（自动生成）
```

### 测试字体文件
```
demo1/                            # 测试字体目录（包含大量字体文件）
*.ttf                             # TTF 字体文件
*.otf                             # OTF 字体文件
*.woff                            # WOFF 字体文件
*.woff2                           # WOFF2 字体文件
*.eot                             # EOT 字体文件
```

### 系统生成的文件
```
.DS_Store                         # macOS 系统文件
node_modules/                     # Node.js 依赖包
*.log                             # 日志文件
.env                              # 环境配置文件
```

## 🔧 如何重新生成文件

如果删除了生成的文件，可以通过以下命令重新生成：

### 基础版本
```bash
# 扫描 demo1 目录（需要先准备字体文件）
npm run generate:demo1

# 或者自定义目录
node font-config-generator.js <目录路径>
```

### 高级版本
```bash
# 扫描 demo1 目录并生成所有文件
npm run generate:advanced:demo1

# 或者自定义目录
node advanced-font-generator.js <目录路径>
```

## 📋 项目初始化步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd font-load-transform
   ```

2. **安装依赖**（可选）
   ```bash
   npm install
   ```

3. **准备字体文件**
   - 将字体文件放在指定目录中
   - 或者创建自己的字体目录

4. **生成配置文件**
   ```bash
   npm run generate:demo1
   # 或
   npm run generate:advanced:demo1
   ```

## 🎯 为什么这样设计

### 1. 分离源代码和生成内容
- **源代码**: 脚本、配置、文档等核心文件
- **生成内容**: 通过脚本自动生成的文件

### 2. 避免版本控制大文件
- 字体文件通常很大（几MB到几十MB）
- 生成的文件会频繁变化
- 这些文件不适合版本控制

### 3. 保持仓库清洁
- 只保留必要的源代码
- 减少仓库大小
- 提高克隆和拉取速度

### 4. 支持不同环境
- 不同用户可能有不同的字体文件
- 生成的文件可能因环境而异
- 通过脚本重新生成更灵活

## 📝 注意事项

1. **字体文件**: 需要手动准备字体文件才能运行脚本
2. **生成文件**: 每次运行脚本都会重新生成，会覆盖之前的文件
3. **配置定制**: 可以修改脚本中的配置选项来满足特定需求
4. **路径问题**: 确保在正确的目录下运行脚本

## 🔄 工作流程

1. **开发阶段**: 修改脚本和文档
2. **测试阶段**: 运行脚本生成配置文件
3. **提交阶段**: 只提交源代码和文档
4. **部署阶段**: 在目标环境运行脚本生成所需文件

这样的设计确保了项目的可维护性和可扩展性，同时避免了版本控制中的常见问题。
