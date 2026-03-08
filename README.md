# 健康管理师智能训练系统

> 基于健康管理师三级和二级理论知识体系的智适应导学平台

## 项目简介

健康管理师智能训练系统是一个纯前端实现的智适应学习平台，集成了练习测试、错题本、模拟考试三大核心功能模块。系统支持从三级到二级的跨级别进阶导学，无需后端服务器，可直接静态部署。

## 功能特性

- 📚 **知识点浏览**: 系统化的知识点体系展示
- ✍️ **练习测试**: 智能组卷，个性化练习
- 📝 **错题本**: 自动收集错题，针对性复习
- 🎯 **模拟考试**: 全真模拟考试环境
- 📊 **学习仪表盘**: 可视化学习进度和能力分析
- 🚀 **跨级别导学**: 支持从三级到二级的平滑过渡学习

## 技术栈

- **前端框架**: 原生 JavaScript (ES6+)
- **样式**: CSS3
- **图表**: ECharts
- **图标**: Font Awesome
- **部署**: 纯静态文件，支持任意Web服务器

## 快速开始

### 环境要求

- 任意支持静态文件服务的Web服务器（Nginx、Apache、IIS、Node.js等）
- 现代浏览器（Chrome 90+、Firefox 88+、Safari 14+、Edge 90+）

### 本地运行

#### 方式1：使用Python（推荐）

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### 方式2：使用Node.js

```bash
npm install -g http-server
http-server -p 8000
```

#### 方式3：使用PHP

```bash
php -S localhost:8000
```

然后在浏览器中访问：`http://localhost:8000`

### 部署到服务器

详见 [部署说明.md](./部署说明.md)

## 项目结构

```
健康管理师智能训练系统/
├── index.html                    # 主入口文件
├── assets/                       # 静态资源目录
│   ├── css/                      # 样式文件
│   │   └── style.css             # 主样式文件
│   └── js/                       # JavaScript文件
│       └── app.js                # 主应用逻辑
├── js/                           # 扩展JavaScript目录
│   └── smart-training-system.js  # 智能训练系统扩展
├── 二级知识库.json              # 二级知识库
├── 跨级别学习路径方案.md        # 三级到二级跨级别学习路径方案
├── encrypt_banks.js             # 题库加密工具
├── encrypt_tool.html            # 网页版加密/解密工具
├── encrypt_question_bank.py     # Python加密工具
├── 部署说明.md                  # 详细部署说明
└── README.md                    # 本文件
```

## 题库准备

**重要提示：本开源版本不包含题库数据，您需要自行准备题库。**

### 题库格式

题库应采用JSON格式，包含以下字段：

```json
{
  "metadata": {
    "total_questions": 1000,
    "theory_count": 700,
    "skill_count": 300
  },
  "questions": [
    {
      "id": "theory_0001",
      "type": "theory",
      "question_type": "单选题",
      "question": "题目内容",
      "options": [
        {"id": "A", "text": "选项A"},
        {"id": "B", "text": "选项B"},
        {"id": "C", "text": "选项C"},
        {"id": "D", "text": "选项D"}
      ],
      "answer": "B",
      "difficulty": 3,
      "explanation": "题目解析"
    }
  ]
}
```

### 题库加密

为了保护题库内容，系统提供了加密工具：

1. 打开 `encrypt_tool.html`
2. 设置您的加密密码
3. 选择题库JSON文件
4. 点击"加密文件"
5. 下载加密后的文件

更多详细信息请参考 [部署说明.md](./部署说明.md)

## 跨级别学习路径

系统支持从三级到二级的平滑过渡学习：

- **阶段一：基础巩固**（2-3周）：复习三级核心概念
- **阶段二：能力过渡**（3-4周）：提升认知能力和知识应用
- **阶段三：二级预备**（2-3周）：预览二级知识体系

详见 [跨级别学习路径方案.md](./跨级别学习路径方案.md)

## 贡献指南

欢迎贡献代码、报告问题或提出改进建议！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 免责声明

- 本项目仅供学习和研究使用
- 题库数据请使用者自行准备
- 请妥善保管您的加密密码
- 请勿将加密密码提交到公开仓库

## 联系方式

- 问题反馈：GitHub Issues
- 技术文档：详见项目内的文档文件

## 更新日志

| 版本 | 日期 | 更新内容 |
|------|------|----------|
| v2.1.0 | 2026-03-09 | 新增题库加密框架、二级知识库和跨级别学习路径 |
| v2.0.0 | 2026-02-05 | 智能训练系统完整功能上线 |
| v1.0.0 | 2026-02-01 | 基础学习平台MVP发布 |

---

**注意：使用本系统前请仔细阅读部署说明和相关文档。**
