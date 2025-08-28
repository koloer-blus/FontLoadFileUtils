#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧪 字体配置生成器测试脚本');
console.log('=====================================\n');

// 测试基础版本
console.log('1️⃣ 测试基础版本...');
try {
    const FontConfigGenerator = require('./font-config-generator');
    const basicGenerator = new FontConfigGenerator();
    
    // 模拟扫描
    basicGenerator.fontsList = [
        {
            label: '测试字体',
            value: 'TestFont',
            families: ['TestFont'],
            extension: '.woff2',
            filePath: 'test/test-font.woff2'
        }
    ];
    
    const config = basicGenerator.generateFontsList();
    const css = basicGenerator.generateCSS();
    
    console.log('✅ 基础版本测试通过');
    console.log(`   - 配置生成: ${config.length} 个字体`);
    console.log(`   - CSS 生成: ${css.length} 字符`);
} catch (error) {
    console.log('❌ 基础版本测试失败:', error.message);
}

// 测试高级版本
console.log('\n2️⃣ 测试高级版本...');
try {
    const AdvancedFontGenerator = require('./advanced-font-generator');
    const advancedGenerator = new AdvancedFontGenerator();
    
    // 模拟扫描
    advancedGenerator.fontsList = [
        {
            label: '测试字体',
            value: 'TestFont',
            families: ['TestFont'],
            extension: '.woff2',
            filePath: 'test/test-font.woff2',
            weight: 'normal',
            style: 'normal',
            category: 'sans-serif',
            display: 'swap'
        }
    ];
    
    const config = advancedGenerator.generateFontsList();
    const css = advancedGenerator.generateAdvancedCSS();
    const types = advancedGenerator.generateTypeScriptTypes();
    const scss = advancedGenerator.generateSCSSVariables();
    
    console.log('✅ 高级版本测试通过');
    console.log(`   - 配置生成: ${config.length} 个字体`);
    console.log(`   - CSS 生成: ${css.length} 字符`);
    console.log(`   - TypeScript 生成: ${types.length} 字符`);
    console.log(`   - SCSS 生成: ${scss.length} 字符`);
} catch (error) {
    console.log('❌ 高级版本测试失败:', error.message);
}

// 检查生成的文件
console.log('\n3️⃣ 检查生成的文件...');
const filesToCheck = [
    'fonts-config.json',
    'fontFamilys.css',
    'advanced-fonts-config.json',
    'advanced-fontFamilys.css',
    'fonts-config.d.ts',
    'fonts-config.scss',
    'advanced-font-preview.html',
    'test-fonts.html'
];

let existingFiles = 0;
filesToCheck.forEach(file => {
    if (fs.existsSync(file)) {
        const stats = fs.statSync(file);
        console.log(`✅ ${file} (${(stats.size / 1024).toFixed(1)} KB)`);
        existingFiles++;
    } else {
        console.log(`❌ ${file} (未找到)`);
    }
});

console.log(`\n📊 文件统计: ${existingFiles}/${filesToCheck.length} 个文件存在`);

// 验证 demo1 目录
console.log('\n4️⃣ 验证 demo1 目录...');
if (fs.existsSync('demo1')) {
    const demo1Stats = fs.statSync('demo1');
    if (demo1Stats.isDirectory()) {
        console.log('✅ demo1 目录存在');
        
        // 检查字体文件数量
        let fontCount = 0;
        function countFonts(dir) {
            const items = fs.readdirSync(dir);
            items.forEach(item => {
                const fullPath = path.join(dir, item);
                const stat = fs.statSync(fullPath);
                if (stat.isDirectory()) {
                    countFonts(fullPath);
                } else if (/\.(ttf|otf|woff|woff2)$/i.test(item)) {
                    fontCount++;
                }
            });
        }
        
        countFonts('demo1');
        console.log(`   - 字体文件数量: ${fontCount} 个`);
    }
} else {
    console.log('❌ demo1 目录不存在');
}

// 性能测试
console.log('\n5️⃣ 性能测试...');
const startTime = Date.now();

try {
    const FontConfigGenerator = require('./font-config-generator');
    const generator = new FontConfigGenerator();
    
    // 模拟大量字体文件
    const mockFonts = [];
    for (let i = 0; i < 1000; i++) {
        mockFonts.push({
            label: `测试字体${i}`,
            value: `TestFont${i}`,
            families: [`TestFont${i}`],
            extension: '.woff2',
            filePath: `test/font${i}.woff2`
        });
    }
    
    generator.fontsList = mockFonts;
    
    const config = generator.generateFontsList();
    const css = generator.generateCSS();
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    console.log('✅ 性能测试通过');
    console.log(`   - 处理 ${mockFonts.length} 个字体文件`);
    console.log(`   - 耗时: ${duration}ms`);
    console.log(`   - 平均: ${(duration / mockFonts.length).toFixed(2)}ms/字体`);
} catch (error) {
    console.log('❌ 性能测试失败:', error.message);
}

console.log('\n🎉 测试完成！');
console.log('\n📝 使用说明:');
console.log('   - 基础版本: npm run generate:demo1');
console.log('   - 高级版本: npm run generate:advanced:demo1');
console.log('   - 查看测试页面: 打开 test-fonts.html 或 advanced-font-preview.html');
console.log('   - 详细文档: 查看 README.md 和 USAGE.md');
