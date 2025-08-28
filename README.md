# 字体配置文件自动生成器

这是一个自动生成字体配置文件的 Node.js 脚本，可以扫描指定目录下的所有字体文件，并生成相应的配置文件和 CSS 文件。

## 功能特性

1. **多格式支持**: 支持 TTF、OTF、WOFF、WOFF2 格式的字体文件
2. **优先级处理**: 同名字体优先使用 WOFF2 > WOFF > OTF > TTF 格式
3. **多层级扫描**: 支持递归扫描子目录，自动生成层级化的字体标签
4. **自动命名**: 基于文件名自动生成英文标识符和字体族名
5. **配置文件生成**: 生成 JSON 格式的字体列表配置
6. **CSS 文件生成**: 生成包含所有字体的 CSS @font-face 声明

## 安装和使用

### 1. 安装依赖

```bash
npm install
```

### 2. 基本使用

```bash
# 扫描 demo1 目录（默认）
npm run generate

# 扫描指定目录
node font-config-generator.js <目录路径>

# 自定义输出文件名
node font-config-generator.js <目录路径> <配置文件.json> <CSS文件.css>
```

### 3. 预定义脚本

```bash
# 扫描 demo1 目录
npm run generate:demo1

# 测试 demo1 目录（自定义输出文件名）
npm run test
```

## 输出文件

### 1. 配置文件 (fonts-config.json)

```json
{
  "fontsList": [
    {
      "label": "converted_fonts-仓耳与墨W02",
      "value": "converted_fontsCangErYuMoW02",
      "families": ["converted_fontsCangErYuMoW02"]
    }
  ],
  "totalFonts": 1,
  "generatedAt": "2024-01-01T00:00:00.000Z"
}
```

### 2. CSS 文件 (fontFamilys.css)

```css
/* 自动生成的字体族 CSS 文件 */

@font-face {
    font-family: 'converted_fontsCangErYuMoW02';
    src: url('./demo1/converted_fonts/仓耳与墨W02.woff2') format('woff2');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
}
```

## 字体优先级

脚本会按照以下优先级处理同名字体：

1. **WOFF2** (最高优先级)
2. **WOFF**
3. **OTF**
4. **TTF** (最低优先级)

## 目录层级处理

脚本支持多层级目录扫描，字体标签会按照以下格式生成：

```
一级目录-二级目录-...-字体名
```

例如：
- `demo1/fusion-pixel-10px-proportional-zh_hans.otf` → `demo1-fusion-pixel-10px-proportional-zh_hans`
- `demo1/converted_fonts/仓耳与墨W02.woff2` → `demo1-converted_fonts-仓耳与墨W02`

## 中文字符处理

脚本内置了中文字符到拼音的映射表，会自动将中文字符转换为英文标识符：

- `仓耳与墨` → `CangErYuMo`
- `刘欢卡通手书` → `LiuHuanKaTongShouShu`

## 使用示例

### 扫描 demo1 目录

```bash
npm run generate:demo1
```

这将扫描 `demo1` 目录及其所有子目录，生成：
- `fonts-config.json` - 字体配置文件
- `fontFamilys.css` - CSS 字体声明文件

### 自定义输出

```bash
node font-config-generator.js demo1 my-fonts.json my-fonts.css
```

## 注意事项

1. 确保有足够的权限读取目标目录
2. 大字体文件可能需要较长的处理时间
3. 生成的 CSS 文件中的路径是相对于当前工作目录的相对路径
4. 建议在项目根目录下运行脚本以获得正确的相对路径

## 许可证

MIT License
