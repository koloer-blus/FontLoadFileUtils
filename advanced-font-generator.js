const fs = require('fs');
const path = require('path');

// 导入基础字体生成器类
const FontConfigGenerator = require('./font-config-generator');

class AdvancedFontGenerator extends FontConfigGenerator {
    constructor(options = {}) {
        super();
        this.options = {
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
            },
            ...options
        };
    }

    // 分析字体权重
    analyzeFontWeight(filename) {
        const lowerFilename = filename.toLowerCase();
        
        for (const [key, weight] of Object.entries(this.options.weightMapping)) {
            if (lowerFilename.includes(key.toLowerCase())) {
                return weight;
            }
        }
        
        return 'normal';
    }

    // 分析字体样式
    analyzeFontStyle(filename) {
        const lowerFilename = filename.toLowerCase();
        
        for (const [key, style] of Object.entries(this.options.styleMapping)) {
            if (lowerFilename.includes(key.toLowerCase())) {
                return style;
            }
        }
        
        return 'normal';
    }

    // 分析字体分类
    analyzeFontCategory(filename, label) {
        const text = (filename + ' ' + label).toLowerCase();
        
        for (const [category, keywords] of Object.entries(this.options.fontCategories)) {
            if (keywords.some(keyword => text.includes(keyword.toLowerCase()))) {
                return category;
            }
        }
        
        return 'sans-serif';
    }

    // 重写创建字体配置方法
    createFontConfig(filePath, basePath, filename, ext) {
        const config = super.createFontConfig(filePath, basePath, filename, ext);
        
        // 添加高级属性
        config.weight = this.analyzeFontWeight(filename);
        config.style = this.analyzeFontStyle(filename);
        config.category = this.analyzeFontCategory(filename, config.label);
        config.display = 'swap';
        
        return config;
    }

    // 生成高级 CSS
    generateAdvancedCSS() {
        let css = '/* 高级字体配置 CSS 文件 */\n\n';
        
        // 按分类分组
        const categorizedFonts = {};
        this.fontsList.forEach(font => {
            if (!categorizedFonts[font.category]) {
                categorizedFonts[font.category] = [];
            }
            categorizedFonts[font.category].push(font);
        });
        
        // 生成分类注释和字体声明
        for (const [category, fonts] of Object.entries(categorizedFonts)) {
            css += `/* ${category.toUpperCase()} 字体 */\n`;
            
            fonts.forEach(font => {
                css += `@font-face {\n`;
                css += `    font-family: '${font.value}';\n`;
                css += `    src: url('./${font.filePath}') format('${this.getFormatFromExtension(font.extension)}');\n`;
                css += `    font-weight: ${font.weight};\n`;
                css += `    font-style: ${font.style};\n`;
                css += `    font-display: ${font.display};\n`;
                css += `}\n\n`;
            });
        }
        
        return css;
    }

    // 生成 TypeScript 类型定义
    generateTypeScriptTypes() {
        let types = `// 字体配置类型定义
export interface FontConfig {
    label: string;
    value: string;
    families: string[];
    weight: string;
    style: string;
    category: string;
    display: string;
}

export interface FontsConfig {
    fontsList: FontConfig[];
    totalFonts: number;
    generatedAt: string;
}

// 字体值联合类型
export type FontValue = ${this.fontsList.map(font => `'${font.value}'`).join(' | ')};

// 字体分类联合类型
export type FontCategory = ${[...new Set(this.fontsList.map(font => font.category))].map(cat => `'${cat}'`).join(' | ')};

// 字体配置常量
export const FONTS_CONFIG: FontsConfig = ${JSON.stringify({
            fontsList: this.fontsList,
            totalFonts: this.fontsList.length,
            generatedAt: new Date().toISOString()
        }, null, 2)};

export default FONTS_CONFIG;
`;
        
        return types;
    }

    // 生成 SCSS 变量
    generateSCSSVariables() {
        let scss = `// 字体配置 SCSS 变量
// 自动生成于: ${new Date().toISOString()}

// 字体族变量
${this.fontsList.map(font => `$font-${font.value}: '${font.value}';`).join('\n')}

// 字体分类变量
${[...new Set(this.fontsList.map(font => font.category))].map(category => {
            const fonts = this.fontsList.filter(font => font.category === category);
            return `$fonts-${category}: (${fonts.map(font => `$font-${font.value}`).join(', ')});`;
        }).join('\n')}

// 字体权重变量
${[...new Set(this.fontsList.map(font => font.weight))].map(weight => `$font-weight-${weight}: ${weight};`).join('\n')}

// 字体样式变量
${[...new Set(this.fontsList.map(font => font.style))].map(style => `$font-style-${style}: ${style};`).join('\n')}

// 字体混入
@mixin font-family($font) {
    font-family: $font, sans-serif;
}

// 字体分类混入（需要根据具体分类使用）
@mixin font-category-serif {
    font-family: map-get($fonts-serif, 1), serif;
}

@mixin font-category-sans-serif {
    font-family: map-get($fonts-sans-serif, 1), sans-serif;
}

@mixin font-category-monospace {
    font-family: map-get($fonts-monospace, 1), monospace;
}

@mixin font-category-display {
    font-family: map-get($fonts-display, 1), sans-serif;
}

// 字体类生成
${this.fontsList.map(font => `
.font-${font.value} {
    @include font-family($font-${font.value});
    font-weight: $font-weight-${font.weight};
    font-style: $font-style-${font.style};
}`).join('\n')}
`;
        
        return scss;
    }

    // 生成字体预览 HTML
    generatePreviewHTML() {
        let html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>高级字体预览</title>
    <link rel="stylesheet" href="advanced-fontFamilys.css">
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 1400px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { text-align: center; color: #333; margin-bottom: 30px; }
        .category { margin-bottom: 40px; }
        .category-title { font-size: 24px; color: #0066cc; border-bottom: 2px solid #0066cc; padding-bottom: 10px; margin-bottom: 20px; }
        .font-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 20px; }
        .font-item { border: 1px solid #ddd; border-radius: 5px; padding: 15px; background: #fafafa; }
        .font-name { font-size: 16px; font-weight: bold; margin-bottom: 10px; color: #666; }
        .font-sample { font-size: 20px; line-height: 1.4; margin-bottom: 10px; }
        .font-meta { font-size: 11px; color: #999; font-family: monospace; }
        .stats { background: #e8f4fd; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
        .filter-controls { margin-bottom: 20px; text-align: center; }
        .filter-btn { margin: 5px; padding: 8px 16px; border: 1px solid #ddd; background: white; cursor: pointer; border-radius: 4px; }
        .filter-btn.active { background: #0066cc; color: white; border-color: #0066cc; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎨 高级字体预览</h1>
        
        <div class="stats">
            <h3>📊 字体统计</h3>
            <p><strong>总字体数量:</strong> <span id="totalFonts">${this.fontsList.length}</span></p>
            <p><strong>字体分类:</strong> <span id="categories">${[...new Set(this.fontsList.map(font => font.category))].join(', ')}</span></p>
            <p><strong>生成时间:</strong> <span id="generatedAt">${new Date().toISOString()}</span></p>
        </div>
        
        <div class="filter-controls">
            <button class="filter-btn active" data-category="all">全部字体</button>
            ${[...new Set(this.fontsList.map(font => font.category))].map(category => 
                `<button class="filter-btn" data-category="${category}">${category}</button>`
            ).join('')}
        </div>
        
        <div id="fontCategories">
            <!-- 字体分类将通过 JavaScript 动态生成 -->
        </div>
    </div>

    <script>
        const fontsData = ${JSON.stringify(this.fontsList)};
        
        function renderFonts(category = 'all') {
            const container = document.getElementById('fontCategories');
            container.innerHTML = '';
            
            const filteredFonts = category === 'all' ? fontsData : fontsData.filter(font => font.category === category);
            
            // 按分类分组
            const categorized = {};
            filteredFonts.forEach(font => {
                if (!categorized[font.category]) {
                    categorized[font.category] = [];
                }
                categorized[font.category].push(font);
            });
            
            // 渲染分类
            Object.entries(categorized).forEach(([cat, fonts]) => {
                const categoryDiv = document.createElement('div');
                categoryDiv.className = 'category';
                
                categoryDiv.innerHTML = \`
                    <div class="category-title">\${cat.toUpperCase()} (\${fonts.length})</div>
                    <div class="font-grid">
                        \${fonts.map(font => \`
                            <div class="font-item">
                                <div class="font-name">\${font.label}</div>
                                <div class="font-sample" style="font-family: '\${font.value}'; font-weight: \${font.weight}; font-style: \${font.style};">
                                    这是一段测试文字，用来展示字体效果。The quick brown fox jumps over the lazy dog. 1234567890
                                </div>
                                <div class="font-meta">
                                    <strong>字体族:</strong> \${font.value}<br>
                                    <strong>权重:</strong> \${font.weight}<br>
                                    <strong>样式:</strong> \${font.style}<br>
                                    <strong>分类:</strong> \${font.category}
                                </div>
                            </div>
                        \`).join('')}
                    </div>
                \`;
                
                container.appendChild(categoryDiv);
            });
        }
        
        // 初始化
        renderFonts();
        
        // 绑定筛选按钮事件
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                renderFonts(e.target.dataset.category);
            });
        });
    </script>
</body>
</html>`;
        
        return html;
    }

    // 重写主执行方法
    generate(directory, configOutput = 'fonts-config.json', cssOutput = 'advanced-fontFamilys.css') {
        console.log(`🔍 开始高级扫描目录: ${directory}`);
        
        if (!fs.existsSync(directory)) {
            console.error(`❌ 目录不存在: ${directory}`);
            return;
        }

        // 扫描字体文件
        this.scanFonts(directory);
        
        console.log(`📊 扫描完成，共找到 ${this.fontsList.length} 个字体文件`);
        
        // 按优先级和分类排序
        this.fontsList.sort((a, b) => {
            const priorityDiff = this.getExtensionPriority(b.extension) - this.getExtensionPriority(a.extension);
            if (priorityDiff !== 0) return priorityDiff;
            
            const categoryDiff = a.category.localeCompare(b.category);
            if (categoryDiff !== 0) return categoryDiff;
            
            return a.label.localeCompare(b.label);
        });
        
        // 生成基础配置文件
        this.generateConfigFile(configOutput);
        
        // 生成高级 CSS 文件
        fs.writeFileSync(cssOutput, this.generateAdvancedCSS(), 'utf8');
        console.log(`✅ 高级 CSS 文件已生成: ${cssOutput}`);
        
        // 生成 TypeScript 类型定义
        if (this.options.generateTypes) {
            const typesOutput = 'fonts-config.d.ts';
            fs.writeFileSync(typesOutput, this.generateTypeScriptTypes(), 'utf8');
            console.log(`✅ TypeScript 类型定义已生成: ${typesOutput}`);
        }
        
        // 生成 SCSS 变量
        if (this.options.generateSCSS) {
            const scssOutput = 'fonts-config.scss';
            fs.writeFileSync(scssOutput, this.generateSCSSVariables(), 'utf8');
            console.log(`✅ SCSS 变量文件已生成: ${scssOutput}`);
        }
        
        // 生成预览 HTML
        if (this.options.generatePreview) {
            const previewOutput = 'advanced-font-preview.html';
            fs.writeFileSync(previewOutput, this.generatePreviewHTML(), 'utf8');
            console.log(`✅ 字体预览页面已生成: ${previewOutput}`);
        }
        
        // 显示扫描结果
        console.log('\n📋 扫描到的字体文件:');
        this.fontsList.forEach((font, index) => {
            console.log(`${index + 1}. ${font.label} (${font.extension}) -> ${font.value} [${font.category}]`);
        });
    }
}

// 命令行接口
if (require.main === module) {
    const args = process.argv.slice(2);
    const directory = args[0] || 'demo1';
    const configOutput = args[1] || 'advanced-fonts-config.json';
    const cssOutput = args[2] || 'advanced-fontFamilys.css';
    
    const generator = new AdvancedFontGenerator({
        generateTypes: true,
        generateSCSS: true,
        generatePreview: true
    });
    
    generator.generate(directory, configOutput, cssOutput);
}

module.exports = AdvancedFontGenerator;
