# 📚 SCUT-DataBase-review · 数据库系统期末交互式复习笔记

> 华南理工大学大三上《数据库系统》期末复习站，基于经典教材 ***Database System Concepts (6th Edition)***（Silberschatz）、课程 PPT（含课堂重点与批注）及教材课后习题解答整理，采用 **纯静态本地 HTML** 形式，**中文精讲 + 英文核心术语**，专为**英文期末试卷**复习设计。

---

## ✨ 项目特色

- **📦 完全离线、开箱即用**：纯原生 HTML / CSS / JavaScript，零外部 CDN 依赖，双击 `index.html` 即可在浏览器中流畅运行，也可直接部署至 **GitHub Pages** 在线查阅。
- **🔤 专为英文卷定制**：正文以中文清晰讲解原理与步骤，核心概念保留标准英文专业术语，课后习题采用 **英文原题 + 中文题意速览 + 双语分步解析**，并附 60+ 高频英文术语速查表。
- **🎯 结合课堂考纲划重点**：整合课程 PPT 中的重点标注与“了解”项提示（如 *Ch8 MVD/4NF 了解*、*Ch11 B+ 树删除了解*、*Ch12 Hash-Join 了解*、*Ch15 意向锁了解*、*Ch16 Immediate Modification 重点掌握*）。
- **📝 交互式刷题与进度追踪**：
  - 收录各章高频课后习题（含母题组合），默认**折叠答案**，支持单题或整章一键展开/收起；
  - 支持将每章与每题标记为 `未标记 / ⭐ 待二刷 / ✅ 已掌握`（自动存储于浏览器 `localStorage`），首页实时统计总体完成度，支持按「未掌握 / ⭐ 待二刷」筛选。
- **🎨 内置矢量图解 (Inline SVG)**：涵盖三级抽象架构、University 模式外码图、SQL 四种连接语义、E-R 图符号体系、1NF→4NF 范式递进、B+ 树结构与分裂口诀、事务状态转换图、带 Checkpoint 的 Redo/Undo 两阶段恢复时间线。
- **🔍 全局秒搜 & 夜间/打印模式**：
  - 任意页面按 `Ctrl + K` 可搜索中文概念、英文术语（如 `BCNF`、`2PL`、`WAL`）或课后题号（如 `8.1`、`12.3`）；
  - 支持一键切换 **🌙 夜间模式** 与 **`Ctrl + P` 精排版打印 / 导出 PDF**。

---

## 🗂️ 模块与章节导航

覆盖教材 **Ch1–Ch8、Ch10–Ch16（共 15 章，含第 5 章教材重点补充）**：

| 页面文件 | 对应章节 | 核心考点与大题覆盖 |
| :--- | :--- | :--- |
| [`index.html`](index.html) | **总览首页** | 复习进度仪表盘、模块卡片导航、考前冲刺路线、`Ctrl+K` 全站检索 |
| [`module1-basics.html`](module1-basics.html) | **模块一：Ch1–Ch2** | 文件系统 7 缺陷、三级抽象与物理/逻辑数据独立性、超码/候选码/主码/外码与参照完整性、University 数据库模式 |
| [`module2-query.html`](module2-query.html) | **模块二：Ch3–Ch6** | SQL 逻辑执行顺序、三值逻辑与 NULL 聚集陷阱、外连接 (`NATURAL/USING/ON`)、可更新视图与权限角色、**Ch5 补充（JDBC 防注入/触发器/递归查询/RANK/ROLLUP/CUBE）**、关系代数与关系除法 `÷` |
| [`module3-design.html`](module3-design.html) | **模块三：Ch7–Ch8** | E-R 图符号（基数箭头/全参与/弱实体）与转表合并规则；Armstrong 公理、**求全部候选码四步法**、正则覆盖、无损连接与保持依赖检验、BCNF 分解与 3NF 合成算法 |
| [`module4-storage-query.html`](module4-storage-query.html) | **模块四：Ch10–Ch13** | 磁盘 Sector/Block 与分槽页、主/辅助与稠密/稀疏索引、**B+ 树容量与插入分裂**、选择算法 A1–A6 与外排序/五大 Join 代价公式、关系代数等价变换、$V(A,r)$ 行数估算与左深树 |
| [`module5-txn-recovery.html`](module5-txn-recovery.html) | **模块五：Ch14–Ch16** | ACID 与事务状态转换、前驱图判冲突可串行化、可恢复与无级联调度、2PL 家族（Basic/Strict/Rigorous）与树协议、死锁处理（Wait-Die/Wound-Wait/等待图）、**带 Checkpoint 的立即修改两阶段恢复（Redo + Undo）** |
| [`cheatsheet.html`](cheatsheet.html) | **考前终极速查表** | 课堂“重点/了解”划纲总览、7 大必考公式口诀、易混淆概念对比表、60+ 英文卷高频专业词汇表 |

---

## 🚀 使用方式

### 方式一：本地离线打开（推荐）

```bash
git clone https://github.com/spoill/SCUT-DataBase-review.git
cd SCUT-DataBase-review
```

直接用任意现代浏览器（Chrome / Edge / Safari / Firefox）双击打开根目录下的 `index.html` 即可开始复习。

### 方式二：GitHub Pages 在线访问

在仓库 `Settings → Pages` 中将 Source 设为 `Deploy from a branch`，选择 `main` 分支 `/ (root)` 目录保存后，即可通过以下地址随时随地在电脑、平板或手机上复习：

```text
https://spoill.github.io/SCUT-DataBase-review/
```

---

## 📁 目录结构

```text
SCUT-DataBase-review/
├── index.html                  # 复习总览首页与进度仪表盘
├── module1-basics.html         # 模块一：基础概念与关系模型 (Ch1–Ch2)
├── module2-query.html          # 模块二：SQL 与关系代数 (Ch3–Ch6)
├── module3-design.html         # 模块三：E-R 模型与关系规范化 (Ch7–Ch8)
├── module4-storage-query.html  # 模块四：存储、索引与查询优化 (Ch10–Ch13)
├── module5-txn-recovery.html   # 模块五：事务、并发控制与恢复 (Ch14–Ch16)
├── cheatsheet.html             # 考前 2 小时终极速查表
├── assets/
│   ├── style.css               # 全局样式（含夜间模式与打印样式）
│   ├── app.js                  # 交互逻辑（答案折叠、进度持久化、全局搜索）
│   └── search-index.js         # 全站 103 条知识点与习题离线搜索索引
└── README.md
```

---

## 💡 考前冲刺建议

1. **优先拿下套路型大题（模块三 + 模块五）**：Ch8 求候选码 / 正则覆盖 / BCNF & 3NF 分解、Ch14 前驱图判冲突可串行化、Ch15 2PL 与死锁分析、Ch16 Checkpoint Redo/Undo 恢复演练，按笔记中的解题模板演练即可稳拿高分。
2. **攻克实战编码与代价计算（模块二 + 模块四）**：重点熟练 SQL 外连接/嵌套查询与关系代数除法 `÷`，熟记 B+ 树插入分裂规则、BNLJ / Merge-Join 代价公式与 $V(A,r)$ 连接行数估算。
3. **考前 2 小时通读 `cheatsheet.html`**：过一遍 60+ 英文核心专业词汇与 7 大公式，集中复盘标记为 **⭐ 待二刷** 的题目。

---

*祝期末考试顺利，高分通过！*
