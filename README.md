# Movie-Muse 电影推荐系统

## 🎬 项目简介

Movie-Muse 是一个基于 Web 的电影推荐系统，为用户提供电影浏览、搜索、评论和个人中心等功能。采用深色主题设计，配备智能推荐算法和陪伴式 VIP 体系，打造极致的观影体验。

---

## 🛠️ 技术栈

### 前端
- **核心**: HTML5, CSS3, JavaScript (原生)
- **样式框架**: Tailwind CSS
- **图标库**: Font Awesome 6.4.0
- **字体**: Google Fonts (Poppins)

### 后端 (待对接)
- **技术**: Java Servlet + JSP
- **数据库**: MySQL
- **服务器**: Apache Tomcat 11.0.18

### 当前阶段
✅ **纯前端开发阶段** - 使用 localStorage 模拟数据交互

---

## 📁 项目结构

```
Movie-Muse/
├── web/                          # Web 资源目录
│   ├── index.html               # 主页（未登录状态）
│   ├── user/                    # 用户模块
│   │   ├── userindex.html      # 用户首页（已登录）⭐
│   │   ├── login.html          # 登录页面
│   │   ├── register.html       # 注册页面
│   │   ├── profile.html        # 个人中心
│   │   ├── movie-detail.html   # 电影详情 - 星际穿越（含评论区）⭐
│   │   ├── movie-detail-shawshank.html  # 肖申克的救赎专属详情页 ⭐
│   │   ├── movie-detail-spirited.html   # 千与千寻专属详情页 ⭐
│   │   ── movie-detail-unavailable.html # 暂无资源统一页面 ⭐
│   │   ├── favorite.html       # 收藏夹
│   │   └── category-list.html  # 电影分类列表 ⭐
│   ├── admin/                   # 管理员模块
│   │   ├── admin-dashboard.html    # 管理后台首页
│   │   ├── admin-movie-list.html   # 电影管理
│   │   ├── admin-movie-edit.html   # 电影编辑
│   │   ├── admin-users.html        # 用户管理 ⭐
│   │   └── admin-category.html     # 分类管理 ⭐
│   ├── css/                     # 样式文件
│   │   └── style.css           # 主样式
│   ├── js/                      # JavaScript 文件
│   │   ├── auth.js             # 认证逻辑
│   │   └── vip-system.js       # VIP 系统 ⭐
│   ├── images/                  # 图片资源
│   └── components/              # 公共组件
│       ├── navbar.html         # 导航栏
│       └── footer.html         # 页脚
├── src/                         # Java 源代码（待开发）
├── pom.xml                      # Maven 配置
└── README.md                    # 项目文档
```

> ⭐ 表示新增或重点功能模块

---

## ✨ 核心功能

### 1. 用户模块

#### 🎯 已登录用户功能

**用户首页** (`user/userindex.html`)
- ✅ 最新上映
- ✅ 猜你喜欢（智能推荐）
- ✅ 热门电影
- ✅ 高分经典
- ✅ 搜索功能
- ✅ 分类筛选
- ✅ **公告弹窗系统** ⭐

**个人中心** (`user/profile.html`)
- ✅ 用户信息展示
- ✅ 我的收藏
- ✅ 浏览历史
- ✅ 修改密码

**电影详情** (`user/movie-detail.html`) ⭐
- ✅ 电影详细信息
- ✅ 评分和评论
- ✅ **互动评论区** ⭐
- ✅ 加入收藏

**电影分类** (`user/category-list.html`) ⭐
- ✅ 左侧分类导航栏
- ✅ 右侧电影展示区
- ✅ 每个分类展示 6 部电影
- ✅ 点击分类平滑滚动
- ✅ 独立分类页面（如科幻）

**收藏夹** (`user/favorite.html`)
- ✅ 查看收藏的电影
- ✅ 管理收藏

#### 🔐 登录/注册

**登录页面** (`user/login.html`)
- ✅ 用户名密码登录
- ✅ 记住我功能
- ✅ 测试账号提示

**注册页面** (`user/register.html`)
- ✅ 用户注册
- ✅ 密码确认
- ✅ 密码强度检测

---

### 2. 管理员模块 ⭐

- **管理后台首页** (`admin/admin-dashboard.html`)
  - ✅ 数据统计
  - ✅ 快捷入口

- **电影管理** (`admin/admin-movie-list.html`)
  - ✅ 电影列表
  - ✅ 添加/编辑/删除电影
  - ✅ 电影搜索

