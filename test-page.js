#!/usr/bin/env node

const http = require('http');

console.log('🧪 测试字体配置页面...');

// 测试 JSON 文件访问
function testJSON() {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:8000/fonts-config.json', (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    console.log(`✅ JSON 文件访问成功`);
                    console.log(`   - 字体数量: ${json.totalFonts}`);
                    console.log(`   - 生成时间: ${json.generatedAt}`);
                    resolve(json);
                } catch (error) {
                    console.log(`❌ JSON 解析失败: ${error.message}`);
                    reject(error);
                }
            });
        });
        
        req.on('error', (error) => {
            console.log(`❌ JSON 文件访问失败: ${error.message}`);
            reject(error);
        });
    });
}

// 测试 HTML 页面访问
function testHTML() {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:8000/test-fonts.html', (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (data.includes('🎨 字体配置测试页面')) {
                    console.log(`✅ HTML 页面访问成功`);
                    console.log(`   - 页面标题: 字体配置测试页面`);
                    resolve(data);
                } else {
                    console.log(`❌ HTML 页面内容异常`);
                    reject(new Error('HTML content error'));
                }
            });
        });
        
        req.on('error', (error) => {
            console.log(`❌ HTML 页面访问失败: ${error.message}`);
            reject(error);
        });
    });
}

// 测试 CSS 文件访问
function testCSS() {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:8000/fontFamilys.css', (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (data.includes('@font-face')) {
                    console.log(`✅ CSS 文件访问成功`);
                    console.log(`   - 包含 @font-face 声明`);
                    resolve(data);
                } else {
                    console.log(`❌ CSS 文件内容异常`);
                    reject(new Error('CSS content error'));
                }
            });
        });
        
        req.on('error', (error) => {
            console.log(`❌ CSS 文件访问失败: ${error.message}`);
            reject(error);
        });
    });
}

// 运行所有测试
async function runTests() {
    try {
        await testJSON();
        await testHTML();
        await testCSS();
        
        console.log('\n🎉 所有测试通过！');
        console.log('\n📝 使用说明:');
        console.log('   1. 在浏览器中打开: http://localhost:8000/test-fonts.html');
        console.log('   2. 页面会自动加载字体配置并显示预览');
        console.log('   3. 如果看到字体效果，说明配置成功');
        
    } catch (error) {
        console.log(`\n❌ 测试失败: ${error.message}`);
        console.log('\n🔧 故障排除:');
        console.log('   1. 确保本地服务器正在运行: python3 -m http.server 8000');
        console.log('   2. 确保 fonts-config.json 文件存在');
        console.log('   3. 确保 fontFamilys.css 文件存在');
    }
}

runTests();
