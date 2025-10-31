# 消消乐游戏 - Match3 Game

一个高品质的 H5 消消乐网页游戏，支持电脑和手机端，可部署到 Vercel 平台。

## 🎮 游戏特性

### 核心玩法
- ✨ 经典三消机制：交换相邻元素，消除三个或更多相同元素
- 🎯 关卡系统：每关有不同的目标分数和步数限制
- 🎊 连击系统：连续消除获得更高分数倍数
- 💫 流畅动画：消除、下落、填充动画流畅自然

### 功能亮点
- 📱 完美适配：自适应电脑和手机端
- 🎵 音效系统：消除、交换、成功、失败等音效反馈
- 🏆 排行榜：本地存储最高分记录（前10名）
- ⏸️ 游戏暂停/继续
- 📚 新手引导：首次游戏自动显示操作提示
- ⚙️ 设置选项：可开关音效和音乐

### 界面设计
- 🎨 现代简洁的界面设计
- 🌈 明快的色彩方案
- 🍎 清晰的水果图标元素
- ✨ 粒子特效和视觉反馈

## 🚀 技术栈

- **HTML5** - 结构
- **CSS3** - 样式和动画
- **JavaScript (ES6+)** - 游戏逻辑
- **Tailwind CSS** - 响应式布局
- **Web Audio API** - 音效系统
- **LocalStorage** - 数据持久化

## 📦 项目结构

```
match3-game/
├── index.html          # 主页面
├── js/
│   ├── game.js        # 游戏核心逻辑
│   └── audio.js       # 音频管理系统
├── vercel.json        # Vercel 部署配置
└── README.md          # 项目说明
```

## 🎯 游戏规则

1. **目标**：在限定步数内达到目标分数
2. **操作**：点击相邻的两个元素进行交换
3. **消除**：3个或更多相同元素连成一线即可消除
4. **计分**：
   - 每个元素基础分：10分
   - 连击倍数：连续消除获得倍数加成
5. **关卡**：每关目标分数递增1.5倍

## 🎮 操作说明

### 电脑端
- 🖱️ 鼠标点击选择和交换元素
- 🖱️ 悬停元素会有放大效果

### 手机端
- 👆 触摸点击选择和交换元素
- 📱 优化触摸响应，防止误触

## 🌐 部署到 Vercel

### 方法一：通过 Git 部署

1. 将项目推送到 GitHub/GitLab/Bitbucket
2. 登录 [Vercel](https://vercel.com)
3. 点击 "Import Project"
4. 选择你的仓库
5. 点击 "Deploy"

### 方法二：通过 Vercel CLI 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 在项目目录下运行
cd match3-game
vercel

# 生产部署
vercel --prod
```

### 方法三：拖拽部署

1. 访问 [Vercel](https://vercel.com)
2. 直接将 `match3-game` 文件夹拖拽到页面上
3. 等待部署完成

## 🎨 自定义配置

### 修改游戏参数

在 `js/game.js` 中的 `Match3Game` 类构造函数中修改：

```javascript
this.boardSize = 8;      // 游戏板大小（8x8）
this.numTypes = 6;       // 元素类型数量
this.maxMoves = 30;      // 每关最大步数
this.targetScore = 1000; // 第一关目标分数
```

### 修改元素图标

在 `Match3Game` 类中修改 `elements` 数组：

```javascript
this.elements = ['🍎', '🍋', '🍇', '🍊', '🍓', '🍉'];
```

### 修改颜色主题

在 `index.html` 的 `<style>` 部分修改 `.cell-*` 类的渐变色：

```css
.cell-0 { background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%); }
.cell-1 { background: linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%); }
/* ... 更多颜色 */
```

## 🔧 浏览器兼容性

- ✅ Chrome/Edge (推荐)
- ✅ Safari
- ✅ Firefox
- ✅ 微信浏览器
- ✅ 主流移动浏览器

## 📱 性能优化

- 🚀 纯原生 JavaScript，无框架依赖
- 💨 Tailwind CSS CDN 快速加载
- 🎯 使用 CSS 动画而非 JavaScript 动画
- 💾 LocalStorage 本地存储，无需服务器
- 📦 单页应用，资源少，加载快

## 🎓 学习要点

这个项目展示了：
- 游戏逻辑实现（状态管理、碰撞检测）
- Web Audio API 音效系统
- CSS3 动画和过渡效果
- 响应式设计和移动端优化
- LocalStorage 数据持久化
- 事件处理和用户交互

## 📝 开发日志

- ✅ 核心游戏逻辑
- ✅ 响应式界面设计
- ✅ 音效系统
- ✅ 关卡系统
- ✅ 排行榜功能
- ✅ 新手引导
- ✅ Vercel 部署配置

## 📄 许可证

MIT License - 自由使用和修改

## 🙏 致谢

感谢所有经典消消乐游戏的灵感！

---

**享受游戏！Have fun! 🎮✨**
