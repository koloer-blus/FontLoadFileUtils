# 字体配置文件生成器使用说明

## 概述

本项目提供了两个字体配置文件生成器：

1. **基础版本** (`font-config-generator.js`) - 提供基本的字体配置生成功能
2. **高级版本** (`advanced-font-generator.js`) - 提供增强的字体分析和配置功能

## 基础版本功能

### 主要特性
- 扫描指定目录下的所有字体文件 (TTF, OTF, WOFF, WOFF2)
- 自动处理同名字体的优先级 (WOFF2 > WOFF > OTF > TTF)
- 支持多层级目录扫描
- 生成 JSON 配置文件和 CSS 字体声明文件
- 自动中文字符转拼音映射

### 使用方法

```bash
# 基本使用（扫描 demo1 目录）
npm run generate

# 扫描指定目录
node font-config-generator.js <目录路径>

# 自定义输出文件名
node font-config-generator.js <目录路径> <配置文件.json> <CSS文件.css>

# 预定义脚本
npm run generate:demo1
npm run test
```

### 输出文件
- `fonts-config.json` - 字体配置文件
- `fontFamilys.css` - CSS 字体声明文件

## 高级版本功能

### 主要特性
- 包含基础版本的所有功能
- 自动分析字体权重和样式
- 智能字体分类 (serif, sans-serif, monospace, display)
- 生成 TypeScript 类型定义
- 生成 SCSS 变量文件
- 生成交互式字体预览页面
- 支持自定义字体分类规则

### 使用方法

```bash
# 基本使用（扫描 demo1 目录）
npm run generate:advanced

# 扫描指定目录
node advanced-font-generator.js <目录路径>

# 自定义输出文件名
node advanced-font-generator.js <目录路径> <配置文件.json> <CSS文件.css>

# 预定义脚本
npm run generate:advanced:demo1
npm run test:advanced
```

### 输出文件
- `advanced-fonts-config.json` - 增强的字体配置文件
- `advanced-fontFamilys.css` - 分类化的 CSS 字体声明文件
- `fonts-config.d.ts` - TypeScript 类型定义文件
- `fonts-config.scss` - SCSS 变量和混入文件
- `advanced-font-preview.html` - 交互式字体预览页面

## 配置选项

### 高级版本配置

```javascript
const generator = new AdvancedFontGenerator({
    // 字体权重映射
    weightMapping: {
        'Bold': 'bold',
        'ExtraBold': '800',
        'Medium': '500',
        'Regular': 'normal',
        'Light': '300',
        'Thin': '100',
        '粗': 'bold',
        '细': '300',
        '中': 'normal'
    },
    
    // 字体样式映射
    styleMapping: {
        'Italic': 'italic',
        'Oblique': 'oblique',
        '斜': 'italic'
    },
    
    // 是否生成 TypeScript 类型定义
    generateTypes: true,
    
    // 是否生成 SCSS 变量
    generateSCSS: true,
    
    // 是否生成字体预览 HTML
    generatePreview: true,
    
    // 自定义字体分类
    fontCategories: {
        'serif': ['宋体', '楷体', '黑体', '仿宋'],
        'sans-serif': ['雅黑', '微软雅黑', '苹方'],
        'monospace': ['等宽', 'monospace', 'pixel'],
        'display': ['标题', '艺术', '手写']
    }
});
```

## 字体优先级规则

脚本会按照以下优先级处理同名字体：

1. **WOFF2** (最高优先级) - 最佳压缩比和兼容性
2. **WOFF** - 良好的压缩比和兼容性
3. **OTF** - 现代字体格式
4. **TTF** (最低优先级) - 传统字体格式

## 目录层级处理

脚本支持多层级目录扫描，字体标签会按照以下格式生成：

```
一级目录-二级目录-...-字体名
```

### 示例
- `demo1/fusion-pixel-10px-proportional-zh_hans.otf` → `demo1-fusion-pixel-10px-proportional-zh_hans`
- `demo1/converted_fonts/仓耳与墨W02.woff2` → `demo1-converted_fonts-仓耳与墨W02`

## 中文字符处理

脚本内置了中文字符到拼音的映射表，会自动将中文字符转换为英文标识符：

- `仓耳与墨` → `CangErYuMo`
- `刘欢卡通手书` → `LiuHuanKaTongShouShu`
- `庞门正道标题体免费版` → `PangMenZhengDaoBiaoTiTiMianFeiBan`

