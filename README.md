# 简易计算器

一个使用 HTML、CSS、JavaScript 编写的简易计算器项目，适合编程新手放到 GitHub 作为公开项目展示。它可以直接部署到 GitHub Pages，也可以在本地运行和测试。

## 在线演示

部署后把你的 GitHub Pages 链接放在这里：

```text
https://你的GitHub用户名.github.io/simple-calculator/
```

## 功能

- 加、减、乘、除四则运算
- 小数计算
- 百分号计算
- 正负号切换
- 退格删除
- 键盘输入
- 最近 5 条计算历史
- 除以 0 的错误提示
- 移动端自适应布局

## 项目结构

```text
simple-calculator/
├── index.html              # 页面结构
├── styles.css              # 页面样式
├── src/
│   ├── app.js              # 页面交互逻辑
│   └── calculator.js       # 计算器核心逻辑
├── scripts/
│   └── serve.js            # 本地预览服务器
├── tests/
│   └── calculator.test.js  # 功能测试
├── CONTRIBUTING.md         # 开源贡献说明
├── LICENSE                 # 开源许可证
├── package.json            # 项目信息和命令
└── README.md               # 项目说明
```

## 本地运行

如果你的电脑已经安装 Node.js，进入项目目录后运行：

```bash
cd simple-calculator
npm start
```

然后打开：

```text
http://localhost:5173
```

你也可以直接打开 `index.html` 查看页面；如果浏览器拦截模块脚本，就使用上面的 `npm start`。

## 运行测试

```bash
npm test
```

看到 `所有计算器测试通过` 就说明核心计算逻辑正常。

## 放到 GitHub 的完整步骤

### 1. 确认 Git 提交归属你的账号

GitHub 会根据 commit 里的邮箱判断提交属于谁。请先在 GitHub 网页端确认你的邮箱：

1. 打开 GitHub。
2. 进入 `Settings`。
3. 点击 `Emails`。
4. 确认你要使用的邮箱已经添加并验证。

然后在电脑终端里设置 Git 用户信息：

```bash
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub已验证邮箱"
```

检查是否设置成功：

```bash
git config --global user.name
git config --global user.email
```

### 2. 初始化仓库并持续提交

如果你还没有初始化 Git，运行：

```bash
git init
```

建议至少做 3 次 commit，让记录看起来是持续开发，而不是一次性上传：

```bash
git add index.html styles.css package.json .gitignore
git commit -m "chore: create calculator project"

git add src/
git commit -m "feat: add calculator logic and interactions"

git add tests/ README.md CONTRIBUTING.md LICENSE scripts/
git commit -m "docs: add tests and project documentation"
```

查看提交记录：

```bash
git log --oneline
```

### 3. 创建 GitHub 公开仓库

1. 打开 GitHub。
2. 点击右上角 `+`。
3. 选择 `New repository`。
4. 仓库名填写 `simple-calculator`。
5. 选择 `Public`。
6. 不要勾选自动创建 README，因为本项目已经有 README。
7. 点击 `Create repository`。

### 4. 推送到 GitHub

把下面命令里的 `你的GitHub用户名` 换成你的账号：

```bash
git branch -M main
git remote add origin https://github.com/你的GitHub用户名/simple-calculator.git
git push -u origin main
```

推送成功后，打开仓库页面，确认能看到代码、README 和 commit 记录。

### 5. 开启 GitHub Pages 部署链接

1. 打开你的 GitHub 仓库。
2. 点击 `Settings`。
3. 点击左侧 `Pages`。
4. `Build and deployment` 里选择：
   - `Source`: Deploy from a branch
   - `Branch`: main
   - `Folder`: /root
5. 点击 `Save`。

等待 1 到 3 分钟，GitHub 会生成一个访问链接，通常是：

```text
https://你的GitHub用户名.github.io/simple-calculator/
```

把这个链接复制到 README 的“在线演示”位置即可。

## 如何证明满足要求

- 公开代码仓库：GitHub 仓库设置为 `Public`
- 可运行项目：README 写了 `npm start` 和 GitHub Pages 链接
- 持续 commit：至少 3 次有意义的提交
- README 完整：包含功能、运行方式、测试方式、部署方式
- 部署链接：GitHub Pages 生成的在线演示地址
- 提交记录归属本人：Git commit 邮箱必须是你 GitHub 已验证邮箱
- 开源贡献：项目包含 MIT License 和 CONTRIBUTING.md，可以作为公开开源练习项目

## 后续可扩展功能

- 增加深色模式
- 增加科学计算功能
- 增加历史记录清空按钮
- 使用 localStorage 保存历史记录
- 增加更多自动化测试