- **用户管理** (`admin/admin-users.html`) ⭐
  - ✅ 用户列表
  - ✅ 用户状态管理（封禁/解封）
  - ✅ 删除用户

- **分类管理** (`admin/admin-category.html`) ⭐
  - ✅ 电影分类管理
  - ✅ 添加/删除分类

---

### 3. VIP 会员系统 ⭐

**核心规则**:
- 累计在线浏览满 **100 小时** 自动解锁 VIP 身份
- 使用 `localStorage` 存储时长，刷新不丢失
- 实时显示当前时长和距离 VIP 的进度

**UI 展示**:
- 右上角固定显示 VIP 状态卡片
- 进度条可视化展示
- VIP 状态：金色"尊贵的 VIP 会员" + 金冠图标
- 非 VIP 状态：显示"当前时长"和"还差时间"

**调试功能**:
```javascript
// 方法 1：点击页面右下角的 "🔧 调试：一键 VIP" 按钮

// 方法 2：浏览器控制台执行
VIPSystem.debugBecomeVip()
```

**文件位置**: `web/js/vip-system.js`

---

### 4. 评论区系统 ⭐

**功能特性**:
- 预置 5 条模拟评论数据
- 发布评论功能（支持 Ctrl+Enter 快捷键）
- 智能时间显示（刚刚、X 分钟前、X 小时前、X 天前）
- 默认用户名："当前访客"
- 评论列表实时更新

**UI 设计**:
- 深色背景卡片式设计
- 紫色渐变主题
- 用户头像（首字母 + 渐变圆形）
- 鼠标悬停高亮效果

**文件位置**: `user/movie-detail.html` 底部

---

### 5. 公告弹窗系统 ⭐

**触发条件**:
- 用户登录后首次访问首页时显示
- 使用 `localStorage` 记录已显示状态
- 每个用户只显示一次

**弹窗内容**:
- 🎉 Movie-Muse 全新升级公告
- 三大核心功能介绍
- 智能推荐、VIP 体系、评论社区

**关闭方式**:
- 点击右上角 × 按钮
- 点击"我知道了"按钮
- 点击背景遮罩层

**文件位置**: `user/userindex.html`

---

## 🔑 测试账号

### 普通用户
- **用户名**: `user123`
- **密码**: `123456`

### 管理员
- **用户名**: `admin`
- **密码**: `admin123`

---

## 📊 登录认证流程

```
未登录状态
├── index.html (主页)
│   └── 所有按钮 → user/login.html
└── user/login.html (登录页)
    ├── 登录成功 → user/userindex.html
    └── 注册 → user/register.html

已登录状态
├── user/userindex.html (用户首页) ⭐
│   ├── 首次访问 → 显示公告弹窗
│   ├── 首页 → userindex.html (自身)
│   ├── 个人中心 → user/profile.html
│   ├── 电影分类 → user/category-list.html
│   ├── 电影详情 → user/movie-detail.html
│   └── 退出登录 → index.html
├── user/profile.html (个人中心)
│   ├── 首页 → user/userindex.html
│   └── 退出登录 → index.html
└── 管理员 → admin/admin-dashboard.html
```

---

## 💾 数据存储

### localStorage 键值说明

| Key | 说明 | 示例值 |
|-----|------|--------|
| `isLoggedIn` | 登录状态 | `'true'` / `'false'` |
| `username` | 用户名 | `'user123'` |
| `userRole` | 用户角色 | `'user'` / `'admin'` |
| `registerDate` | 注册日期 | `'2024-01-15'` |
| `userWatchTime` | 累计在线时长 (秒) | `'360000'` |
| `isVip` | VIP 状态 | `'true'` / `'false'` |
| `announcement_shown_v1` | 公告已显示 | `'true'` |

---

## 🎨 设计特点

### 响应式设计
- ✅ 支持桌面端和移动端
- ✅ 移动端菜单折叠
- ✅ 自适应布局

### 视觉效果
- ✅ 毛玻璃效果（backdrop-filter）
- ✅ 渐变背景（紫色系）
- ✅ 悬停动画
- ✅ 平滑过渡
- ✅ 卡片式布局

### 主题颜色
- **主背景**: `#141414` (深色)
- **卡片背景**: `#1a1a2e` (深蓝)
- **边框颜色**: `#2a2a3a` (灰蓝)
- **强调色**: `#667eea` → `#a855f7` (紫蓝渐变)

---

## 🚀 本地运行

### 环境要求
- JDK 8+
- Maven
- Apache Tomcat 11+
- MySQL
- 现代浏览器（Chrome、Edge、Firefox）

### 配置步骤