## 字体分类规则

高级版本会自动分析字体特征并进行分类：

### 分类标准
- **serif** - 衬线字体（宋体、楷体、黑体、仿宋等）
- **sans-serif** - 无衬线字体（雅黑、微软雅黑、苹方等）
- **monospace** - 等宽字体（等宽、monospace、pixel等）
- **display** - 艺术字体（标题、艺术、手写等）

### 权重分析
- **Bold/粗** → `bold`
- **ExtraBold** → `800`
- **Medium** → `500`
- **Regular/中** → `normal`
- **Light/细** → `300`
- **Thin** → `100`

### 样式分析
- **Italic/斜** → `italic`
- **Oblique** → `oblique`
- 其他 → `normal`

## 使用示例

### 1. 基础使用

```bash
# 扫描 demo1 目录
npm run generate:demo1

# 查看生成的文件
ls -la fonts-config.json fontFamilys.css
```

### 2. 高级使用

```bash
# 扫描 demo1 目录并生成所有文件
npm run generate:advanced:demo1

# 查看生成的文件
ls -la advanced-* fonts-config.*
```

### 3. 自定义配置

```bash
# 扫描指定目录，自定义输出文件名
node advanced-font-generator.js my-fonts my-config.json my-fonts.css

# 扫描多个目录
node advanced-font-generator.js fonts/
```

## 输出文件说明

### 配置文件 (JSON)
```json
{
  "fontsList": [
    {
      "label": "converted_fonts-仓耳与墨W02",
      "value": "convertedfontsCangErYuMoW02",
      "families": ["convertedfontsCangErYuMoW02"],
      "weight": "normal",
      "style": "normal",
      "category": "sans-serif",
      "display": "swap"
    }
  ],
  "totalFonts": 20,
  "generatedAt": "2024-01-01T00:00:00.000Z"
}
```

### CSS 文件
```css
/* SANS-SERIF 字体 */
@font-face {
    font-family: 'convertedfontsCangErYuMoW02';
    src: url('./demo1/converted_fonts/仓耳与墨W02.woff2') format('woff2');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
}
```

### TypeScript 类型定义
```typescript
export interface FontConfig {
    label: string;
    value: string;
    families: string[];
    weight: string;
    style: string;
    category: string;
    display: string;
}

export type FontValue = 'convertedfontsCangErYuMoW02' | '...';
export type FontCategory = 'serif' | 'sans-serif' | 'monospace' | 'display';
```

### SCSS 变量
```scss
// 字体族变量
$font-convertedfontsCangErYuMoW02: 'convertedfontsCangErYuMoW02';

// 字体分类变量
$fonts-sans-serif: ($font-convertedfontsCangErYuMoW02, ...);

// 字体混入
@mixin font-family($font) {
    font-family: $font, sans-serif;
}
```

## 注意事项

1. **文件路径**: 生成的 CSS 文件中的路径是相对于当前工作目录的相对路径
2. **权限**: 确保有足够的权限读取目标目录
3. **大文件**: 大字体文件可能需要较长的处理时间
4. **编码**: 支持 UTF-8 编码的中文字体文件名
5. **依赖**: 高级版本依赖基础版本，确保两个文件都在同一目录下

## 故障排除

### 常见问题

1. **"FontConfigGenerator is not defined"**
   - 确保 `font-config-generator.js` 和 `advanced-font-generator.js` 在同一目录下

2. **字体文件未找到**
   - 检查目录路径是否正确
   - 确认字体文件扩展名是否支持

3. **CSS 路径错误**
   - 在项目根目录下运行脚本
   - 检查相对路径是否正确

4. **中文字符显示异常**
   - 确保系统支持 UTF-8 编码
   - 检查字体文件名是否包含特殊字符

## 扩展和定制

### 添加新的字体格式支持
```javascript
// 在 FontConfigGenerator 类中添加
this.supportedExtensions.push('.eot');
```

### 自定义字体分类规则
```javascript
const generator = new AdvancedFontGenerator({
    fontCategories: {
        'custom': ['自定义', '关键词'],
        'special': ['特殊', '字体']
    }
});
```

### 自定义权重和样式映射
```javascript
const generator = new AdvancedFontGenerator({
    weightMapping: {
        'Heavy': '900',
        'Ultra': '900'
    },
    styleMapping: {
        'Slanted': 'oblique'
    }
});
```

## 许可证

MIT License
