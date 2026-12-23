window.DB_SEARCH_INDEX = [
  {
    "id": "ch-1",
    "type": "chapter",
    "page": "module1-basics.html",
    "anchor": "ch1",
    "module": "模块一·基础模型",
    "title": "Chapter 1: Introduction（数据库系统导论）",
    "tags": "Chapter 1: Introduction（数据库系统导论）",
    "snippet": "模块一·基础模型 · Chapter 1: Introduction（数据库系统导论）"
  },
  {
    "id": "ch-2",
    "type": "chapter",
    "page": "module1-basics.html",
    "anchor": "ch2",
    "module": "模块一·基础模型",
    "title": "Chapter 2: Introduction to the Relational Model（关系模型导论）",
    "tags": "Chapter 2: Introduction to the Relational Model（关系模型导论）",
    "snippet": "模块一·基础模型 · Chapter 2: Introduction to the Relational Model（关系模型导论）"
  },
  {
    "id": "sec-ch1-file-vs-dbms",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch1-file-vs-dbms",
    "module": "模块一·基础模型",
    "title": "1.1 文件处理系统的 7 大缺陷（Drawbacks of File-Processing Systems）",
    "tags": "1.1 文件处理系统的 7 大缺陷（Drawbacks of File-Processing Systems）",
    "snippet": "英文卷常考简答题：“List drawbacks of file-processing systems” 或 “Compare DBMS vs. File System”。建议熟记以下 7 个英文关键词及对应含义： 英文术语 (Exam Term) 中文含义与核心解释 Data "
  },
  {
    "id": "sec-ch1-abstraction",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch1-abstraction",
    "module": "模块一·基础模型",
    "title": "1.2 三级抽象（Levels of Abstraction）与数据独立性",
    "tags": "1.2 三级抽象（Levels of Abstraction）与数据独立性",
    "snippet": "<rect x=\"40\" y=\"14\" wid"
  },
  {
    "id": "sec-ch1-ddl-dml",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch1-ddl-dml",
    "module": "模块一·基础模型",
    "title": "1.3 数据库语言（DDL / DML）与系统架构",
    "tags": "1.3 数据库语言（DDL / DML）与系统架构",
    "snippet": "DDL ( Data Definition Language ) 用于定义数据库模式（表结构、域类型、完整性约束、权限等）。 DDL 编译器生成的元数据存放在 数据字典 ( Data Dictionary ) 中。 Data Dictionary 存放的是 Metadata（元数"
  },
  {
    "id": "sec-ch2-schema-instance",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-schema-instance",
    "module": "模块一·基础模型",
    "title": "2.1 关系模式、关系实例与域（Schema, Instance &amp; Domain）",
    "tags": "2.1 关系模式、关系实例与域（Schema, Instance &amp; Domain）",
    "snippet": "关系 ( Relation ) ：数学上定义为域的笛卡尔积的子集： r ⊆ D 1 × D 2 × … × D n 。 关系模式 ( Relation Schema ) ：属性名集合，记作 R = (A 1 , A 2 , …, A n ) ，如 instructor(ID, n"
  },
  {
    "id": "sec-ch2-keys",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-keys",
    "module": "模块一·基础模型",
    "title": "2.2 码体系与参照完整性（Keys &amp; Referential Integrity）",
    "tags": "2.2 码体系与参照完整性（Keys &amp; Referential Integrity）",
    "snippet": "码类型 英文术语 严谨定义（设 K ⊆ R ） 考试易错点 超码 Superkey 能唯一标识关系中每一个元组的属性集合（即任意合法实例中不存在两元组在 K 上取值相同）。 整个属性集 <"
  },
  {
    "id": "sec-ch2-university",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-university",
    "module": "模块一·基础模型",
    "title": "2.3 教材全程核心模式：University Database Schema",
    "tags": "2.3 教材全程核心模式：University Database Schema",
    "snippet": "后续 Ch3、Ch4、Ch6、Ch7、Ch8、Ch12、Ch13 的大量真题与课后作业全部基于这套大学数据库模式，建议直接记熟表名、主码（下划线）与外码箭头方向："
  },
  {
    "id": "sec-ch2-ops",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-ops",
    "module": "模块一·基础模型",
    "title": "2.4 关系运算的属性数与元组数规律（PPT 小结）",
    "tags": "2.4 关系运算的属性数与元组数规律（PPT 小结）",
    "snippet": "运算 前提要求 结果属性数（列数） 结果元组数（行数） 笛卡尔积 r × s 无（同名属性需加表名前缀区分） |R| + |S| |r| × |s| 并 / 交 / 差 r ∪ s, r ∩ s, r"
  },
  {
    "id": "ex-1.1",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-1",
    "module": "模块一·基础模型",
    "title": "Ex 1.1: DBMS 的两个缺点",
    "tags": "ex-1.1 Ex 1.1 DBMS 的两个缺点",
    "snippet": "中文题意：列出使用数据库系统的两个主要缺点。 This chapter has described several major advantages of a database system. What are two disadvantages?"
  },
  {
    "id": "ex-1.2",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-2",
    "module": "模块一·基础模型",
    "title": "Ex 1.2: 编程语言类型系统 vs 数据库 DDL",
    "tags": "ex-1.2 Ex 1.2 编程语言类型系统 vs 数据库 DDL",
    "snippet": "中文题意：列出 Java/C++ 的类型声明系统与数据库 DDL 之间的五点区别。 List five ways in which the type declaration system of a language such as Java or C++ differs from the data definition"
  },
  {
    "id": "ex-1.8",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-8",
    "module": "模块一·基础模型",
    "title": "Ex 1.8: 文件系统与 DBMS 的四大显著区别",
    "tags": "ex-1.8 Ex 1.8 文件系统与 DBMS 的四大显著区别",
    "snippet": "中文题意：简述文件处理系统与数据库管理系统（DBMS）的四个重要区别。 List four significant differences between a file-processing system and a DBMS."
  },
  {
    "id": "ex-1.9",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-9",
    "module": "模块一·基础模型",
    "title": "Ex 1.9: 物理数据独立性及其重要性",
    "tags": "ex-1.9 Ex 1.9 物理数据独立性及其重要性",
    "snippet": "中文题意：解释物理数据独立性的概念及其在数据库系统中的重要性。 Explain the concept of physical data independence, and its importance in database systems."
  },
  {
    "id": "ex-1.10",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-10",
    "module": "模块一·基础模型",
    "title": "Ex 1.10: DBMS 的五大职责及缺失后果",
    "tags": "ex-1.10 Ex 1.10 DBMS 的五大职责及缺失后果",
    "snippet": "中文题意：列出 DBMS 的五项职责，并说明若未履行各自会导致什么问题。 List five responsibilities of a database-management system. For each responsibility, explain the problems that would arise "
  },
  {
    "id": "ex-1.11",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-11",
    "module": "模块一·基础模型",
    "title": "Ex 1.11: 为什么使用声明式 SQL 而非 C/C++ 库函数",
    "tags": "ex-1.11 Ex 1.11 为什么使用声明式 SQL 而非 C/C++ 库函数",
    "snippet": "中文题意：至少列出两个原因，说明为什么数据库支持 SQL 这样的声明式语言，而不是只提供 C/C++ 函数库。 List at least two reasons why database systems support data manipulation using a declarative query langu"
  },
  {
    "id": "ex-1.14",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-1-14",
    "module": "模块一·基础模型",
    "title": "Ex 1.14: 两层架构 vs 三层架构",
    "tags": "ex-1.14 Ex 1.14 两层架构 vs 三层架构",
    "snippet": "中文题意：解释两层与三层架构的区别，哪种更适合 Web 应用？ Explain the difference between two-tier and three-tier architectures. Which is better suited for Web applications? Why?"
  },
  {
    "id": "ex-2.1",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-2-1",
    "module": "模块一·基础模型",
    "title": "Ex 2.1: 识别企业数据库的主码",
    "tags": "ex-2.1 Ex 2.1 识别企业数据库的主码",
    "snippet": "中文题意：为上述 3 张关系表确定合适的主码。 Consider the relational database: employee(person_name, street, city) , works(person_name, company_name, salary) , company(company_name,"
  },
  {
    "id": "ex-2.2",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-2-2",
    "module": "模块一·基础模型",
    "title": "Ex 2.2: 违反外码约束的插入与删除举例",
    "tags": "ex-2.2 Ex 2.2 违反外码约束的插入与删除举例",
    "snippet": "中文题意：针对 instructor.dept_name → department.dept_name 的外码约束，分别举出违反约束的插入与删除例子。 Consider the foreign key constraint from the dept_name attribute of instructor to th"
  },
  {
    "id": "ex-2.3",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-2-3",
    "module": "模块一·基础模型",
    "title": "Ex 2.3: 为什么 time_slot 的主码含 day 和 start_time 但不含 end_time？",
    "tags": "ex-2.3 Ex 2.3 为什么 time_slot 的主码含 day 和 start_time 但不含 end_time？",
    "snippet": "中文题意：解释 time_slot(time_slot_id, day, start_time, end_time) 主码组成的原因。 Consider the time_slot relation. Given that a particular time slot can meet more than once i"
  },
  {
    "id": "ex-2.13",
    "type": "exercise",
    "page": "module1-basics.html",
    "anchor": "ex-2-13",
    "module": "模块一·基础模型",
    "title": "Ex 2.13: 主码与外码的区别及参照完整性意义",
    "tags": "ex-2.13 Ex 2.13 主码与外码的区别及参照完整性意义",
    "snippet": "中文题意：区分超码、候选码与主码三个概念。 Explain the distinction between the terms primary key , candidate key , and superkey ."
  },
  {
    "id": "ch-3",
    "type": "chapter",
    "page": "module2-query.html",
    "anchor": "ch3",
    "module": "模块二·SQL与代数",
    "title": "Chapter 3: Introduction to SQL（基础 SQL）",
    "tags": "Chapter 3: Introduction to SQL（基础 SQL）",
    "snippet": "模块二·SQL与代数 · Chapter 3: Introduction to SQL（基础 SQL）"
  },
  {
    "id": "ch-4",
    "type": "chapter",
    "page": "module2-query.html",
    "anchor": "ch4",
    "module": "模块二·SQL与代数",
    "title": "Chapter 4: Intermediate SQL（中级 SQL · 对应 ch4-li.ppt）",
    "tags": "Chapter 4: Intermediate SQL（中级 SQL · 对应 ch4-li.ppt）",
    "snippet": "模块二·SQL与代数 · Chapter 4: Intermediate SQL（中级 SQL · 对应 ch4-li.ppt）"
  },
  {
    "id": "ch-5",
    "type": "chapter",
    "page": "module2-query.html",
    "anchor": "ch5",
    "module": "模块二·SQL与代数",
    "title": "Chapter 5: Advanced SQL（高级 SQL · 结合第六版教材补充）",
    "tags": "Chapter 5: Advanced SQL（高级 SQL · 结合第六版教材补充）",
    "snippet": "模块二·SQL与代数 · Chapter 5: Advanced SQL（高级 SQL · 结合第六版教材补充）"
  },
  {
    "id": "ch-6",
    "type": "chapter",
    "page": "module2-query.html",
    "anchor": "ch6",
    "module": "模块二·SQL与代数",
    "title": "Chapter 6: Formal Relational Query Languages（关系代数）",
    "tags": "Chapter 6: Formal Relational Query Languages（关系代数）",
    "snippet": "模块二·SQL与代数 · Chapter 6: Formal Relational Query Languages（关系代数）"
  },
  {
    "id": "sec-ch3-exec-order",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch3-exec-order",
    "module": "模块二·SQL与代数",
    "title": "3.1 DDL 基础与 SQL 关键字逻辑执行顺序",
    "tags": "3.1 DDL 基础与 SQL 关键字逻辑执行顺序",
    "snippet": "常用域类型 ： char(n) 定长字符串、 varchar(n) 变长字符串、 int / smallint 、 numeric(p, d) （共 p 位数字，其中小数点后 d 位，如 numeric(8,2) ）、 real / double precision 。 表结构修"
  },
  {
    "id": "sec-ch3-null-agg",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch3-null-agg",
    "module": "模块二·SQL与代数",
    "title": "3.2 空值与三值逻辑（Three-Valued Logic）及聚集函数",
    "tags": "3.2 空值与三值逻辑（Three-Valued Logic）及聚集函数",
    "snippet": "三值逻辑（ true / false / unknown ） 任何与 null 的算术运算结果都是 null ；任何涉及 null 的比较（如 null = null , 5 &lt; null ）结果都是 unknown ！判断空值必须用 is null / is not nu"
  },
  {
    "id": "sec-ch3-subquery",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch3-subquery",
    "module": "模块二·SQL与代数",
    "title": "3.3 嵌套子查询、全称量词与数据修改陷阱",
    "tags": "3.3 嵌套子查询、全称量词与数据修改陷阱",
    "snippet": "集合成员 ： in / not in 。 集合比较 ： &gt; some (subquery) （大于至少一个，等价大于 min ）； &gt; all (subquery) （大于所有，等价大于 max ）。注意： = some 等价 in ，而 &lt;&gt; all 等"
  },
  {
    "id": "sec-ch4-joins",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch4-joins",
    "module": "模块二·SQL与代数",
    "title": "4.1 连接类型与连接条件（Joined Relations）",
    "tags": "4.1 连接类型与连接条件（Joined Relations）",
    "snippet": ""
  },
  {
    "id": "sec-ch4-views",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch4-views",
    "module": "模块二·SQL与代数",
    "title": "4.2 视图（Views）、视图展开与可更新视图",
    "tags": "4.2 视图（Views）、视图展开与可更新视图",
    "snippet": "定义 ： create view v as &lt;query expression&gt; 。普通视图是“虚关系”，只保存定义，每次查询时通过 视图展开 ( View Expansion ) 替换为其定义表达式（注意不能出现递归死循环）。 物化视图 ( Materialized"
  },
  {
    "id": "sec-ch4-ic-auth",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch4-ic-auth",
    "module": "模块二·SQL与代数",
    "title": "4.3 完整性约束（Integrity Constraints）与权限管理（Authorization）",
    "tags": "4.3 完整性约束（Integrity Constraints）与权限管理（Authorization）",
    "snippet": "完整性约束 单关系约束： not null , primary key , unique(A1..Am) （允许 null）, check(P) （注意 SQL check 谓词允许为 true 或 unknown ，仅在 false 时报错！）。 参照完整性级联动作 ： on "
  },
  {
    "id": "sec-ch5-trigger",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch5-trigger",
    "module": "模块二·SQL与代数",
    "title": "5.1 JDBC / Embedded SQL、存储函数与触发器（Triggers）",
    "tags": "5.1 JDBC / Embedded SQL、存储函数与触发器（Triggers）",
    "snippet": "从编程语言访问 SQL ： JDBC (Java) / ODBC (C/C++) ：动态 SQL API，通过 Connection → Statement / PreparedStatement → ResultSet 执行。 SQL 注入 ( SQL Injection ) "
  },
  {
    "id": "sec-ch5-olap",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch5-olap",
    "module": "模块二·SQL与代数",
    "title": "5.2 递归查询（Recursive Queries）、排名窗口与 OLAP",
    "tags": "5.2 递归查询（Recursive Queries）、排名窗口与 OLAP",
    "snippet": "递归查询 ( With Recursive ) ：用于图/树结构的传递闭包（如求课程所有直接与间接先修课），由 基础查询 (Base Query) UNION 递归查询 (Recursive Query) 组成（要求单调性，不能在递归中用 not exists /聚合）： WIT"
  },
  {
    "id": "sec-ch6-basic",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch6-basic",
    "module": "模块二·SQL与代数",
    "title": "6.1 关系代数运算符全家桶（6 个基本 + 5 个附加）",
    "tags": "6.1 关系代数运算符全家桶（6 个基本 + 5 个附加）",
    "snippet": "分类 运算名称 (EN) 符号 含义 / 用基本运算等价表达 6 个基本运算 选择 Select σ p (r) 筛选满足谓词 p 的行（谓词内用逻辑尖符号 ∧, ∨, ¬ ） 投影 <spa"
  },
  {
    "id": "sec-ch6-division",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch6-division",
    "module": "模块二·SQL与代数",
    "title": "6.2 关系除法（Division `r ÷ s`）必背定义与基本运算推导",
    "tags": "6.2 关系除法（Division `r ÷ s`）必背定义与基本运算推导",
    "snippet": "📐 考试必背：关系除法 `r(R) ÷ s(S)`（其中 S ⊆ R ） 直观语义 （对应“找出选修了 所有 CS 课程的学生”等全称量词查询）： 结果模式为 R - S 。 元组 t ∈ r ÷ s ⇔ t ∈ Π R-S (r) ，且对于 s 中的 每一个 元组 t s ，拼"
  },
  {
    "id": "sec-ch6-ext",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch6-ext",
    "module": "模块二·SQL与代数",
    "title": "6.3 扩展关系代数、多重集代数与 SQL 对应",
    "tags": "6.3 扩展关系代数、多重集代数与 SQL 对应",
    "snippet": "广义投影 ( Generalized Projection ) ： Π F 1 , F 2 , …, F n (E) ，允许在投影列表中使用算术/字符串表达式（如 `salary / 12`）。 聚集运算 ( Aggregation ) ： G1, G2 𝒢 F1(A1) as "
  },
  {
    "id": "ex-3.1",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-3-1",
    "module": "模块二·SQL与代数",
    "title": "Ex 3.1: University 模式 7 连问（高频 SQL 模板全集）",
    "tags": "ex-3.1 Ex 3.1 University 模式 7 连问（高频 SQL 模板全集）",
    "snippet": "中文题意：(b) 查被 Einstein 教过的学生 ID（去重）；(d) 查工资最高的所有教师；(e) 查 2009 秋各教学班选课人数；(g) 查 2009 秋选课人数最多的教学班。 Write the following queries in SQL using the university schema: (b"
  },
  {
    "id": "ex-3.2",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-3-2",
    "module": "模块二·SQL与代数",
    "title": "Ex 3.2: 加权 GPA 计算与未选课学生除零处理",
    "tags": "ex-3.2 Ex 3.2 加权 GPA 计算与未选课学生除零处理",
    "snippet": "中文题意：利用绩点换算表求 (a) 学号 12345 的总绩点；(c) 每位学生的 ID 及 GPA（注意未选课学生的边界处理）。 Given grade_points(grade, points) and the university schema, write SQL to find: (a) total grad"
  },
  {
    "id": "ex-3.4",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-3-4",
    "module": "模块二·SQL与代数",
    "title": "Ex 3.4: 数据库增删改（UPDATE / DELETE / INSERT-SELECT）",
    "tags": "ex-3.4 Ex 3.4 数据库增删改（UPDATE / DELETE / INSERT-SELECT）",
    "snippet": "中文题意：分别写出按比例涨薪、删除从未开课的课程、按查询结果批量插入教师的 SQL。 (a) Increase salary of each Comp. Sci. instructor by 10%. (b) Delete all courses that have never been offered (not in"
  },
  {
    "id": "ex-4.1",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-4-1",
    "module": "模块二·SQL与代数",
    "title": "Ex 4.1: 外连接统计（避开 count(*) 大坑！）",
    "tags": "ex-4.1 Ex 4.1 外连接统计（避开 count(*) 大坑！）",
    "snippet": "中文题意：(a) 用外连接统计每位教师授课班数（没教课显示 0）；(b) 改用标量子查询；(d) 用外连接统计各系教师人数（0 人系也要显示）。 (a) Display all instructors (ID, name) and the number of sections taught (0 if none), u"
  },
  {
    "id": "ex-4.2",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-4-2",
    "module": "模块二·SQL与代数",
    "title": "Ex 4.2: 不用外连接改写 Left / Full Outer Join",
    "tags": "ex-4.2 Ex 4.2 不用外连接改写 Left / Full Outer Join",
    "snippet": "中文题意：只用普通自然连接、 UNION 和 NOT EXISTS 等价改写左外连接与全外连接。 Rewrite without using outer join: (a) select * from student natural left outer join takes (b) select * from stu"
  },
  {
    "id": "ex-4.3",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-4-3",
    "module": "模块二·SQL与代数",
    "title": "Ex 4.3: 左外连接不满足结合律反例构造",
    "tags": "ex-4.3 Ex 4.3 左外连接不满足结合律反例构造",
    "snippet": "中文题意：构造实例使 (r ⟕ s) ⟕ t 产生 C 为空但 D 非空的结果，并证明 r ⟕ (s ⟕ t) 不可能出现这种情况。 Given r(A,B) , s(B,C) , t(B,D) (all not null). Compare r ⟕ (s ⟕ t) vs (r ⟕ s) ⟕ t . Give an i"
  },
  {
    "id": "ex-5.8",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-5-8",
    "module": "模块二·SQL与代数",
    "title": "Ex 5.8: 编写触发器清理无账户客户",
    "tags": "ex-5.8 Ex 5.8 编写触发器清理无账户客户",
    "snippet": "中文题意：写一个触发器，当删除 account 表中某账户时，若其户主不再拥有任何其余账户，则将其从 depositor 表中删除。 On delete of an account, for each owner of the account, check if the owner has any remaining "
  },
  {
    "id": "ex-5.9",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-5-9",
    "module": "模块二·SQL与代数",
    "title": "Ex 5.9: 用 ROLLUP 表示 CUBE",
    "tags": "ex-5.9 Ex 5.9 用 ROLLUP 表示 CUBE",
    "snippet": "中文题意：只用一个 group by 子句，用 rollup 等价表示 cube(a, b, c, d) 。 Show how to express group by cube(a, b, c, d) using rollup ; your answer should have only one group by cl"
  },
  {
    "id": "ex-5.10",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-5-10",
    "module": "模块二·SQL与代数",
    "title": "Ex 5.10: 使用 RANK() 窗口函数求总分前 n 名",
    "tags": "ex-5.10 Ex 5.10 使用 RANK() 窗口函数求总分前 n 名",
    "snippet": "中文题意：利用排名函数查询总分排名前 n 的学生。 Given S(student, subject, marks) , write a query to find the top n students by total marks, by using ranking."
  },
  {
    "id": "ex-6.1",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-6-1",
    "module": "模块二·SQL与代数",
    "title": "Ex 6.1: University 模式关系代数核心写法",
    "tags": "ex-6.1 Ex 6.1 University 模式关系代数核心写法",
    "snippet": "中文题意：用关系代数写出 (a) CS系3学分课程名；(d) 最高薪教师；(e) 2009秋各班选课人数；(g) 2009秋人数最多的教学班。 Write in relational algebra: (a) Titles of Comp. Sci. courses with 3 credits. (d) All in"
  },
  {
    "id": "ex-6.2",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-6-2",
    "module": "模块二·SQL与代数",
    "title": "Ex 6.2: 不用聚集函数写“大于某公司所有员工工资”",
    "tags": "ex-6.2 Ex 6.2 不用聚集函数写“大于某公司所有员工工资”",
    "snippet": "中文题意：(b) 查不在 First Bank 工作的员工（考虑可能无业人员）；(c) 用基本关系代数查工资高于 Small Bank 所有 员工的人。 Given employee(person_name, street, city) , works(person_name, company_name, salary"
  },
  {
    "id": "ex-6.4",
    "type": "exercise",
    "page": "module2-query.html",
    "anchor": "ex-6-4",
    "module": "模块二·SQL与代数",
    "title": "Ex 6.4: 用除法 ÷ 与不用除法写出“选修全部 CS 课程的学生”",
    "tags": "ex-6.4 Ex 6.4 用除法 ÷ 与不用除法写出“选修全部 CS 课程的学生”",
    "snippet": "中文题意：(a) 用关系除法写；(b) 不用除法、仅用基本运算等价写出。 (a) Write a relational algebra expression using division (÷) to find IDs of all students who have taken all Comp. Sci. cour"
  },
  {
    "id": "ch-7",
    "type": "chapter",
    "page": "module3-design.html",
    "anchor": "ch7",
    "module": "模块三·ER与范式",
    "title": "Chapter 7: Database Design &amp; the E-R Model（E-R 模型）",
    "tags": "Chapter 7: Database Design &amp; the E-R Model（E-R 模型）",
    "snippet": "模块三·ER与范式 · Chapter 7: Database Design &amp; the E-R Model（E-R 模型）"
  },
  {
    "id": "ch-8",
    "type": "chapter",
    "page": "module3-design.html",
    "anchor": "ch8",
    "module": "模块三·ER与范式",
    "title": "Chapter 8: Relational Database Design（关系规范化理论 · ch8-li）",
    "tags": "Chapter 8: Relational Database Design（关系规范化理论 · ch8-li）",
    "snippet": "模块三·ER与范式 · Chapter 8: Relational Database Design（关系规范化理论 · ch8-li）"
  },
  {
    "id": "sec-ch7-symbols",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch7-symbols",
    "module": "模块三·ER与范式",
    "title": "7.1 核心概念、属性分类与 E-R 符号速查",
    "tags": "7.1 核心概念、属性分类与 E-R 符号速查",
    "snippet": "🎯 老师 PPT 批注（ch7.ppt） E-R 中的 R 指 Relationship （联系），而非 Relation（关系） ！ 实体 vs 实体集 ：一个具体的人（如小明）是实体 ( Entity )；所有学生的集合是实体集 ( Entity Set )。 属性表示法 ："
  },
  {
    "id": "sec-ch7-weak",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch7-weak",
    "module": "模块三·ER与范式",
    "title": "7.2 弱实体集（Weak Entity Sets）与扩展 E-R 特性",
    "tags": "7.2 弱实体集（Weak Entity Sets）与扩展 E-R 特性",
    "snippet": "弱实体集 ：自身没有足够属性构成主码，必须依赖 标识实体集 ( Identifying / Owner Entity Set ) 存在。弱实体到标识联系必须是 全参与（双线） ，且从弱实体到强实体是 多对一 。 辨析（Ex 7.7 常考） ：弱实体集在 E-R 图中 不应重复列出"
  },
  {
    "id": "sec-ch7-reduction",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch7-reduction",
    "module": "模块三·ER与范式",
    "title": "7.3 E-R 图转换为关系模式（Reduction to Relational Schemas）必背规则",
    "tags": "7.3 E-R 图转换为关系模式（Reduction to Relational Schemas）必背规则",
    "snippet": "E-R 构件 转换后的关系模式与主码规则 冗余消除（合并）原则 强实体集 直接建表，保留简单属性； 复合属性拍平 为各子属性；主码不变。 — 弱实体集 建表，包含自身所有属性 + 强实体集主码 ；主码 = (强实体主码, 分辨符) ；外码参照强实体。 标识联系集（双菱形）完全冗余"
  },
  {
    "id": "sec-ch8-fd",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-fd",
    "module": "模块三·ER与范式",
    "title": "8.1 函数依赖（FD）、Armstrong 公理与属性闭包 α +",
    "tags": "8.1 函数依赖（FD）、Armstrong 公理与属性闭包 α +",
    "snippet": "函数依赖 ( Functional Dependency , α → β ) ：若任意合法实例中两元组在 α 上取值相同，则在 β 上必相同。 平凡函数依赖 ( Trivial FD ) ：当且仅当 β ⊆ α （如 AB → A ）。 Armstrong 三大基本公理（可靠且完"
  },
  {
    "id": "sec-ch8-canonical",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-canonical",
    "module": "模块三·ER与范式",
    "title": "8.2 正则覆盖（Canonical Cover F c ）与冗余属性判定",
    "tags": "8.2 正则覆盖（Canonical Cover F c ）与冗余属性判定",
    "snippet": "📐 必背算法 2：计算正则覆盖 F c （3NF 合成算法的前置必经步！） 反复执行以下两步直到 F 不再变化： 合并同左部 ：用合并律把 α → β 1 和 α → β 2 合并为 α → β 1 β 2 。 消除冗余属性 (<span clas"
  },
  {
    "id": "sec-ch8-nf",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-nf",
    "module": "模块三·ER与范式",
    "title": "8.3 范式体系对比（1NF → 2NF → 3NF → BCNF → 4NF）",
    "tags": "8.3 范式体系对比（1NF → 2NF → 3NF → BCNF → 4NF）",
    "snippet": "<rect x=\"10\" y=\"25\" width=\"122\" height=\"125\" rx=\"9\" fill=\"#f8fafc\" s"
  },
  {
    "id": "sec-ch8-decomp",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-decomp",
    "module": "模块三·ER与范式",
    "title": "8.4 无损连接、保持依赖与 BCNF / 3NF 分解算法",
    "tags": "8.4 无损连接、保持依赖与 BCNF / 3NF 分解算法",
    "snippet": "① 无损连接检验 ( Lossless-Join ) 二元分解 R = R 1 ∪ R 2 无损 当且仅当 至少满足其一： (R 1 ∩ R 2 ) → R 1 &nbsp; 或 &nbsp; (R 1 ∩ R 2 ) → R 2 即：两表公共属性必须是至少其中一张表的<"
  },
  {
    "id": "ex-7.7",
    "type": "exercise",
    "page": "module3-design.html",
    "anchor": "ex-7-7",
    "module": "模块三·ER与范式",
    "title": "Ex 7.7: 为什么弱实体集在 E-R 图中不写出强实体的主码？",
    "tags": "ex-7.7 Ex 7.7 为什么弱实体集在 E-R 图中不写出强实体的主码？",
    "snippet": "中文题意：为什么 E-R 图中弱实体集里不显式加入标识实体集的主码属性？ Explain why the primary key of the identifying entity set should not be explicitly added as an attribute of a weak entity s"
  },
  {
    "id": "ex-7.8",
    "type": "exercise",
    "page": "module3-design.html",
    "anchor": "ex-7-8",
    "module": "模块三·ER与范式",
    "title": "Ex 7.8 &amp; 7.9 &amp; 7.10: 如何用 SQL 约束实现 1:1、N:1 及全参与约束？",
    "tags": "ex-7.8 Ex 7.8 &amp; 7.9 &amp; 7.10 如何用 SQL 约束实现 1:1、N:1 及全参与约束？",
    "snippet": "中文题意：三道连环题考察关系模式中主码/外码/ UNIQUE / NOT NULL 对基数约束和全参与约束的表达能力。 (7.8) Can primary key + foreign key on a separate relationship table sec_course enforce total partic"
  },
  {
    "id": "ex-8.1",
    "type": "exercise",
    "page": "module3-design.html",
    "anchor": "ex-8-1",
    "module": "模块三·ER与范式",
    "title": "Ex 8.1 &amp; 8.6 &amp; 8.7 &amp; 8.13: 一题贯通：候选码 + 正则覆盖 + 无损连接 + 保持依赖",
    "tags": "ex-8.1 Ex 8.1 &amp; 8.6 &amp; 8.7 &amp; 8.13 一题贯通：候选码 + 正则覆盖 + 无损连接 + 保持依赖",
    "snippet": "中文题意：经典四连问——求全部候选码、求正则覆盖、证无损分解、证不保持依赖。 Given R = (A, B, C, D, E) and F = { A → BC, CD → E, B → D, E → A } : (8.6) List all candidate keys of R. (8.7) Compute ca"
  },
  {
    "id": "ex-8.4",
    "type": "exercise",
    "page": "module3-design.html",
    "anchor": "ex-8-4",
    "module": "模块三·ER与范式",
    "title": "Ex 8.4 &amp; 8.5: 用 Armstrong 公理证明合并律与伪传递律",
    "tags": "ex-8.4 Ex 8.4 &amp; 8.5 用 Armstrong 公理证明合并律与伪传递律",
    "snippet": "中文题意：仅用自反、增补、传递三条基本公理证明合并律和伪传递律。 Use Armstrong's axioms to prove the soundness of (8.4) the union rule and (8.5) the pseudotransitivity rule."
  },
  {
    "id": "ex-8.9",
    "type": "exercise",
    "page": "module3-design.html",
    "anchor": "ex-8-9",
    "module": "模块三·ER与范式",
    "title": "Ex 8.9: 用 SQL 检验关系是否满足函数依赖 b → c",
    "tags": "ex-8.9 Ex 8.9 用 SQL 检验关系是否满足函数依赖 b → c",
    "snippet": "中文题意：写 SQL 检查关系实例 r(a, b, c) 是否违反函数依赖 b → c 。 Given R(a, b, c) (no nulls), write an SQL query to test whether the functional dependency b → c holds on relation "
  },
  {
    "id": "ex-8.17",
    "type": "exercise",
    "page": "module3-design.html",
    "anchor": "ex-8-17",
    "module": "模块三·ER与范式",
    "title": "Ex 8.17 &amp; 8.18: 证明 3NF 必为 2NF；举例 BCNF 但非 4NF",
    "tags": "ex-8.17 Ex 8.17 &amp; 8.18 证明 3NF 必为 2NF；举例 BCNF 但非 4NF",
    "snippet": "中文题意：(8.17) 证明任意 3NF 模式必满足 2NF；(8.18) 构造一个满足 BCNF 但不满足 4NF 的最简例子。 (8.17) Show that every 3NF schema is in 2NF. (8.18) Give an example of a schema R and dependen"
  },
  {
    "id": "ch-10",
    "type": "chapter",
    "page": "module4-storage-query.html",
    "anchor": "ch10",
    "module": "模块四·索引与优化",
    "title": "Chapter 10: Storage and File Structure（存储与文件结构）",
    "tags": "Chapter 10: Storage and File Structure（存储与文件结构）",
    "snippet": "模块四·索引与优化 · Chapter 10: Storage and File Structure（存储与文件结构）"
  },
  {
    "id": "ch-11",
    "type": "chapter",
    "page": "module4-storage-query.html",
    "anchor": "ch11",
    "module": "模块四·索引与优化",
    "title": "Chapter 11: Indexing and Hashing（索引与散列 · ch11-li）",
    "tags": "Chapter 11: Indexing and Hashing（索引与散列 · ch11-li）",
    "snippet": "模块四·索引与优化 · Chapter 11: Indexing and Hashing（索引与散列 · ch11-li）"
  },
  {
    "id": "ch-12",
    "type": "chapter",
    "page": "module4-storage-query.html",
    "anchor": "ch12",
    "module": "模块四·索引与优化",
    "title": "Chapter 12: Query Processing（查询处理与 I/O 代价 · ch12-li）",
    "tags": "Chapter 12: Query Processing（查询处理与 I/O 代价 · ch12-li）",
    "snippet": "模块四·索引与优化 · Chapter 12: Query Processing（查询处理与 I/O 代价 · ch12-li）"
  },
  {
    "id": "ch-13",
    "type": "chapter",
    "page": "module4-storage-query.html",
    "anchor": "ch13",
    "module": "模块四·索引与优化",
    "title": "Chapter 13: Query Optimization（查询优化 · ch13-li）",
    "tags": "Chapter 13: Query Optimization（查询优化 · ch13-li）",
    "snippet": "模块四·索引与优化 · Chapter 13: Query Optimization（查询优化 · ch13-li）"
  },
  {
    "id": "sec-ch10-disk",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch10-disk",
    "module": "模块四·索引与优化",
    "title": "10.1 磁盘访问模型与缓冲区管理（Disk &amp; Buffer Manager）",
    "tags": "10.1 磁盘访问模型与缓冲区管理（Disk &amp; Buffer Manager）",
    "snippet": "🎯 老师 PPT 课堂小结（ch10-li.ppt Slide 9） 最小单位区分（高频选择/填空） ： 磁头与磁盘读写最小单位 = 扇区 ( Sector ) ； 内存与磁盘交换信息最小单位 = 块 ( Block / Page ) ，1 block = 多个连续 sector"
  },
  {
    "id": "sec-ch10-records",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch10-records",
    "module": "模块四·索引与优化",
    "title": "10.2 记录与文件组织（Records &amp; Slotted-Page）",
    "tags": "10.2 记录与文件组织（Records &amp; Slotted-Page）",
    "snippet": "定长记录 ( Fixed-Length Records ) ：删除记录有三种方法：① 后续记录全部前移（开销大）；② 最后一条记录移至空位（破坏顺序）；③ 空闲链表 ( Free List ) （文件头存第一个空槽指针，空槽内串接下一个空槽，推荐！）。 变长记录 ( Variab"
  },
  {
    "id": "sec-ch11-ordered",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch11-ordered",
    "module": "模块四·索引与优化",
    "title": "11.1 有序索引核心辨析（Primary vs Secondary / Dense vs Sparse）",
    "tags": "11.1 有序索引核心辨析（Primary vs Secondary / Dense vs Sparse）",
    "snippet": "维度 概念对比 核心特征与考试必考规则 物理顺序关系 主索引 / 聚集索引 ( Primary / Clustering Index ) vs 辅助索引 / 非聚集索引 ( Secondary Index ) • 主索引 ：索"
  },
  {
    "id": "sec-ch11-bplus",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch11-bplus",
    "module": "模块四·索引与优化",
    "title": "11.2 B+ 树索引（必考计算与画图！）",
    "tags": "11.2 B+ 树索引（必考计算与画图！）",
    "snippet": "📐 必背：阶数（指针数）为 n 的 B+ 树节点容量表 节点类型 最少指针数 最多指针数 最少搜索码数 (Keys) 最多搜索码数 (Keys) 根节点 ( Root ) （非"
  },
  {
    "id": "sec-ch11-hash",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch11-hash",
    "module": "模块四·索引与优化",
    "title": "11.3 静态散列（Static Hashing）vs 有序索引",
    "tags": "11.3 静态散列（Static Hashing）vs 有序索引",
    "snippet": "散列溢出 ( Bucket Overflow ) 原因：桶数不足或数据倾斜 ( Skew )。解决方法： 闭地址法（溢出桶链 Overflow Chaining ，数据库最常用） vs 开地址法（线性探测，删除麻烦，数据库少用）。 静态散列缺点 ：桶数固定，数据增长后性能急剧下降"
  },
  {
    "id": "sec-ch12-sel",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch12-sel",
    "module": "模块四·索引与优化",
    "title": "12.1 查询处理三步与选择算法 A1–A6 代价速查表",
    "tags": "12.1 查询处理三步与选择算法 A1–A6 代价速查表",
    "snippet": "查询处理三步骤： ① Parsing and translation （语法解析转关系代数）→ ② Optimization （选最优执行计划）→ ③ Evaluation （执行引擎求值）。记 t T = 传 1 块时间， t S = 寻道 1 次时间， b r = 表 r 块"
  },
  {
    "id": "sec-ch12-sort-join",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch12-sort-join",
    "module": "模块四·索引与优化",
    "title": "12.2 外部归并排序（External Sort-Merge）与五大 Join 算法代价",
    "tags": "12.2 外部归并排序（External Sort-Merge）与五大 Join 算法代价",
    "snippet": "📐 必背公式：外部归并排序（内存 M 块，关系共 b r 块） 阶段 1（生成初始有序归并段 Runs） ：每段占 M 块，共产生 N = ⌈ b r / M ⌉ 个初始段（读写各 b r 块，寻道 2⌈ b r / M ⌉ ）。 阶段 2（多路归"
  },
  {
    "id": "sec-ch13-equiv",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch13-equiv",
    "module": "模块四·索引与优化",
    "title": "13.1 关系代数等价变换规则（Equivalence Rules）",
    "tags": "13.1 关系代数等价变换规则（Equivalence Rules）",
    "snippet": "📐 高频等价规则（启发式优化两大核心：尽早选择、尽早投影！） 选择拆分（合取级联） ： σ θ 1 ∧ θ 2 (E) = σ θ 1 (σ θ 2 (E)) 。 选择交换 ： σ θ 1 (σ θ 2 (E)) = σ θ 2 (σ θ 1 (E))</spa"
  },
  {
    "id": "sec-ch13-size",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch13-size",
    "module": "模块四·索引与优化",
    "title": "13.2 统计信息、结果集大小估算与左深树",
    "tags": "13.2 统计信息、结果集大小估算与左深树",
    "snippet": "数据字典统计量： n r （元组数）、 b r （块数）、 f r （阻塞因子，每块元组数， b r = ⌈ n r / f r ⌉ ）、 V(A, r) （属性 A 在 r 中的 不同取值个数 ；若 A 是码则 V(A,r) = n r ）。直方图分 等宽 (<span cla"
  },
  {
    "id": "ex-10.4",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-10-4",
    "module": "模块四·索引与优化",
    "title": "Ex 10.4: 定长记录删除三种方式的权衡比较",
    "tags": "ex-10.4 Ex 10.4 定长记录删除三种方式的权衡比较",
    "snippet": "中文题意：对比定长记录文件删除操作的三种实现方式优缺点。 Compare the three methods for deleting a record from a fixed-length record file: (a) shift subsequent records up, (b) move last rec"
  },
  {
    "id": "ex-11.1",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-11-1",
    "module": "模块四·索引与优化",
    "title": "Ex 11.1 &amp; 11.2: 为什么不能给每个属性建索引？能否建两个主索引？",
    "tags": "ex-11.1 Ex 11.1 &amp; 11.2 为什么不能给每个属性建索引？能否建两个主索引？",
    "snippet": "中文题意：简述不给所有属性建索引的原因，以及一张表能否同时拥有两个不同搜索码的主索引。 (11.1) Why is it not desirable to maintain an index on every attribute of every relation? (11.2) Is it possible in g"
  },
  {
    "id": "ex-11.3",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-11-3",
    "module": "模块四·索引与优化",
    "title": "Ex 11.3 &amp; 11.4: 按升序构造 B+ 树 (n=4, 6, 8) 并执行插入 9, 10, 8",
    "tags": "ex-11.3 Ex 11.3 &amp; 11.4 按升序构造 B+ 树 (n=4, 6, 8) 并执行插入 9, 10, 8",
    "snippet": "中文题意：对质数序列依次插入构造 n=4（每节点最多 3 个键、4 个指针）的 B+ 树，再依次插入 9、10、8。 Construct a B+-tree for the set of key values (2, 3, 5, 7, 11, 17, 19, 23, 29, 31) assuming each node"
  },
  {
    "id": "ex-12.3",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-12-3",
    "module": "模块四·索引与优化",
    "title": "Ex 12.3: 四大 Join 策略 I/O 代价综合计算",
    "tags": "ex-12.3 Ex 12.3 四大 Join 策略 I/O 代价综合计算",
    "snippet": "中文题意：先算两表块数，再用四种 Join 算法分别计算块传输次数。 Given r1(A,B,C) (20,000 tuples, 25 tuples/block) and r2(C,D,E) (45,000 tuples, 30 tuples/block), estimate block transfers for"
  },
  {
    "id": "ex-12.6",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-12-6",
    "module": "模块四·索引与优化",
    "title": "Ex 12.6 / 13.6: 带否定 ¬ 的选择条件能否利用 B+ 树索引？",
    "tags": "ex-12.6 Ex 12.6 / 13.6 带否定 ¬ 的选择条件能否利用 B+ 树索引？",
    "snippet": "中文题意：用德摩根律化简否定条件，判断哪些能用 B+ 树索引。 Given a B+-tree index on building of department , how to handle: (a) σ ¬(building &lt; 'Watson') ; (b) σ ¬(building = 'Watson') "
  },
  {
    "id": "ex-13.2",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-13-2",
    "module": "模块四·索引与优化",
    "title": "Ex 13.2: 构造反例证明 5 组关系代数表达式【不等价】",
    "tags": "ex-13.2 Ex 13.2 构造反例证明 5 组关系代数表达式【不等价】",
    "snippet": "中文题意：分别举反例说明投影不能分配进差集、选择不能随便下推穿过 MAX、选择不能随便下推到左外连接右表。 Give relation instances showing the following pairs are not equivalent: (a) Π A (R − S) vs Π A (R) − Π A ("
  },
  {
    "id": "ex-13.5",
    "type": "exercise",
    "page": "module4-storage-query.html",
    "anchor": "ex-13-5",
    "module": "模块四·索引与优化",
    "title": "Ex 13.4 &amp; 13.5: 三表自然连接大小估算与最优连接顺序",
    "tags": "ex-13.5 Ex 13.4 &amp; 13.5 三表自然连接大小估算与最优连接顺序",
    "snippet": "中文题意：分别在“有主码”和“无主码给定 V(A,r) ”两种条件下估算三表连接结果行数并选最优顺序。 Given r1(A,B,C) (1000 tuples), r2(C,D,E) (1500 tuples), r3(E,F) (750 tuples). (13.4) If primary keys are A, "
  },
  {
    "id": "ch-14",
    "type": "chapter",
    "page": "module5-txn-recovery.html",
    "anchor": "ch14",
    "module": "模块五·事务与恢复",
    "title": "Chapter 14: Transactions（事务 · ch14-li）",
    "tags": "Chapter 14: Transactions（事务 · ch14-li）",
    "snippet": "模块五·事务与恢复 · Chapter 14: Transactions（事务 · ch14-li）"
  },
  {
    "id": "ch-15",
    "type": "chapter",
    "page": "module5-txn-recovery.html",
    "anchor": "ch15",
    "module": "模块五·事务与恢复",
    "title": "Chapter 15: Concurrency Control（并发控制 · ch15-li）",
    "tags": "Chapter 15: Concurrency Control（并发控制 · ch15-li）",
    "snippet": "模块五·事务与恢复 · Chapter 15: Concurrency Control（并发控制 · ch15-li）"
  },
  {
    "id": "ch-16",
    "type": "chapter",
    "page": "module5-txn-recovery.html",
    "anchor": "ch16",
    "module": "模块五·事务与恢复",
    "title": "Chapter 16: Recovery System（故障恢复系统 · ch16-li）",
    "tags": "Chapter 16: Recovery System（故障恢复系统 · ch16-li）",
    "snippet": "模块五·事务与恢复 · Chapter 16: Recovery System（故障恢复系统 · ch16-li）"
  },
  {
    "id": "sec-ch14-acid",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch14-acid",
    "module": "模块五·事务与恢复",
    "title": "14.1 事务 ACID 性质与状态转换图",
    "tags": "14.1 事务 ACID 性质与状态转换图",
    "snippet": "英文术语 (必背) 严谨定义（英文卷标准表述） 负责保障的系统组件 A — Atomicity 原子性 Either all operations of the transaction are properly reflected in the database, or none"
  },
  {
    "id": "sec-ch14-serial",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch14-serial",
    "module": "模块五·事务与恢复",
    "title": "14.2 冲突可串行化（Conflict Serializability）与前驱图必考判定法",
    "tags": "14.2 冲突可串行化（Conflict Serializability）与前驱图必考判定法",
    "snippet": "📐 必考大题模板：前驱图（Precedence Graph）判冲突可串行化 冲突指令 ( Conflicting Instructions ) ：来自 不同事务 T i , T j 、访问 同一个数据项 Q 、且 至少有一个是 write 的指令对（即 R-W、W-R、W-W 冲"
  },
  {
    "id": "sec-ch14-recov",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch14-recov",
    "module": "模块五·事务与恢复",
    "title": "14.3 可恢复性、无级联调度与 SQL-92 隔离级别",
    "tags": "14.3 可恢复性、无级联调度与 SQL-92 隔离级别",
    "snippet": "可恢复 vs 无级联（必考区分！） 可恢复调度 ( Recoverable Schedule ) ：若 T j 读了 T i 写的数据，则 T i 的 commit 必须在 T j 的 commit 之前 。（否则 T j<"
  },
  {
    "id": "sec-ch15-2pl",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch15-2pl",
    "module": "模块五·事务与恢复",
    "title": "15.1 封锁协议、两阶段锁（2PL 家族）与树协议",
    "tags": "15.1 封锁协议、两阶段锁（2PL 家族）与树协议",
    "snippet": "锁模式与相容矩阵 ：共享锁 S-lock （只读，S 与 S 相容）和排他锁 X-lock （读写，X 与 S/X 均不相容）。 锁协议的缺陷 ：普通加锁可能导致 死锁 ( Deadlock ) 或 饿死 ( Starvation ) （解决方案：先来先服务排队，有 X 锁请求等"
  },
  {
    "id": "sec-ch15-deadlock",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch15-deadlock",
    "module": "模块五·事务与恢复",
    "title": "15.2 死锁处理（预防 / 检测 / 恢复）与多粒度封锁",
    "tags": "15.2 死锁处理（预防 / 检测 / 恢复）与多粒度封锁",
    "snippet": "死锁预防 ( Deadlock Prevention ) 基于时间戳 TS(T i ) （ 越小越老 older ，越大越年轻 younger）的两大抢占策略（🔥 极易考反，必背口诀！）： Wait-Die（老等少死，非抢占 Non-preemptive ） ： 老事务等年轻事务"
  },
  {
    "id": "sec-ch16-log",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch16-log",
    "module": "模块五·事务与恢复",
    "title": "16.1 故障分类、存储层级与日志修改策略",
    "tags": "16.1 故障分类、存储层级与日志修改策略",
    "snippet": "三类故障 ：事务故障（逻辑错/系统错死锁）、系统崩溃 ( System Crash ，假设 Fail-stop 非易失存储内容不损坏)、磁盘故障 ( Disk Failure ，靠校验和检测 + 归档转储恢复)。 三种存储介质 ：易失 ( Volatile : 内存/缓存)、非易"
  },
  {
    "id": "sec-ch16-ckpt",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch16-ckpt",
    "module": "模块五·事务与恢复",
    "title": "16.2 检查点（Checkpoints）与两阶段崩溃恢复算法（必考大题！）",
    "tags": "16.2 检查点（Checkpoints）与两阶段崩溃恢复算法（必考大题！）",
    "snippet": "执行检查点 4 步（静止检查点） ：① 把主存中所有日志记录输出到稳定存储；② 把所有脏缓冲块 ( modified buffer blocks ) 输出到磁盘；③ 将 &lt;checkpoint L&gt; 写入稳定存储（ L 为此刻正在活动的事务列表 ）；④ 执行期间暂停所"
  },
  {
    "id": "ex-14.7",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-14-7",
    "module": "模块五·事务与恢复",
    "title": "Ex 14.7: 无级联调度的定义与权衡",
    "tags": "ex-14.7 Ex 14.7 无级联调度的定义与权衡",
    "snippet": "中文题意：定义无级联调度，说明为何希望调度无级联，以及什么情况下可以允许非无级联调度。 What is a cascadeless schedule? Why is cascadelessness of schedules desirable? Are there any circumstances under whi"
  },
  {
    "id": "ex-14.8",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-14-8",
    "module": "模块五·事务与恢复",
    "title": "Ex 14.8: 丢失更新异常（Lost Update）在 Read Committed vs Repeatable Read 的表现",
    "tags": "ex-14.8 Ex 14.8 丢失更新异常（Lost Update）在 Read Committed vs Repeatable Read 的表现",
    "snippet": "中文题意：构造丢失更新调度，并说明为何 Read Committed 允许它而 Repeatable Read 阻止它。 (a) Give a schedule illustrating the Lost Update anomaly. (b) Show it can occur under Read Committe"
  },
  {
    "id": "ex-15.1",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-15-1",
    "module": "模块五·事务与恢复",
    "title": "Ex 15.1: 证明：两阶段封锁（2PL）一定保证冲突可串行化",
    "tags": "ex-15.1 Ex 15.1 证明：两阶段封锁（2PL）一定保证冲突可串行化",
    "snippet": "中文题意：用反证法证明遵守 2PL 的调度必定冲突可串行化，且等价串行顺序与锁点顺序一致。 Show that the two-phase locking protocol ensures conflict serializability, and that transactions can be serialized"
  },
  {
    "id": "ex-15.2",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-15-2",
    "module": "模块五·事务与恢复",
    "title": "Ex 15.2 &amp; 15.5: 2PL 产生死锁的实例 &amp; 2PL 与树协议互不包含的实例",
    "tags": "ex-15.2 Ex 15.2 &amp; 15.5 2PL 产生死锁的实例 &amp; 2PL 与树协议互不包含的实例",
    "snippet": "中文题意：(15.2) 构造遵守 2PL 却死锁的调度；(15.5) 构造树协议允许但 2PL 不允许、以及 2PL 允许但树协议不允许的调度。 (15.2) Give two transactions obeying 2PL that lead to deadlock. (15.5) Given a tree A →"
  },
  {
    "id": "ex-16.1",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-16-1",
    "module": "模块五·事务与恢复",
    "title": "Ex 16.1: 为什么 Undo 必须逆向扫描，而 Redo 必须正向扫描？",
    "tags": "ex-16.1 Ex 16.1 为什么 Undo 必须逆向扫描，而 Redo 必须正向扫描？",
    "snippet": "中文题意：解释为何 Undo 阶段要逆序处理日志，而 Redo 阶段要顺序处理日志。 Explain why log records for transactions on the undo-list must be processed in reverse order, whereas redo is perform"
  },
  {
    "id": "ex-16.2",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-16-2",
    "module": "模块五·事务与恢复",
    "title": "Ex 16.2: 检查点机制的作用及频率对性能/崩溃恢复/磁盘故障的影响",
    "tags": "ex-16.2 Ex 16.2 检查点机制的作用及频率对性能/崩溃恢复/磁盘故障的影响",
    "snippet": "中文题意：检查点的作用是什么？检查点频率提高对正常运行性能、系统崩溃恢复时间、磁盘介质故障恢复时间各有什么影响？ Explain the purpose of the checkpoint mechanism. How does checkpoint frequency affect: (1) normal perfo"
  },
  {
    "id": "ex-16.5",
    "type": "exercise",
    "page": "module5-txn-recovery.html",
    "anchor": "ex-16-5",
    "module": "模块五·事务与恢复",
    "title": "Ex 16.5 &amp; 16.7: 延迟修改不需要旧值的原因 &amp; 不记录 Undo 补偿日志导致的数据丢失反例",
    "tags": "ex-16.5 Ex 16.5 &amp; 16.7 延迟修改不需要旧值的原因 &amp; 不记录 Undo 补偿日志导致的数据丢失反例",
    "snippet": "中文题意：(16.5) 延迟修改为何不需要旧值？(16.7) 举例说明如果事务回滚时不写补偿日志和 &lt;T abort&gt; ，崩溃恢复时会发生什么灾难？ (16.5) Under deferred modification, is the old-value part of an update log reco"
  },
  {
    "id": "prof-scope",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "prof-scope",
    "module": "考前速查",
    "title": "🎯 一、老师 PPT 明确划重点与“了解”项总览",
    "tags": "🎯 一、老师 PPT 明确划重点与“了解”项总览",
    "snippet": "考前速查 · 🎯 一、老师 PPT 明确划重点与“了解”项总览"
  },
  {
    "id": "formulas",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "formulas",
    "module": "考前速查",
    "title": "📐 二、7 大必考计算与推导公式速查",
    "tags": "📐 二、7 大必考计算与推导公式速查",
    "snippet": "考前速查 · 📐 二、7 大必考计算与推导公式速查"
  },
  {
    "id": "comparisons",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "comparisons",
    "module": "考前速查",
    "title": "⚖️ 三、高频易混淆概念对比表",
    "tags": "⚖️ 三、高频易混淆概念对比表",
    "snippet": "考前速查 · ⚖️ 三、高频易混淆概念对比表"
  },
  {
    "id": "glossary",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "glossary",
    "module": "考前速查",
    "title": "🔤 四、英文期末试卷必识核心术语表（60+ 词）",
    "tags": "🔤 四、英文期末试卷必识核心术语表（60+ 词）",
    "snippet": "考前速查 · 🔤 四、英文期末试卷必识核心术语表（60+ 词）"
  }
];
