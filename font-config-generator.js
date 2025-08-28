const fs = require('fs');
const path = require('path');

class FontConfigGenerator {
    constructor() {
        this.supportedExtensions = ['.ttf', '.otf', '.woff', '.woff2'];
        this.fontsList = [];
        this.fontFamilies = [];
    }

    // 扫描目录下的所有字体文件
    scanFonts(directory, basePath = '') {
        const items = fs.readdirSync(directory);
        
        for (const item of items) {
            const fullPath = path.join(directory, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                // 递归扫描子目录
                const newBasePath = basePath ? `${basePath}-${item}` : item;
                this.scanFonts(fullPath, newBasePath);
            } else if (this.isFontFile(item)) {
                // 处理字体文件
                this.processFontFile(fullPath, basePath, item);
            }
        }
    }

    // 判断是否为字体文件
    isFontFile(filename) {
        const ext = path.extname(filename).toLowerCase();
        return this.supportedExtensions.includes(ext);
    }

    // 处理字体文件
    processFontFile(filePath, basePath, filename) {
        const ext = path.extname(filename).toLowerCase();
        const nameWithoutExt = path.basename(filename, ext);
        
        // 检查是否已存在同名字体（优先使用 woff/woff2）
        const existingIndex = this.fontsList.findIndex(font => 
            font.originalName === nameWithoutExt
        );

        if (existingIndex !== -1) {
            // 如果已存在，检查优先级
            const existingFont = this.fontsList[existingIndex];
            const existingPriority = this.getExtensionPriority(existingFont.extension);
            const currentPriority = this.getExtensionPriority(ext);
            
            if (currentPriority > existingPriority) {
                // 当前字体优先级更高，替换
                this.fontsList[existingIndex] = this.createFontConfig(filePath, basePath, filename, ext);
            }
        } else {
            // 新增字体
            this.fontsList.push(this.createFontConfig(filePath, basePath, filename, ext));
        }
    }

    // 获取扩展名优先级（woff2 > woff > otf > ttf）
    getExtensionPriority(ext) {
        const priorities = {
            '.woff2': 4,
            '.woff': 3,
            '.otf': 2,
            '.ttf': 1
        };
        return priorities[ext.toLowerCase()] || 0;
    }

    // 创建字体配置
    createFontConfig(filePath, basePath, filename, ext) {
        const nameWithoutExt = path.basename(filename, ext);
        const relativePath = path.relative(process.cwd(), filePath).replace(/\\/g, '/');
        
        // 生成字体标签（包含目录层级信息）
        let label = nameWithoutExt;
        if (basePath) {
            label = `${basePath}-${nameWithoutExt}`;
        }
        
        // 生成字体值（英文标识符）
        const value = this.generateFontValue(label);
        
        // 生成字体族名
        const families = [value];
        
        return {
            label,
            value,
            families,
            extension: ext,
            originalName: nameWithoutExt,
            filePath: relativePath,
            basePath
        };
    }

    // 生成字体值（保持原始格式，只移除特殊字符）
    generateFontValue(label) {
        // 移除特殊字符，但保留中文字符和基本标点
        return label
            .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\-_]/g, '') // 保留中文字符、英文字母、数字、连字符和下划线
            .replace(/\s+/g, ''); // 移除所有空格
    }

    // 生成字体列表配置
    generateFontsList() {
        return this.fontsList.map(font => ({
            label: font.label,
            value: font.value,
            families: font.families
        }));
    }

    // 生成 CSS 文件内容
    generateCSS() {
        let css = '/* 自动生成的字体族 CSS 文件 */\n\n';
        
        for (const font of this.fontsList) {
            const relativePath = font.filePath;
            css += `@font-face {\n`;
            css += `    font-family: '${font.value}';\n`;
            css += `    src: url('./${relativePath}') format('${this.getFormatFromExtension(font.extension)}');\n`;
            css += `    font-weight: normal;\n`;
            css += `    font-style: normal;\n`;
            css += `    font-display: swap;\n`;
            css += `}\n\n`;
        }
        
        return css;
    }

    // 根据扩展名获取格式
    getFormatFromExtension(ext) {
        const formatMap = {
            '.woff2': 'woff2',
            '.woff': 'woff',
            '.otf': 'opentype',
            '.ttf': 'truetype'
        };
        return formatMap[ext.toLowerCase()] || 'truetype';
    }

    // 生成配置文件
    generateConfigFile(outputPath = 'fonts-config.json') {
        const config = {
            fontsList: this.generateFontsList(),
            totalFonts: this.fontsList.length,
            generatedAt: new Date().toISOString()
        };
        
        fs.writeFileSync(outputPath, JSON.stringify(config, null, 2), 'utf8');
        console.log(`✅ 配置文件已生成: ${outputPath}`);
    }

    // 生成 CSS 文件
    generateCSSFile(outputPath = 'fontFamilys.css') {
        const css = this.generateCSS();
        fs.writeFileSync(outputPath, css, 'utf8');
        console.log(`✅ CSS 文件已生成: ${outputPath}`);
    }

    // 主执行方法
    generate(directory, configOutput = 'fonts-config.json', cssOutput = 'fontFamilys.css') {
        console.log(`🔍 开始扫描目录: ${directory}`);
        
        if (!fs.existsSync(directory)) {
            console.error(`❌ 目录不存在: ${directory}`);
            return;
        }

        // 扫描字体文件
        this.scanFonts(directory);
        
        console.log(`📊 扫描完成，共找到 ${this.fontsList.length} 个字体文件`);
        
        // 按优先级排序
        this.fontsList.sort((a, b) => {
            const priorityDiff = this.getExtensionPriority(b.extension) - this.getExtensionPriority(a.extension);
            if (priorityDiff !== 0) return priorityDiff;
            return a.label.localeCompare(b.label);
        });
        
        // 生成文件
        this.generateConfigFile(configOutput);
        this.generateCSSFile(cssOutput);
        
        // 显示扫描结果
        console.log('\n📋 扫描到的字体文件:');
        this.fontsList.forEach((font, index) => {
            console.log(`${index + 1}. ${font.label} (${font.extension}) -> ${font.value}`);
        });
    }
}

// 命令行接口
if (require.main === module) {
    const args = process.argv.slice(2);
    const directory = args[0] || 'demo1';
    const configOutput = args[1] || 'fonts-config.json';
    const cssOutput = args[2] || 'fontFamilys.css';
    
    const generator = new FontConfigGenerator();
    generator.generate(directory, configOutput, cssOutput);
}

module.exports = FontConfigGenerator;
