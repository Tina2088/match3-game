# 部署指南

## 🚀 快速部署到 Vercel

### 方法一：Git 仓库部署（推荐）

1. **创建 Git 仓库**
   ```bash
   cd match3-game
   git init
   git add .
   git commit -m "Initial commit: Match3 game"
   ```

2. **推送到 GitHub**
   ```bash
   # 在 GitHub 创建新仓库后
   git remote add origin https://github.com/your-username/match3-game.git
   git branch -M main
   git push -u origin main
   ```

3. **Vercel 部署**
   - 访问 https://vercel.com
   - 点击 "New Project"
   - 选择 "Import Git Repository"
   - 选择你的 match3-game 仓库
   - 点击 "Deploy"
   - 等待部署完成（通常 1-2 分钟）

### 方法二：Vercel CLI 部署

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   cd match3-game
   vercel
   ```

4. **生产环境部署**
   ```bash
   vercel --prod
   ```

### 方法三：拖拽部署

1. 访问 https://vercel.com
2. 将整个 `match3-game` 文件夹拖拽到页面上
3. 等待部署完成

## 📝 部署后配置

### 自定义域名

1. 在 Vercel 项目设置中点击 "Domains"
2. 添加你的自定义域名
3. 按照提示配置 DNS 记录

### 环境变量（如需要）

虽然当前项目不需要环境变量，但如果将来需要：

1. 在 Vercel 项目设置中点击 "Environment Variables"
2. 添加需要的环境变量
3. 重新部署项目

## 🌐 其他部署平台

### Netlify 部署

1. **通过 Git**
   - 访问 https://netlify.com
   - 点击 "New site from Git"
   - 选择你的仓库
   - 构建设置保持默认
   - 点击 "Deploy site"

2. **拖拽部署**
   - 访问 https://netlify.com/drop
   - 将 match3-game 文件夹拖拽到页面上

### GitHub Pages 部署

1. **推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/match3-game.git
   git push -u origin main
   ```

2. **启用 GitHub Pages**
   - 进入仓库设置
   - 找到 "Pages" 选项
   - Source 选择 "main" 分支
   - 保存设置
   - 访问 https://your-username.github.io/match3-game

### Cloudflare Pages 部署

1. 访问 https://pages.cloudflare.com
2. 点击 "Create a project"
3. 连接你的 Git 仓库
4. 构建设置：
   - Build command: (留空)
   - Build output directory: /
5. 点击 "Save and Deploy"

## 🔍 部署前检查清单

- [ ] 所有文件都已保存
- [ ] index.html 路径正确
- [ ] js 文件夹包含 game.js 和 audio.js
- [ ] vercel.json 配置正确
- [ ] 在本地浏览器测试过游戏功能
- [ ] 检查移动端响应式布局

## 🧪 本地测试

### 方法一：使用 Python

```bash
cd match3-game
python -m http.server 8000
```

然后访问 http://localhost:8000

### 方法二：使用 Node.js

```bash
npx http-server match3-game -p 8000
```

然后访问 http://localhost:8000

### 方法三：使用 VS Code Live Server

1. 安装 "Live Server" 扩展
2. 右键点击 index.html
3. 选择 "Open with Live Server"

## 📱 移动端测试

### 使用 Chrome DevTools

1. 打开游戏页面
2. 按 F12 打开开发者工具
3. 点击设备工具栏图标（或按 Ctrl+Shift+M）
4. 选择不同的设备进行测试

### 真机测试

1. 确保电脑和手机在同一局域网
2. 启动本地服务器（如 `python -m http.server 8000`）
3. 查看电脑 IP 地址（Windows: `ipconfig`, Mac/Linux: `ifconfig`）
4. 在手机浏览器访问 `http://你的IP地址:8000`

## ⚡ 性能优化建议

### 已实现的优化

- ✅ 使用 CDN 加载 Tailwind CSS
- ✅ 纯 JavaScript，无框架依赖
- ✅ CSS 动画代替 JavaScript 动画
- ✅ 事件委托优化性能
- ✅ 防止不必要的重渲染

### 可选的进一步优化

1. **PWA 支持**
   - 添加 manifest.json
   - 添加 Service Worker
   - 支持离线访问

2. **资源优化**
   - 使用本地 Tailwind CSS（自定义构建）
   - 压缩 JS 和 CSS 文件
   - 使用 WebP 格式图片（如有）

3. **代码分割**
   - 按需加载音频模块
   - 延迟加载非关键资源

## 🐛 常见问题

### 部署后页面空白

- 检查浏览器控制台错误
- 确认 js 文件路径正确
- 检查 vercel.json 配置

### 触摸事件不响应

- 确认已添加 `touch-action: none` CSS 属性
- 检查是否正确使用 `preventDefault()`

### 音效不播放

- 某些浏览器需要用户交互后才能播放音效
- 检查用户是否在设置中关闭了音效

### 在微信浏览器中显示异常

- 检查是否使用了微信不支持的 API
- 测试不同微信版本

## 📊 性能监控

### Lighthouse 测试

1. 在 Chrome 中打开游戏
2. 按 F12 打开开发者工具
3. 切换到 "Lighthouse" 标签
4. 选择 "Performance" 和 "Accessibility"
5. 点击 "Generate report"

### 目标分数

- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90

## 🎉 部署成功

部署成功后，你会得到一个类似这样的 URL：

```
https://match3-game-xxx.vercel.app
```

分享给朋友，一起玩吧！🎮

---

如有问题，欢迎提 Issue！