1. **配置数据库**:
```sql
CREATE DATABASE movie_muse;
-- 导入数据表结构（待补充）
```

2. **修改数据库连接配置** (待对接后端时配置)

3. **运行项目**:
```bash
mvn clean install
# 部署到 Tomcat
```

4. **访问**:
```
http://localhost:8080/Movie_Muse/
```

### 纯前端测试
直接打开 `web/index.html` 即可体验前端功能（无需后端）

---

## 📝 关键文件说明

### `auth.js` - 认证逻辑
**主要函数**:
- `initTestData()`: 初始化测试数据
- `checkLogin()`: 检查登录状态
- `handleLogin(event)`: 处理登录
- `handleRegister(event)`: 处理注册
- `logout()`: 退出登录

### `vip-system.js` - VIP 系统 ⭐
**主要功能**:
- `init()`: 初始化 VIP 系统
- `startTimer()`: 启动计时器
- `checkVipStatus()`: 检查 VIP 状态
- `updateTimeDisplay()`: 更新时间显示
- `debugBecomeVip()`: 调试功能

### `userindex.html` - 用户首页
**特点**:
- ✅ 只在页面加载时检查一次登录状态
- ✅ 显示用户名
- ✅ 公告弹窗系统
- ✅ 所有功能按钮正常工作

### `movie-detail.html` - 电影详情 ⭐
**特点**:
- ✅ 评论区模块
- ✅ 模拟评论数据
- ✅ 发布评论功能
- ✅ 时间智能显示

---

## ⚠️ 注意事项

1. **登录状态检查**:
   - ✅ 只在 `userindex.html` 入口检查一次
   - ❌ 其他页面不要调用 `checkLogin()`
   - ✅ 避免循环跳转

2. **路径问题**:
   - ✅ 使用相对路径时注意当前目录
   - ✅ `user/` 目录下的文件引用资源使用 `../`
   - ✅ 导航链接使用绝对路径避免歧义

3. **缓存问题**:
   - ✅ 修改 JS 后强制刷新（Ctrl+F5）
   - ✅ 清除浏览器缓存
   - ✅ 或使用无痕模式测试

4. **VIP 调试**:
   - ✅ 使用调试按钮快速测试 VIP 功能
   - ✅ 或在控制台执行 `VIPSystem.debugBecomeVip()`
   - ✅ 清除 localStorage 可重置测试

---

## 🐛 常见问题

### Q: 登录后循环跳转？
**A**: 确保只在 `userindex.html` 入口调用 `checkLogin()`，其他页面不要调用。

### Q: 登录按钮没反应？
**A**: 检查浏览器控制台是否有 JavaScript 错误，清除缓存后重试。

### Q: 导航栏不显示用户名？
**A**: 确保页面加载时从 localStorage 读取用户名并更新 DOM。

### Q: 404 错误？
**A**: 检查文件路径是否正确，特别是 `user/` 目录下的相对路径。

### Q: 公告弹窗不显示？
**A**: 
1. 清除 localStorage: `localStorage.removeItem('announcement_shown_v1')`
2. 刷新页面
3. 公告会在 1 秒后显示

### Q: VIP 状态不更新？
**A**: 
1. 点击调试按钮快速成为 VIP
2. 或等待累计时长达到 100 小时
3. 检查控制台是否有错误

---

## 📅 更新日志

### v2.0.0 (当前版本) - 功能完善 ⭐
- ✅ 新增 VIP 会员系统（基于在线时长）
- ✅ 新增评论区功能
- ✅ 新增公告弹窗系统
- ✅ 新增电影分类页面
- ✅ 新增管理员用户管理页面
- ✅ 新增管理员分类管理页面
- ✅ 优化页面导航结构
- ✅ 完善项目文档

### v1.0.0 - 基础功能
- ✅ 完成用户登录/注册功能
- ✅ 完成用户首页
- ✅ 完成个人中心页面
- ✅ 优化登录状态检查逻辑
- ✅ 修复循环跳转问题
- ✅ 清理测试文件
- ✅ 完善项目文档

---

## 👥 开发团队

**Movie-Muse Team**

---

## 📄 许可证

Copyright © 2024 Movie-Muse. All rights reserved.

---

## 🎯 下一步计划

- [ ] 对接后端 JSP + Servlet
- [ ] 实现真实数据库交互
- [ ] 完善智能推荐算法
- [ ] 添加更多分类页面
- [ ] 优化移动端体验
- [ ] 添加用户等级系统
- [ ] 实现评论点赞功能
- [ ] 添加观影历史记录
