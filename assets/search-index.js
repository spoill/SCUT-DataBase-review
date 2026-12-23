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
    "title": "1.1 两份名单上的院系不同，该信哪一份？ · 文件处理系统与数据库管理系统",
    "tags": "1.1 文件处理系统的 7 大缺陷（Drawbacks of File-Processing Systems） 文件处理系统与数据库管理系统 · DBMS 教务处和图书馆各存了一份学生名单。林夏从数学系转到计算机系，教务处改好了，图书馆却还在给她发数学系的通知。两份名单重复记录了同一件事，这叫 数据冗余 。两边的记录对不上，就发生了 数据不一致 。 可以把学号、姓名和院系集中存进一张学生表。两边都按学号查询，转系时只改一行。这样组织起来的数据叫 数据库 ，负责保存、查询、检查规则和控制访问的软件叫 数据库管理系统 （DBMS）。 再想一步。最后一个选课名额只剩一席，两个人同时按下提交，哪怕共用一张表，也可能都看到“剩余 1”。这就需要系统协调同时发生的操作，称为 并发控制 。 文件分散保存时，哪些问题需要程序自己处理？",
    "snippet": "教务处和图书馆各存了一份学生名单。林夏从数学系转到计算机系，教务处改好了，图书馆却还在给她发数学系的通知。两份名单重复记录了同一件事，这叫 数据冗余 。两边的记录对不上，就发生了 数据不一…"
  },
  {
    "id": "sec-ch1-abstraction",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch1-abstraction",
    "module": "模块一·基础模型",
    "title": "1.2 同一张学生表，为什么每个人看到的都不同？ · 三级抽象与数据独立性",
    "tags": "1.2 三级抽象（Levels of Abstraction）与数据独立性 三级抽象与数据独立性 · Levels of Abstraction 顺着一次查成绩的操作往下看。每一层都可以隐藏下一层的一些细节。 视图层 决定你能看到什么。林夏登录后，只看到自己的课程名和成绩。 逻辑层 描述系统保存了什么。学生和选课分成两张表，通过学号关联，表里还存着其他人的记录。 物理层 处理记录放在哪里、怎样把它读出来。系统可以整表查找，也可以为学号建一个方便定位的索引。 加了索引，查成绩的语句照旧，这体现了 物理数据独立性 。如果把一张大表拆成两张，还能通过视图给旧程序提供原来的列，就体现了 逻辑数据独立性 。判断时，先找发生变化的那一层。 对照图中的三层，看看谁需要知道存储方式",
    "snippet": "顺着一次查成绩的操作往下看。每一层都可以隐藏下一层的一些细节。"
  },
  {
    "id": "sec-ch1-ddl-dml",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch1-ddl-dml",
    "module": "模块一·基础模型",
    "title": "1.3 建一张表和填一行数据，分别做了什么？ · 定义与操作数据",
    "tags": "1.3 数据库语言（DDL / DML）与系统架构 定义与操作数据 · DDL / DML 把数据库的操作写成文字，就能交给数据库管理系统执行。这里用的语言叫 SQL。按顺序读下面三条语句，分号标记一条语句的结束。 CREATE TABLE Student (sid VARCHAR(8) PRIMARY KEY, name VARCHAR(30)); INSERT INTO Student (sid, name) VALUES ('S1', '林夏'); SELECT name FROM Student WHERE sid = 'S1'; 第一句规定两列怎么存，学号最多 8 个字符，并用它唯一标识一名学生。这是 定义结构 （DDL），执行完表里还没有人。第二句写入一行，第三句按学号读出“林夏”。后两句都在 操作数据 （DML）。 查询只写了“要谁的姓名”。究竟逐行看还是通过索引找，由系统选择。下面的查询处理器和存储管理器分别负责安排操作和实际读写。 从一条 SQL 看数据库内部的分工",
    "snippet": "把数据库的操作写成文字，就能交给数据库管理系统执行。这里用的语言叫 SQL。按顺序读下面三条语句，分号标记一条语句的结束。"
  },
  {
    "id": "sec-ch2-schema-instance",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-schema-instance",
    "module": "模块一·基础模型",
    "title": "2.1 表里有三行，为什么分数可以有一百零一种？ · 关系、元组、属性与域",
    "tags": "2.1 关系模式、关系实例与域（Schema, Instance &amp; Domain） 关系、元组、属性与域 · Relation / Tuple / Attribute / Domain 从这里开始，用一个简化的选课系统。每学期每人每门课最多选一次。DB 代表数据库，OS 代表操作系统。分数限于 0 到 100 的整数，尚未录入时用 NULL 标记。 Student · 每行一位学生 sid 学号 name 姓名 dept 院系 S1 林夏 计算机 S2 周宁 数学 S3 许安 计算机 Enroll · 每行一次选课 sid 学号 cid 课程号 score 分数 S1 DB 90 S1 OS 70 S2 DB NULL 在选课表中，横着读一行 (S1, DB, 90) ，就是一条完整记录，叫 元组 。竖着读一列，例如分数，就是一个 属性 。已知分数只有 90 和 70，但允许的 101 个整数构成了分数的 域 。 把所有数据行擦掉，表名、列名和类型还在，这套定义叫 模式 。此刻有哪些行，叫 实例 。把周宁的分数从 NULL 改为 85，只改变实例。下文的 R 表示模式，r 表示它的一份实例。 把表格翻译成关系模型的记号",
    "snippet": "从这里开始，用一个简化的选课系统。每学期每人每门课最多选一次。DB 代表数据库，OS 代表操作系统。分数限于 0 到 100 的整数，尚未录入时用 NULL 标记。"
  },
  {
    "id": "sec-ch2-keys",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-keys",
    "module": "模块一·基础模型",
    "title": "2.2 学号能认出一个人，能认出一次选课吗？ · 超码、候选码、主码与外码",
    "tags": "2.2 码体系与参照完整性（Keys &amp; Referential Integrity） 超码、候选码、主码与外码 · Keys 看上面的两张表。学校保证学号唯一，即使又来了一位叫林夏的同学，也能用学号区分她们。在学生表里，用“学号＋姓名”当然也能找到一个人，但姓名可以删掉。 先问能否唯一定位。 能定位的列组合叫超码。“学号”和“学号＋姓名”都是学生表的超码。 再试着删列。 删掉任一列就失去唯一性，才叫候选码。在选课表里，S1 选了两门课，DB 也有两人选，所以要合用 (sid, cid) 。 最后看用途。 选定这个组合做选课表的主码。其中的 sid 还要指向学生表里已有的学号，这一列同时承担外码的作用。 尝试再插入 (S1, DB, 88) 会撞上主码。插入 (S9, DB, 88) 则会因查不到学生 S9 而违反外码约束。这是两种不同的错误。 四种码的正式定义与判断依据",
    "snippet": "看上面的两张表。学校保证学号唯一，即使又来了一位叫林夏的同学，也能用学号区分她们。在学生表里，用“学号＋姓名”当然也能找到一个人，但姓名可以删掉。"
  },
  {
    "id": "sec-ch2-university",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-university",
    "module": "模块一·基础模型",
    "title": "2.3 怎样从学生姓名查到他选的课程名？ · 大学数据库模式",
    "tags": "2.3 教材全程核心模式：University Database Schema 大学数据库模式 · University Database Schema 教材把例子细化了。同一门课每年都可能开，甚至同一学期也能分几个班。 course 描述课程本身， section 描述某学期的一个具体教学班， takes 记录谁选了哪个班。 读图时先找所需的两列。姓名在 student.name ，课程名在 course.title 。从 student 的 ID 找到 takes 中该生的记录，再用其中的 course_id 找到 course，就能读出课程名。若要查上课时间，还要用课程号、班号、学期和年份一起匹配 section。 沿着外码箭头读图，下划线标出主码",
    "snippet": "教材把例子细化了。同一门课每年都可能开，甚至同一学期也能分几个班。 course 描述课程本身， section 描述某学期的一个具体教学班， takes 记录谁选了哪个班。"
  },
  {
    "id": "sec-ch2-ops",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ch2-ops",
    "module": "模块一·基础模型",
    "title": "2.4 两张三行的表合起来，有几行？ · 笛卡尔积、选择、投影与连接",
    "tags": "2.4 关系运算的属性数与元组数规律（PPT 小结） 笛卡尔积、选择、投影与连接 · Relational Operations 先想象给每位学生发一份完整的选课记录清单。三位学生各配三条记录，得到 3 × 3 = 9 个组合，这就是 笛卡尔积 。其中会出现“许安配上林夏的 DB 成绩”这样的错误配对。 只保留学号相同的组合 姓名 课程号 分数 林夏 DB 90 林夏 OS 70 周宁 DB NULL 再只取姓名，按集合去重 姓名 林夏 周宁 用学号相等作条件把两表 连接 ，只剩三行。许安没有选课，所以没有匹配。按条件筛行叫 选择 ，只留下想看的列叫 投影 。右表按关系代数的集合规则合并重复姓名，SQL 中要明确写 DISTINCT 才有同样的效果。 先数列，再数行",
    "snippet": "先想象给每位学生发一份完整的选课记录清单。三位学生各配三条记录，得到 3 × 3 = 9 个组合，这就是 笛卡尔积 。其中会出现“许安配上林夏的 DB 成绩”这样的错误配对。"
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
    "title": "3.1 哪些课至少有两人选？ · SQL 查询顺序",
    "tags": "3.1 DDL 基础与 SQL 关键字逻辑执行顺序 SQL 查询顺序 · WHERE / GROUP BY / HAVING 用下面两张小表做实验。DB 是数据库，OS 是操作系统。每行选课记录代表一位学生在本学期选了一门课。周宁已经选课，成绩还没录入。 Student · 每行一位学生 sid 学号 name 姓名 dept 院系 S1 林夏 计算机 S2 周宁 数学 S3 许安 计算机 Enroll · 每行一次选课 sid 学号 cid 课程号 score 分数 S1 DB 90 S1 OS 70 S2 DB NULL SELECT cid, COUNT(*) AS students FROM Enroll WHERE cid IN ('DB', 'OS') GROUP BY cid HAVING COUNT(*) >= 2; 先读 FROM 和 WHERE 。从 Enroll 取数据，只考虑 DB 和 OS，两门课合计三行。 GROUP BY cid 把相同课程号的记录放在一组。DB 组两行，OS 组一行。 COUNT(*) 数每组的行。 HAVING 筛掉人数不足两人的组。最后看 SELECT 要显示的列，结果只有一行 DB，2 。AS 给人数列起名叫 students。 要筛一条选课记录，用 WHERE。要筛一整组计算出来的人数，用 HAVING。这是理解查询结果的逻辑顺序，数据库实际执行时可以调整步骤。 建表时的类型选择与查询各子句的作用",
    "snippet": "用下面两张小表做实验。DB 是数据库，OS 是操作系统。每行选课记录代表一位学生在本学期选了一门课。周宁已经选课，成绩还没录入。"
  },
  {
    "id": "sec-ch3-null-agg",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch3-null-agg",
    "module": "模块二·SQL与代数",
    "title": "3.2 两个人选了课，平均分为什么是 90？ · 空值与聚集函数",
    "tags": "3.2 空值与三值逻辑（Three-Valued Logic）及聚集函数 空值与聚集函数 · NULL / Three-Valued Logic SELECT COUNT(*), COUNT(score), AVG(score) FROM Enroll WHERE cid = 'DB'; 用两种情况对照计算 DB 的两份成绩 COUNT(*) COUNT(score) AVG(score) 90 和 NULL 2 1 90 90 和 0 2 2 45 第一行中，系统知道周宁选了课，所以人数是 2。能参与平均的成绩只有林夏的 90，分母是 1。给周宁填上 0 就作出了新的判断，平均分随之变为 45。 若问“周宁及格了吗”，现在无法回答。 score >= 60 和 score < 60 对这行都得到 unknown 。WHERE 只保留结果为真的行，所以查缺考或待录入的名单要单独写 score IS NULL ，再按业务区分原因。 遇到未知值时，如何计算逻辑表达式和统计量",
    "snippet": "SELECT COUNT(*), COUNT(score), AVG(score) FROM Enroll WHERE cid = 'DB';"
  },
  {
    "id": "sec-ch3-subquery",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch3-subquery",
    "module": "模块二·SQL与代数",
    "title": "3.3 谁还没选数据库？ · 嵌套查询与存在性判断",
    "tags": "3.3 嵌套子查询、全称量词与数据修改陷阱 嵌套查询与存在性判断 · EXISTS / NOT EXISTS 先列出所有学生，再逐人核对有没有对应的 DB 选课记录。从学生表开始很重要，否则从未选课的许安一开始就不在名单上。 SELECT s.name FROM Student AS s WHERE NOT EXISTS ( SELECT 1 FROM Enroll AS e WHERE e.sid = s.sid AND e.cid = 'DB' ); 把外层的学号代进内层。S1 能找到 DB，S2 也能找到，即使分数为空也算选过。轮到 S3，一行都找不到， NOT EXISTS 成立，结果是 许安 。内层写 1 是因为这里只关心是否有行。 把题目改成“选齐了全部必修课”，可以问两遍“有没有”。先找出这个人没选的必修课，再检查这样的课是否一门也没有。 第 6.2 节 会把这个过程画成表。 集合比较、全称条件与修改语句",
    "snippet": "先列出所有学生，再逐人核对有没有对应的 DB 选课记录。从学生表开始很重要，否则从未选课的许安一开始就不在名单上。"
  },
  {
    "id": "sec-ch4-joins",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch4-joins",
    "module": "模块二·SQL与代数",
    "title": "4.1 没选课的许安，怎样也出现在名单上？ · 内连接与外连接",
    "tags": "4.1 连接类型与连接条件（Joined Relations） 内连接与外连接 · INNER JOIN / LEFT JOIN 把学生表放在左边，按学号去右边的选课表找 DB 记录。用 LEFT JOIN 时，即使没找到匹配，系统也会保留左边的学生，并给右边各列补 NULL。 SELECT s.name, e.cid, e.score FROM Student AS s LEFT JOIN Enroll AS e ON s.sid = e.sid AND e.cid = 'DB'; 查询结果 姓名 课程号 成绩 林夏 DB 90 周宁 DB NULL 许安 NULL NULL 注意最后两行。周宁有课程号，说明选过课。许安连课程号也为空，表示没有匹配记录。仅凭分数这一列分不清这两种情况。 如果把 e.cid = 'DB' 移到 WHERE，补好空值后才筛选，许安就会被过滤掉。 ON 决定怎样配对，WHERE 决定配完后保留哪些行。 四种连接各会保留哪一边 许安 左连接 右连接 全连接 左外连接 右外连接",
    "snippet": "把学生表放在左边，按学号去右边的选课表找 DB 记录。用 LEFT JOIN 时，即使没找到匹配，系统也会保留左边的学生，并给右边各列补 NULL。"
  },
  {
    "id": "sec-ch4-views",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch4-views",
    "module": "模块二·SQL与代数",
    "title": "4.2 每次都要重写同一段查询吗？ · 普通视图与物化视图",
    "tags": "4.2 视图（Views）、视图展开与可更新视图 普通视图与物化视图 · View 班主任经常要看已出分的记录。把查询起个名字保存起来，之后就能像查表一样使用它。 CREATE VIEW Graded AS SELECT sid, cid, score FROM Enroll WHERE score IS NOT NULL; SELECT * FROM Graded; 现在能看到林夏的两行。周宁的成绩一旦录入，重新查询这个普通视图就能看到第三行。若保存的是某一时刻的计算结果，称为 物化视图 ，需要考虑何时刷新。 视图能不能改，要看改动能否落实到原表的一行。把某个具体成绩改为 85 有明确对象。要把全班平均分改为 85，却无法确定该改哪些人的分数。 从基表判断视图能否更新",
    "snippet": "班主任经常要看已出分的记录。把查询起个名字保存起来，之后就能像查表一样使用它。"
  },
  {
    "id": "sec-ch4-ic-auth",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch4-ic-auth",
    "module": "模块二·SQL与代数",
    "title": "4.3 谁能录入成绩，录入后还要检查什么？ · 完整性约束与授权",
    "tags": "4.3 完整性约束（Integrity Constraints）与权限管理（Authorization） 完整性约束与授权 · Constraints / Authorization 设教务员可以登记分数，学生只能查看自己的成绩。数据库先检查操作者是否有权限，再对写入的内容检查约束。即使是教务员，也可能填错分数。 CREATE TABLE Enroll ( sid VARCHAR(8) REFERENCES Student(sid), cid VARCHAR(8), score INTEGER CHECK (score BETWEEN 0 AND 100), PRIMARY KEY (sid, cid) ); 学号必须能在 Student 中找到，同一人同一门课只登记一次，填 105 会被拒绝。这里仍允许先选课、后录分，因为 CHECK 只拒绝明确为假的结果。要求必填时还需 NOT NULL 。要把可见范围限制到本人，可通过带身份条件的视图只授予相应查询权限。 按数据规则和用户权限分开检查",
    "snippet": "设教务员可以登记分数，学生只能查看自己的成绩。数据库先检查操作者是否有权限，再对写入的内容检查约束。即使是教务员，也可能填错分数。"
  },
  {
    "id": "sec-ch5-trigger",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch5-trigger",
    "module": "模块二·SQL与代数",
    "title": "5.1 老师改了成绩，谁负责留下修改记录？ · 程序访问、存储过程与触发器",
    "tags": "5.1 JDBC / Embedded SQL、存储函数与触发器（Triggers） 程序访问、存储过程与触发器 · JDBC / Trigger 假设林夏申请复核，DB 从 90 改到 92。教务系统要完成修改，还要记录改前和改后的值。沿着这次操作可以分清三种分工。 应用程序发起请求。 Java 程序用 JDBC 连接数据库，把分数和学号作为参数传给预先写好的 SQL。 数据库执行规则。 “检查复核资格、再修改成绩”这组操作可以写成存储过程，由程序主动调用。 特定事件自动触发记录。 在 Enroll 上设置更新触发器，发现分数确实改变，就从 OLD 取出 90，从 NEW 取出 92，向历史表写一行。 这样，即便另一个获授权的入口直接更新同一张表，也会触发记录。设计时还要考虑批量改分、旧值为 NULL 以及触发器再次引发更新的情况。 对照程序接口和触发器的写法",
    "snippet": "假设林夏申请复核，DB 从 90 改到 92。教务系统要完成修改，还要记录改前和改后的值。沿着这次操作可以分清三种分工。"
  },
  {
    "id": "sec-ch5-olap",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch5-olap",
    "module": "模块二·SQL与代数",
    "title": "5.2 怎样查完先修课，又怎样给成绩排名？ · 递归、窗口函数与多维汇总",
    "tags": "5.2 递归查询（Recursive Queries）、排名窗口与 OLAP 递归、窗口函数与多维汇总 · Recursion / OLAP 假设学数据库要先学数据结构，学数据结构又要先学程序设计。先查到“数据结构”，再把它作为下一轮的起点，得到“程序设计”。继续查已没有新课时停止。 递归查询 把相同的查找步骤用在每一轮新结果上。若课程之间可能成环，还要去重或记录走过的路径。 再看另一类需求。给四名同学的成绩排名，既要互相比较，又要保留每个人的一行。窗口函数用 OVER (ORDER BY score DESC) 指定从高到低的比较顺序。 同分时，下一名排第几？ 成绩 RANK() DENSE_RANK() 95 1 1 90 2 2 90 2 2 80 4 3 两人并列第二，按前面有几个人来算，80 排第四。按前面有几个不同分数来算，80 排第三。若只需要看各院系、各课程的小计和总计，就用下面的分组汇总方法。 递归的起点与停止条件、排名和分组汇总",
    "snippet": "假设学数据库要先学数据结构，学数据结构又要先学程序设计。先查到“数据结构”，再把它作为下一轮的起点，得到“程序设计”。继续查已没有新课时停止。 递归查询 把相同的查找步骤用在每一轮新结果上…"
  },
  {
    "id": "sec-ch6-basic",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch6-basic",
    "module": "模块二·SQL与代数",
    "title": "6.1 “找出选了 DB 的学号”怎样写成代数式？ · 关系代数的基本运算",
    "tags": "6.1 关系代数运算符（6 个基本 + 5 个附加） 关系代数的基本运算 · Selection / Projection 关系代数把表当作输入，每做一次运算，就得到一张可以继续使用的表。读表达式时从最里面的表往外走。 π sid (σ cid = 'DB' (Enroll)) σ 选择行。 在 Enroll 里留下 DB 两条记录，课程号、成绩等列仍然都在。 π 投影列。 只取 sid 列，留下 S1 和 S2。对应的 SQL 是 SELECT DISTINCT sid FROM Enroll WHERE cid = 'DB'; 。 能不能先只取学号？一旦丢掉课程号，下一步就无法判断谁选了 DB。这也是后面优化查询时不能随意删列的原因。 从基本运算组合出更复杂的查询",
    "snippet": "关系代数把表当作输入，每做一次运算，就得到一张可以继续使用的表。读表达式时从最里面的表往外走。"
  },
  {
    "id": "sec-ch6-division",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch6-division",
    "module": "模块二·SQL与代数",
    "title": "6.2 谁把 DB 和 OS 两门课都选了？ · 关系除法",
    "tags": "6.2 关系除法（Division `r ÷ s`）定义与基本运算推导 关系除法 · Division 先把选课表投影成 (学号, 课程号)，记为 r。必修课清单 s 只有 DB 和 OS。“都选了”允许多选其他课，只要没有漏选任何一门即可。 假定每人都选齐，再核对实际记录 学号 应选 DB 应选 OS S1 已选 已选 S2 已选 缺少 从所有候选人里扣掉有缺项的人 步骤 学号 在 r 中出现过 S1、S2 至少漏选一门 S2 最终结果 S1 公式里的乘号列出每人应选的所有组合。第一次相减找出缺口 (S2, OS) ，投影出 S2。第二次相减扣掉 S2，留下 S1。这就是 r ÷ s 。这里候选人来自 r，若要从全校学生开始核对，需另用 Student 提供候选人。 把两次相减写成通用公式",
    "snippet": "先把选课表投影成 (学号, 课程号)，记为 r。必修课清单 s 只有 DB 和 OS。“都选了”允许多选其他课，只要没有漏选任何一门即可。"
  },
  {
    "id": "sec-ch6-ext",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ch6-ext",
    "module": "模块二·SQL与代数",
    "title": "6.3 为什么 SQL 查出了两个 S1？ · 重复行与扩展关系代数",
    "tags": "6.3 扩展关系代数、多重集代数与 SQL 对应 重复行与扩展关系代数 · Bag / Aggregation 用 SELECT sid FROM Enroll 只留下学号。林夏选了两门课，因此结果里有两次 S1 和一次 S2。SQL 默认保留重复项，称为 多重集 。 SELECT sid, COUNT(*) AS courses FROM Enroll GROUP BY sid; 按学号分组后数行，得到 S1 选了 2 门、S2 选了 1 门。若先把学号去重再计数，每个人都只剩 1 行。需要统计次数时，先想清楚每行在计数前代表一次选课还是一个人。 投影、聚集与多重集运算的对应关系",
    "snippet": "用 SELECT sid FROM Enroll 只留下学号。林夏选了两门课，因此结果里有两次 S1 和一次 S2。SQL 默认保留重复项，称为 多重集 。"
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
    "title": "7.1 成绩应该写在学生身上，还是课程身上？ · 实体、属性、联系与基数",
    "tags": "7.1 核心概念、属性分类与 E-R 符号速查 实体、属性、联系与基数 · Entity / Relationship 林夏选了数据库和操作系统，分别考了 90 和 70。周宁也选了数据库，成绩还没录。要把这些话画成一张图，先区分哪些东西可以单独说清，哪些信息必须放在一起才有意义。 林夏和周宁都是 学生 ，数据库和操作系统都是 课程 。能单独区分的对象叫实体，同类对象组成实体集。 姓名描述学生，课程名描述课程。这样的描述叫 属性 。“选了”把两类对象连起来，叫 联系 。 一位学生能选多门课，一门课也能有多位学生，两个方向都是“多”。本学期每人每课只有一个总评，因此成绩属于这一次 选课联系 。 画线前还要问“能不能一个都没有”。许安尚未选课也能保留学籍，所以学生端允许零次参与。最多能有几个与最少必须有几个，是两个不同的问题。 读图时分别看箭头和双线",
    "snippet": "林夏选了数据库和操作系统，分别考了 90 和 70。周宁也选了数据库，成绩还没录。要把这些话画成一张图，先区分哪些东西可以单独说清，哪些信息必须放在一起才有意义。"
  },
  {
    "id": "sec-ch7-weak",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch7-weak",
    "module": "模块三·ER与范式",
    "title": "7.2 两个教学班都叫 01 班，怎样区分？ · 弱实体与部分码",
    "tags": "7.2 弱实体集（Weak Entity Sets）与扩展 E-R 特性 弱实体与部分码 · Weak Entity / Discriminator 同一学期，数据库有 01 班，操作系统也有 01 班。只看班号找不到唯一的班。假设每门课每学期内部的班号唯一，就能借助课程来确定身份。 课程给出范围，在范围内用年份、学期和班号区分 课程号 年份 学期 班号 DB 2026 秋 01 OS 2026 秋 01 DB 2027 春 01 前两行说明不能少课程号。第一行和第三行说明还要标明开课时间。这里教学班是 弱实体 ，课程是它依赖的标识实体。年份、学期和班号合起来叫 部分码 ，只在给定课程内保证唯一。若学校给每个教学班分配全校唯一编号，建模方式也可以随之改变。 图中哪些符号表示身份依赖",
    "snippet": "同一学期，数据库有 01 班，操作系统也有 01 班。只看班号找不到唯一的班。假设每门课每学期内部的班号唯一，就能借助课程来确定身份。"
  },
  {
    "id": "sec-ch7-reduction",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch7-reduction",
    "module": "模块三·ER与范式",
    "title": "7.3 画完 E-R 图，要建几张表？ · 从概念模型到关系模式",
    "tags": "7.3 E-R 图转换为关系模式（Reduction to Relational Schemas）规则 从概念模型到关系模式 · ER to Relations 先用只考虑一个学期、每门课只有一个班的简化模型。学生和课程各有独立的信息。若在学生表里直接加课程号，林夏选了两门课，就得重复存她的姓名，或把两个课号塞进同一格。 多对多的选课联系单独建表 表名 每行的含义 主码 其余列 Student 一位学生 sid 姓名、院系 Course 一门课程 cid 课程名 Enroll 一次选课 sid 和 cid 成绩 Enroll 的两列编号分别指向前两张表。若改成“每个学生只属于一个院系”，每行学生记录只需一个院系号，直接放入 Student 就够了。这个差别解释了为什么一对多的外码通常放在多的一端。 按联系的基数选择建表方式",
    "snippet": "先用只考虑一个学期、每门课只有一个班的简化模型。学生和课程各有独立的信息。若在学生表里直接加课程号，林夏选了两门课，就得重复存她的姓名，或把两个课号塞进同一格。"
  },
  {
    "id": "sec-ch8-fd",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-fd",
    "module": "模块三·ER与范式",
    "title": "8.1 只知道学号和课程号，能推出哪些信息？ · 函数依赖、属性闭包与候选码",
    "tags": "8.1 函数依赖（FD）、Armstrong 公理与属性闭包 α + 函数依赖、属性闭包与候选码 · Functional Dependency / Closure 把一学期的选课记录写成一张宽表。用 S 表示学号，N 表示姓名，C 表示课程号，T 表示课程名，G 表示成绩。每人每门课只记一次总评，以下只看已录入的成绩。 R(S, N, C, T, G) S N C T G S1 林夏 DB 数据库 90 S1 林夏 OS 操作系统 70 S2 周宁 DB 数据库 85 学校规定一个学号只对应一个姓名，写作 S → N 。意思是任意两行只要 S 相同，N 就必须相同。反过来允许同名，所以即使眼前三行没有同名学生，也不能推出 N → S。 把已知列放进集合，起点是 {S, C}。 由 S → N 和 C → T 加入姓名、课程名，再由 SC → G 加入成绩。SC 表示两列合用。 没有新列可加时停止。所得 {S, C, N, T, G} 叫 (SC)⁺ ，即 SC 的属性闭包。它覆盖全部列，所以 SC 是超码。 只剩 S 时推不出 C，只剩 C 时推不出 S。两列都不能删，所以 SC 也是候选码。 用 Armstrong 公理说明每一步为什么成立",
    "snippet": "把一学期的选课记录写成一张宽表。用 S 表示学号，N 表示姓名，C 表示课程号，T 表示课程名，G 表示成绩。每人每门课只记一次总评，以下只看已录入的成绩。"
  },
  {
    "id": "sec-ch8-canonical",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-canonical",
    "module": "模块三·ER与范式",
    "title": "8.2 看起来有三条规则，真的都需要吗？ · 正则覆盖与冗余属性",
    "tags": "8.2 正则覆盖（Canonical Cover F c ）与冗余属性判定 正则覆盖与冗余属性 · Canonical Cover 换成三列的小例子。A 是学号，B 是院系号，C 是院系办公室。每名学生属于一个院系，每个院系只有一间办公室。已知 A → B，B → C，A → C 。 暂时遮住 A → C。知道 A 仍能先找到 B，再从 B 找到 C，所以这条规则可以去掉。 再试着遮住 B → C。只知道 B 时没有规则能补出 C，因此这条必须留下。最终保留 A → B 和 B → C。 同样可以检查单个属性。若有 A → B 和 AB → C，只给 A 就能先拿到 B，再得到 C，所以第二条左侧的 B 可以删。删整条依赖时别把它自己也拿来证明，否则检验一定会通过。 左侧和右侧的冗余为什么要分开检验",
    "snippet": "换成三列的小例子。A 是学号，B 是院系号，C 是院系办公室。每名学生属于一个院系，每个院系只有一间办公室。已知 A → B，B → C，A → C 。"
  },
  {
    "id": "sec-ch8-nf",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-nf",
    "module": "模块三·ER与范式",
    "title": "8.3 学生改一次姓名，为什么要改好几行？ · 消除重复事实与更新异常",
    "tags": "8.3 范式体系对比（1NF → 2NF → 3NF → BCNF → 4NF） 消除重复事实与更新异常 · 1NF / 2NF / 3NF / BCNF 回到选课宽表。林夏选了两门课，姓名就写了两遍。若只改了第一行，系统里同一学号会查出两个名字。这个现象叫 更新异常 。还可能出现另一种问题，删除某门课最后一条选课记录时，连课程名称也丢了。 1NF 先检查每格是否只存一个值。把多门课拆成多行，能解决一格里装一串课号的问题。 2NF 再看哪些非主属性只依赖候选码的一部分。SC 是码，姓名只依赖 S，课程名只依赖 C。把这两类事实各放回自己的表。 3NF 还要检查间接依赖。例如学生表中有“学号 → 院系号 → 办公室”，把院系号与办公室另存，可以避免每位学生都重复记录办公室。 最后看每条非平凡依赖的左边能否确定整行。BCNF 要求都能做到。3NF 在右边是主属性时允许例外，主属性就是至少出现在一个候选码中的属性。 对照各级范式的精确定义",
    "snippet": "回到选课宽表。林夏选了两门课，姓名就写了两遍。若只改了第一行，系统里同一学号会查出两个名字。这个现象叫 更新异常 。还可能出现另一种问题，删除某门课最后一条选课记录时，连课程名称也丢了。"
  },
  {
    "id": "sec-ch8-decomp",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ch8-decomp",
    "module": "模块三·ER与范式",
    "title": "8.4 拆开再拼回去，为什么凭空多了两行？ · 无损连接与保持依赖",
    "tags": "8.4 无损连接、保持依赖与 BCNF / 3NF 分解算法 无损连接与保持依赖 · Lossless Join / Dependency Preservation 考虑三列记录 (学号, 院系, 课程号)。S1 和 S3 都在计算机系，S1 只选了 DB，S3 只选了 OS。假如按院系拆成下面两张表，会发生什么？ 学生归属 学号 院系 S1 计算机 S3 计算机 院系出现过的课程 院系 课程号 计算机 DB 计算机 OS 按院系连接，每位同学都会配到两门课，原来的 2 行变成 4 行。多出的 S1–OS 和 S3–DB 是 伪元组 。丢掉的是“谁选哪门课”的对应关系。 改成 (学号, 院系) 和 (学号, 课程号) ，公共列学号能唯一确定左表的一行，因此能无损拼回原表。再问“能否只查各张小表就检查完原来的规则”，这才是在判断 保持依赖 。此例的学号 → 院系在左表即可检查。 分别验证能否还原数据、能否就地检查约束",
    "snippet": "考虑三列记录 (学号, 院系, 课程号)。S1 和 S3 都在计算机系，S1 只选了 DB，S3 只选了 OS。假如按院系拆成下面两张表，会发生什么？"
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
    "title": "10.1 只查一条成绩，为什么要读一整页？ · 磁盘块、缓冲区与读写代价",
    "tags": "10.1 磁盘访问模型与缓冲区管理（Disk &amp; Buffer Manager） 磁盘块、缓冲区与读写代价 · Block / Buffer 把选课表想成一本分页的名册。程序要看其中一行，数据库通常先把这行所在的一整块数据读进内存。这里按一页对应一个磁盘块计算，磁盘和内存之间的一次读或写记作一次块传输。 缓冲区开始为空，且能留住两页 依次查找 页号 是否从磁盘读取 林夏的 DB 成绩 7 是，读第 7 页 林夏的 OS 成绩 7 否，内存中已有 周宁的 DB 成绩 12 是，读第 12 页 查了三条记录，只读了两次磁盘。留在内存里备用的空间叫 缓冲区 。如果改过内存中的第 7 页，还没写回磁盘，它就叫 脏页 。把它腾给别的页之前，需要妥善保存改动。 若 1,000 行按每页 40 行装满，全表读一遍要读 25 页。后面计算查询代价时，先分清题目给的是行数还是块数。 机械磁盘读一次数据，时间花在哪里",
    "snippet": "把选课表想成一本分页的名册。程序要看其中一行，数据库通常先把这行所在的一整块数据读进内存。这里按一页对应一个磁盘块计算，磁盘和内存之间的一次读或写记作一次块传输。"
  },
  {
    "id": "sec-ch10-records",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch10-records",
    "module": "模块四·索引与优化",
    "title": "10.2 一条记录换了位置，索引还能找到它吗？ · 变长记录与分槽页",
    "tags": "10.2 记录与文件组织（Records &amp; Slotted-Page） 变长记录与分槽页 · Slotted Page 学生的联系地址有长有短。删掉一条记录后，页内会留下空隙。为了凑出连续空间，系统可能把其他记录往一起挪。如果索引直接写着“从第 860 字节开始读”，搬完就指错了位置。 同一页内整理空间，偏移量以字节计 时刻 索引保存的地址 槽 3 记录的偏移量 移动前 第 7 页，槽 3 860 移动后 第 7 页，槽 3 940 槽是页头目录里的一项，记着记录的起点和长度。索引先找到第 7 页，再读槽 3，就能找到现在的位置。只要页号和槽号没变，这次整理只需更新槽里的信息。若搬到了另一页，就要另行处理原来的引用。 定长记录与变长记录分别怎样安排空间",
    "snippet": "学生的联系地址有长有短。删掉一条记录后，页内会留下空隙。为了凑出连续空间，系统可能把其他记录往一起挪。如果索引直接写着“从第 860 字节开始读”，搬完就指错了位置。"
  },
  {
    "id": "sec-ch11-ordered",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch11-ordered",
    "module": "模块四·索引与优化",
    "title": "11.1 只有每页的第一个学号，怎么找到 104？ · 有序索引、稠密索引与稀疏索引",
    "tags": "11.1 有序索引核心辨析（Primary vs Secondary / Dense vs Sparse） 有序索引、稠密索引与稀疏索引 · Ordered Index 索引像名册前的目录，保存用来查找的值以及对应位置。假设数据已经按学号从小到大存放，目录可以只记每页第一条记录。 稀疏索引 起始学号 页号 101 P1 105 P2 109 P3 按学号排序的数据页 页号 页中学号 P1 101，102，103，104 P2 105，106，107，108 P3 109，110，111，112 在目录中找不超过 104 的最大值，得到 101，去 P1 页内再找即可。只有一部分查找值有目录项，这叫 稀疏索引 。 如果改按姓名查，数据页的先后无法告诉你“林夏”在哪一页。此时可以为每个不同姓名建一个目录项，再指向所有同名记录。这样每个查找值都有对应项，叫 稠密索引 。 一个维度看数据顺序，另一个维度看目录覆盖范围",
    "snippet": "索引像名册前的目录，保存用来查找的值以及对应位置。假设数据已经按学号从小到大存放，目录可以只记每页第一条记录。"
  },
  {
    "id": "sec-ch11-bplus",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch11-bplus",
    "module": "模块四·索引与优化",
    "title": "11.2 一页放满后，再插入一个键会怎样？ · B+ 树的查找与分裂",
    "tags": "11.2 B+ 树索引（计算与画图！） B+ 树的查找与分裂 · B+ Tree 目录太大时，也需要一层目录来查它。B+ 树的内部节点指明该走哪条路，最下方的叶节点存放有序的键和对应记录的指针。这里采用教材的记法，阶数 4 表示内部节点最多 4 个孩子，叶节点最多放 3 个键。 原树只有一个叶节点 [10, 20, 30] 。插入 25，排好后得到 [10, 20, 25, 30] ，超过容量。 分成左右两个叶节点 [10, 20] → [25, 30] ，用箭头把它们按顺序串起来。 把右叶最小键 25 复制 到新根。查找值小于 25 走左边，大于或等于 25 走右边。叶子里仍保留 25，所以查 25 可以找到记录。 试着查 18 到 28。先定位左叶，读出 20，沿箭头读到右叶的 25，看到 30 就能停。内部节点分裂时，起分界作用的键会 上移 到父层，这与叶子保留记录入口的做法不同。 对照节点容量表和分裂示意图",
    "snippet": "目录太大时，也需要一层目录来查它。B+ 树的内部节点指明该走哪条路，最下方的叶节点存放有序的键和对应记录的指针。这里采用教材的记法，阶数 4 表示内部节点最多 4 个孩子，叶节点最多放 3…"
  },
  {
    "id": "sec-ch11-hash",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch11-hash",
    "module": "模块四·索引与优化",
    "title": "11.3 按学号查一个人和查一段人，有什么区别？ · 散列函数与桶",
    "tags": "11.3 静态散列（Static Hashing）vs 有序索引 散列函数与桶 · Static Hashing 假设有 4 个存放记录的桶，按学号除以 4 的余数分配。查 105 时，余数为 1，直接去 1 号桶找。109 的余数也是 1，因此到了桶里仍要核对完整学号。这叫 散列冲突 。 如果要查 104 到 107，余数依次是 0、1、2、3，四个桶都得访问。相邻学号在这里会分散开。B+ 树则能先找到 104，再沿叶节点往后读。选索引之前，先看查询主要是精确匹配还是范围查找。 桶装不下时怎样处理溢出",
    "snippet": "假设有 4 个存放记录的桶，按学号除以 4 的余数分配。查 105 时，余数为 1，直接去 1 号桶找。109 的余数也是 1，因此到了桶里仍要核对完整学号。这叫 散列冲突 。"
  },
  {
    "id": "sec-ch12-sel",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch12-sel",
    "module": "模块四·索引与优化",
    "title": "12.1 查一个学号，扫描和索引各要读几块？ · 查询计划与选择算法",
    "tags": "12.1 查询处理三步与选择算法 A1–A6 代价速查表 查询计划与选择算法 · Query Processing 假设学生表占 100 个块，学号唯一，B+ 树从根到叶需读 3 个索引块，记录另存在数据页中。先假设缓冲区为空，目标确实存在。 查一条记录的两种路径 路径 要读什么 块传输次数 顺序扫描 从头读到找到为止 平均约 50，最坏 100 索引查找 根、中间节点、叶节点、数据页 3 + 1 = 4 如果改查一个大院系的全部学生，而且他们分散在许多页中，走辅助索引就可能频繁换页。顺序扫描虽然读的块多，却可以连续读。比较耗时还要把定位所需的 寻道时间 和实际搬运数据的 传输时间 分别算进去。 对照 A1–A6，先选场景再代入数值",
    "snippet": "假设学生表占 100 个块，学号唯一，B+ 树从根到叶需读 3 个索引块，记录另存在数据页中。先假设缓冲区为空，目标确实存在。"
  },
  {
    "id": "sec-ch12-sort-join",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch12-sort-join",
    "module": "模块四·索引与优化",
    "title": "12.2 内存只有 4 块，怎样排好 20 块数据？ · 外部归并排序与块嵌套循环连接",
    "tags": "12.2 外部归并排序（External Sort-Merge）与五大 Join 算法代价 外部归并排序与块嵌套循环连接 · External Sort / Join 内存装不下整张表，就先排好一小段，再把有序段合起来。每次归并给输出留 1 块，余下 3 块各读一个输入段，所以一趟最多三路归并。 最后的结果直接交给下一个操作 阶段 有序段数量 读块 写块 每次排 4 块 20 ÷ 4 = 5 20 20 第一趟归并 5 段合成 2 段 20 20 第二趟归并 2 段合成 1 段 20 0 合计 40 + 40 + 20 = 100 次块传输 。若题目要求把最终结果写回磁盘，再加 20 次。公式里的归并趟数是 2，最初分段单独计费。 同样的 4 块内存做 块嵌套循环连接 时，要给内表和输出各留 1 块，外表一次能装 2 块。若外表 5 块、内表 10 块，就要分 3 批，每批扫一遍内表。总计读 5 + 3 × 10 = 35 块 ，这里忽略结果写出。 把内存分配和重复扫描次数对应到公式",
    "snippet": "内存装不下整张表，就先排好一小段，再把有序段合起来。每次归并给输出留 1 块，余下 3 块各读一个输入段，所以一趟最多三路归并。"
  },
  {
    "id": "sec-ch13-equiv",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch13-equiv",
    "module": "模块四·索引与优化",
    "title": "13.1 先连两张表，还是先挑出 DB 记录？ · 等价变换与选择下推",
    "tags": "13.1 关系代数等价变换规则（Equivalence Rules） 等价变换与选择下推 · Equivalence Rules 要查“选了 DB 的学生姓名”。假设有 10,000 条选课记录，其中 200 条属于 DB，每条记录都能按学号找到唯一的学生。 按学号做内连接，两种写法得到相同结果 方案 进入连接的选课记录 连接后保留 先连接再筛课程 10,000 行 200 行 先筛课程再连接 200 行 200 行 课程号只来自选课表，所以能把筛选提前，少让 9,800 行进入连接，这叫 选择下推 。还可以提前去掉不用的列，但务必留住连接需要的学号。 这条规则有条件。左外连接会为没匹配的人补空值，把右表的过滤条件从 WHERE 搬到 ON 可能改变结果。可以回看 许安没有选课的例子 。 哪些运算可以交换顺序",
    "snippet": "要查“选了 DB 的学生姓名”。假设有 10,000 条选课记录，其中 200 条属于 DB，每条记录都能按学号找到唯一的学生。"
  },
  {
    "id": "sec-ch13-size",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ch13-size",
    "module": "模块四·索引与优化",
    "title": "13.2 还没查数据，怎样估计会返回多少行？ · 统计信息、选择率与连接顺序",
    "tags": "13.2 统计信息、结果集大小估算与左深树 统计信息、选择率与连接顺序 · Cardinality Estimation 优化器要在执行前挑选方案。假设选课表有 10,000 行，课程号有 50 种不同取值，记作 V(cid, Enroll) = 50 。暂时假设每门课一样热门，平均每门课就有 10,000 ÷ 50 = 200 行 。 再加一个条件“秋季开课”。若秋季记录占 60%，且学期与课程号相互独立，就估计有 200 × 0.6 = 120 行 。其中 0.6 叫选择率，表示筛选后保留下来的比例。 如果 DB 只在秋季开，独立假设就不成立。这个例子解释了为什么估计值可能偏小，也解释了为什么估错会影响连接顺序。画左深树时，每一步都拿上一步的结果与下一张原始表连接。 区分行数、块数和不同值的个数",
    "snippet": "优化器要在执行前挑选方案。假设选课表有 10,000 行，课程号有 50 种不同取值，记作 V(cid, Enroll) = 50 。暂时假设每门课一样热门，平均每门课就有 10,000 …"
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
    "title": "14.1 只剩一个名额，怎样才算选课成功？ · 事务的边界与四个性质",
    "tags": "14.1 事务 ACID 性质与状态转换图 事务的边界与四个性质 · Transaction / ACID 林夏点了“选课”。系统要检查还有名额、把余量从 1 改到 0，再写入一条选课记录。少做任何一步都可能出错。把这些步骤作为一次整体操作来处理，就叫一个 事务 。全部成功后提交（commit），失败时撤销已做的修改（rollback）。 分别想象四种故障 情境 系统需要保证什么 性质 扣完名额，写入名单失败 撤回扣减，整件事一起成败 原子性 A 操作完成后对账 已选人数加余量仍等于容量 一致性 C 周宁同时提交申请 在可串行化隔离下，结果应与两人排队办理相同 隔离性 I 已收到提交成功的确认，随后断电 重启后能找回已提交的记录 持久性 D 一致性还需要正确的业务逻辑。若程序根本没检查余量，数据库也未定义相应约束，即使每一步都执行成功，仍可能超选。 把事务从开始到提交或回滚的过程画出来",
    "snippet": "林夏点了“选课”。系统要检查还有名额、把余量从 1 改到 0，再写入一条选课记录。少做任何一步都可能出错。把这些步骤作为一次整体操作来处理，就叫一个 事务 。全部成功后提交（commit）…"
  },
  {
    "id": "sec-ch14-serial",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch14-serial",
    "module": "模块五·事务与恢复",
    "title": "14.2 两人都读到“余量 1”，问题出在哪一步？ · 冲突可串行化与前驱图",
    "tags": "14.2 冲突可串行化（Conflict Serializability）与前驱图判定法 冲突可串行化与前驱图 · Precedence Graph 把余量记作 X，林夏的事务记作 T1，周宁的记作 T2。r 表示读，w 表示写。按时间从上到下排列各事务的操作，得到一个 调度 。先只观察余量这一项。 两人都根据先前读到的 1 计算新值 顺序 T1 林夏 T2 周宁 1 r₁(X) 读到 1 — 2 — r₂(X) 读到 1 3 w₁(X) 写入 0 — 4 — w₂(X) 写入 0 余量最后是 0，看上去很合理，但两个人都可能以为自己抢到了名额。要检查这个交错顺序能否等价于某种排队顺序，可以把事务画成点，把必须保持的先后关系画成箭头。 第 1 步读和第 4 步写同一个 X，先后次序不能随意换，画 T1 → T2 。 第 2 步读和第 3 步写也冲突，画 T2 → T1 。单看前两步，都只是读，不画边。 两个方向构成环，没法既让 T1 在前又让 T2 在前。因此这个调度不具备冲突可串行化性质。 从任意读写序列画前驱图",
    "snippet": "把余量记作 X，林夏的事务记作 T1，周宁的记作 T2。r 表示读，w 表示写。按时间从上到下排列各事务的操作，得到一个 调度 。先只观察余量这一项。"
  },
  {
    "id": "sec-ch14-recov",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch14-recov",
    "module": "模块五·事务与恢复",
    "title": "14.3 读到了别人还没提交的修改，会有什么后果？ · 脏读、可恢复与无级联",
    "tags": "14.3 可恢复性、无级联调度与 SQL-92 隔离级别 脏读、可恢复与无级联 · Recoverability 假设 T1 把分数从 90 改成 92，T2 读到 92 后据此算奖学金。如果 T1 最后撤销，T2 用的就是一个从未正式生效的分数，这次读取叫 脏读 。用 c 表示提交，对比下面三种顺序。 T2 都读取 T1 写出的值 时间从左往右 判断 理由 w₁ → r₂ → c₂ → c₁ 不可恢复 T2 提交时，分数仍可能被撤销 w₁ → r₂ → c₁ → c₂ 可恢复，有级联风险 T2 先读了暂定值，但等 T1 提交后才提交 w₁ → c₁ → r₂ → c₂ 无级联 T2 只读取已经提交的值 判断可恢复，看读取者什么时候 提交 。判断无级联，看读取者什么时候 读取 。两者都要先弄清“这次读到的值是谁写的”。 对照隔离级别判断可能出现的读现象",
    "snippet": "假设 T1 把分数从 90 改成 92，T2 读到 92 后据此算奖学金。如果 T1 最后撤销，T2 用的就是一个从未正式生效的分数，这次读取叫 脏读 。用 c 表示提交，对比下面三种顺序…"
  },
  {
    "id": "sec-ch15-2pl",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch15-2pl",
    "module": "模块五·事务与恢复",
    "title": "15.1 怎样让第二个人先等一等？ · 共享锁、排他锁与两阶段锁",
    "tags": "15.1 封锁协议、两阶段锁（2PL 家族）与树协议 共享锁、排他锁与两阶段锁 · S / X / 2PL 回到最后一个名额。假设系统用锁协调并发。只读时可以申请共享锁 S，允许其他人也拿共享锁。准备改余量时先申请排他锁 X，其他事务就不能再拿同一项的共享锁或排他锁。 T1 先锁住余量，读到 1。T2 也申请修改同一个余量，只能等待。 T1 扣减并登记，提交后释放排他锁。T2 这才拿到锁，重新读到 0，于是停止登记。 基本两阶段锁协议把拿锁和放锁分开。第一次放锁以前可以申请新锁，开始放锁后就不能申请新锁。因此“锁 A、锁 B、放 A、再锁 C”不合规。上例还把排他锁留到了事务结束，符合严格两阶段锁的要求。 在基本协议上增加哪些限制，分别能保证什么",
    "snippet": "回到最后一个名额。假设系统用锁协调并发。只读时可以申请共享锁 S，允许其他人也拿共享锁。准备改余量时先申请排他锁 X，其他事务就不能再拿同一项的共享锁或排他锁。"
  },
  {
    "id": "sec-ch15-deadlock",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch15-deadlock",
    "module": "模块五·事务与恢复",
    "title": "15.2 两个事务都在等，为什么谁也走不下去？ · 死锁、等待图与时间戳",
    "tags": "15.2 死锁处理（预防 / 检测 / 恢复）与多粒度封锁 死锁、等待图与时间戳 · Deadlock 林夏换课时先锁了 DB，周宁换课时先锁了 OS。现在林夏还要锁 OS，周宁还要锁 DB。两人都得等对方放锁，这就是 死锁 。 画等待图时，箭头从等待者指向持锁者。这里 T1 → T2 → T1 成环。它与上一章的前驱图长得像，但前驱图记操作的先后，等待图记此刻谁在等谁。 设 T1 比 T2 更早开始，分别考虑两种请求 请求方向 Wait-Die Wound-Wait 老 T1 请求年轻 T2 的锁 T1 等待 让 T2 回滚 年轻 T2 请求老 T1 的锁 T2 回滚 T2 等待 也可以事先约定所有换课事务都按相同顺序拿锁，例如总是先 DB 再 OS。这样一个人可能等另一个人，但不会出现上面两人各拿一把、互等另一把的局面。 预防死锁与发现死锁后的处理",
    "snippet": "林夏换课时先锁了 DB，周宁换课时先锁了 OS。现在林夏还要锁 OS，周宁还要锁 DB。两人都得等对方放锁，这就是 死锁 。"
  },
  {
    "id": "sec-ch16-log",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch16-log",
    "module": "模块五·事务与恢复",
    "title": "16.1 数据页还没写回，为什么可以确认提交？ · 预写日志与立即修改",
    "tags": "16.1 故障分类、存储层级与日志修改策略 预写日志与立即修改 · Write-Ahead Logging / WAL 内存里的改动可能在断电时消失。数据库可以先把改动经过记到可靠存储中的 日志 ，再择机写数据页。例如 〈T1, X, 1, 0〉 表示 T1 把余量 X 从旧值 1 改成新值 0。 若数据页先落盘，事务却没提交就断电，需要旧值 1 撤销未完成的修改，这叫 Undo 。 若提交已确认，但数据页还没落盘，需要新值 0 补回已经承诺的修改，这叫 Redo 。 因此，改过的数据页写回前，对应的日志必须先安全落盘。确认提交前，该事务的日志和提交记录也要持久化。这两道先后顺序让系统在重启后有依据决定保留或撤销什么。 区分故障类型、延迟修改和立即修改",
    "snippet": "内存里的改动可能在断电时消失。数据库可以先把改动经过记到可靠存储中的 日志 ，再择机写数据页。例如 〈T1, X, 1, 0〉 表示 T1 把余量 X 从旧值 1 改成新值 0。"
  },
  {
    "id": "sec-ch16-ckpt",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ch16-ckpt",
    "module": "模块五·事务与恢复",
    "title": "16.2 重启以后，哪些改动要保留？ · 检查点、重做与撤销",
    "tags": "16.2 检查点（Checkpoints）与两阶段崩溃恢复算法（大题！） 检查点、重做与撤销 · Checkpoint / Redo / Undo 沿用本章的静止检查点和立即修改算法。检查点会把当时的脏页写回，并记下尚未结束的事务。下面 X、Y 分别是两门课的余量，T1 和 T2 各操作一门课。 断电时能找到的日志，按时间排列 序号 日志 含义 1 〈T1 start〉 T1 开始 2 〈T1, X, 1, 0〉 X 减到 0 3 〈checkpoint {T1}〉 T1 仍在进行 4 〈T2 start〉 T2 开始 5 〈T2, Y, 4, 3〉 Y 减到 3 6 〈T2 commit〉 T2 提交，随后断电 正向重做。 检查点给出待撤销名单 {T1}。读到第 4 条加入 T2，第 5 条把 Y 设为 3，第 6 条再移除已提交的 T2。名单只剩 T1。 反向撤销。 从末尾向前找 T1 的更新。越过检查点，在第 2 条把 X 还原为 1，记下补偿操作。遇到第 1 条时记录 T1 已中止，名单清空。 恢复完成后 X = 1，Y = 3 。检查点缩短了重做要走的路，但当时还没结束的事务可能更早就写过数据，所以撤销有时必须继续往前找。 对照时间线追踪待撤销名单",
    "snippet": "沿用本章的静止检查点和立即修改算法。检查点会把当时的脏页写回，并记下尚未结束的事务。下面 X、Y 分别是两门课的余量，T1 和 T2 各操作一门课。"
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
    "tags": "🎯 一、老师 PPT 明确划重点与“了解”项总览 章节 🔥 重点掌握 / 必考核心 💡 PPT 标注“了解” / 低优先级 ⚠️ 老师特别提醒的坑 Ch1–2 三级抽象、物理数据独立性、超码/候选码/主码/外码 历史沿革 候选码是极小超码。SQL 中仅有 UNIQUE 可能仍允许 NULL，主码各列均非空 Ch3–4 SQL 执行顺序、三值逻辑、聚集与分组、外连接、视图更新、参照完整性级联、授权与角色 大对象 LOB WHERE 不能用聚集函数；Natural Join 误连 dept_name； ON 不合并同名列 Ch5 (补) 触发器 (Trigger)、递归查询、 RANK()/CUBE/ROLLUP 、防 SQL 注入 ODBC 底层细节 — Ch6 6 基本运算 + 自然连接 + 除法 ÷ + 聚集 𝒢 + SQL 互转 TRC/DRC 演算（PPT未讲） 纯关系代数去重，SQL 保留重复；除法前必须先投影去多余列 Ch7–8 E-R 图符号与转表合并规则； FD 精通 、求候选码、正则覆盖、无损/保依赖、BCNF & 3NF MVD / 4NF（了解） 弱实体图不写强实体主码，转表时加；BCNF 检查子模式要看 F + Ch10–11 Sector vs Block、分槽页、主/辅助与稠密/稀疏索引、 B+ 树结构与插入分裂 B+ 树删除（了解） 辅助索引必须是稠密索引；一表最多一个主索引；叶复制/内上移 Ch12–13 A1–A6 选择代价、外排序、BNLJ/INLJ/Merge-Join、等价规则、 V(A,r) 估算、左深树 Hash-Join（了解） 、 不太可能考递归划分 合取/析取选择大小估算 千万别忘乘以 n r ！ Ch14–16 ACID、前驱图判冲突可串、可恢复/无级联、2PL 家族、死锁 Wait-Die/Wound-Wait、 立即修改 + Checkpoint 两阶段恢复 意向锁 IS/IX/SIX（了解） Redo 正向重演历史，Undo 逆向写 CLR 并可越过 checkpoint 到 start",
    "snippet": "考前速查 · 🎯 一、老师 PPT 明确划重点与“了解”项总览"
  },
  {
    "id": "formulas",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "formulas",
    "module": "考前速查",
    "title": "📐 二、常用公式与分步例题",
    "tags": "📐 二、常用公式与分步例题 1. 关系除法 ÷（Ch6） r ÷ s = Π R−S (r) − Π R−S ((Π R−S (r) × s) − r) SQL 写法用双重否定： WHERE NOT EXISTS ((全集) EXCEPT (已选)) 。 例题 找出选齐两门课的人 2. 无损连接 & 正则覆盖（Ch8） • 无损二元分解： (R₁ ∩ R₂) → R₁ 或 (R₁ ∩ R₂) → R₂ 。 • 测左部 A ∈ α 冗余：在 原 F 下算 (α - A) + 是否含 β 。 • 测右部 A ∈ β 冗余：在 删 A 后的 F' 下算 α + 是否含 A 。 例题 拆表后多出的两行 · 怎样去掉冗余依赖 3. B+ 树容量与分裂（Ch11，阶数 n = 指针数） • 非根内部节点指针： ⌈ n/2 ⌉ ～ n ；键： ⌈ n/2 ⌉ - 1 ～ n-1 。 • 非根叶节点键： ⌈ (n-1)/2 ⌉ ～ n-1 。 • 树高上限： ⌈ log ⌈ n/2 ⌉ (K) ⌉ 。 • 分裂： 叶复制 (Copy) ， 非叶上移 (Push) 。 例题 插入 25，观察叶节点分裂 4. 外排序与 Join I/O（Ch12） • 外排序传输： b r (2⌈log M-1 (b r /M)⌉ + 1) （含写出 +2 ）。 • BNLJ： ⌈ b r /(M-2)⌉ · b s + b r （比较两种外表选择）。 • Indexed NLJ： b r (t T +t S ) + n r · c 。 • Merge-Join（已排）： b r + b s ；Hash-Join： 3(b r + b s ) 。 例题 用 4 块内存排序 20 块数据 5. 查询结果行数估算（Ch13） • 等值 σ A=v ： n r / V(A, r) 。 • 合取： n r · ∏ (s i / n r ) ；析取： n r · (1 - ∏(1 - s i / n r )) 。 • 非码自然连接： ( n r · n s ) / ( max(V(A,r), V(A,s)) ) 。 例题 一万行里能筛出多少条？ 6. 死锁预防 & 两阶段恢复（Ch15–16） • Wait-Die ：老等少死（非抢占）； Wound-Wait ：老杀少等（抢占）。 • Redo ：从最近 正向 到尾，重做全部写，维护 undo-list （初始 L ，见 start 加，见 commit/abort 删）。 • Undo ：从尾 逆向 到 undo-list 清空，还原旧值 V 1 并写 CLR ，见 start 写 。 例题 画等待图 · 从六条日志恢复余量",
    "snippet": "考前速查 · 📐 二、常用公式与分步例题"
  },
  {
    "id": "comparisons",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "comparisons",
    "module": "考前速查",
    "title": "⚖️ 三、高频易混淆概念对比表",
    "tags": "⚖️ 三、高频易混淆概念对比表 对比组合 核心区别（一句话秒记） 3NF vs BCNF BCNF 要求所有非平凡 FD 左部必为超码（无 FD 冗余，可能丢依赖）；3NF 额外放宽“右部全为主属性”（一定无损+保依赖，可能有少量冗余）。 Recoverable vs Cascadeless Recoverable 要求先写者先 commit 后读者才 commit ；Cascadeless 更强，要求先写者先 commit 后读者才 read （绝无脏读与级联回滚）。 Strict 2PL vs Rigorous 2PL Strict 2PL 持所有 X 锁 到提交；Rigorous 2PL 持 所有 S+X 锁 到提交（串行序 = 提交序）。 Primary vs Secondary Index Primary（聚集）索引顺序 = 数据文件物理顺序（至多 1 个，可稠密或稀疏）；Secondary 索引与物理顺序无关（可多个， 必须稠密 ）。 Deferred vs Immediate Mod. Deferred 提交后才写库（仅需 Redo，日志不记旧值，占内存大）；Immediate 未提交可写库（需 WAL、旧值+新值、Redo + Undo）。 WHERE vs HAVING WHERE 在 GROUP BY 之前滤行（不能用聚集函数）；HAVING 在 GROUP BY 之后滤组（可用聚集函数）。",
    "snippet": "考前速查 · ⚖️ 三、高频易混淆概念对比表"
  },
  {
    "id": "glossary",
    "type": "section",
    "page": "cheatsheet.html",
    "anchor": "glossary",
    "module": "考前速查",
    "title": "🔤 四、英文期末试卷必识核心术语表（60+ 词）",
    "tags": "🔤 四、英文期末试卷必识核心术语表（60+ 词） 英文术语 (Exam Vocabulary) 中文释义 所属模块 Physical / Logical Data Independence 物理 / 逻辑数据独立性 Ch1 Schema / Instance / Metadata / Data Dictionary 模式 / 实例 / 元数据 / 数据字典 Ch1–2 Superkey / Candidate Key / Primary Key / Foreign Key 超码 / 候选码 / 主码 / 外码 Ch2 Referential Integrity Constraint 参照完整性约束 Ch2, Ch4 Declarative vs. Procedural Query Language 声明式 vs 过程式查询语言 Ch1, Ch6 Aggregate Function / Scalar Subquery / Correlated Subquery 聚集函数 / 标量子查询 / 相关子查询 Ch3 Three-Valued Logic (true / false / unknown) 三值逻辑 Ch3 Natural / Inner / Left / Right / Full Outer Join 自然 / 内 / 左外 / 右外 / 全外连接 Ch4 View Expansion / Materialized View / Updatable View 视图展开 / 物化视图 / 可更新视图 Ch4 Cascading Actions (on delete cascade / set null) 级联动作（级联删除 / 置空） Ch4 Authorization / Privilege / Role / Grant Option 授权 / 权限 / 角色 / 转授权选项 Ch4 Trigger / Recursive Query / Rollup / Cube / SQL Injection 触发器 / 递归查询 / 上卷 / 立方体 / SQL注入 Ch5 Selection (σ) / Projection (Π) / Rename (ρ) / Division (÷) 选择 / 投影 / 更名 / 除法 Ch6 Entity Set / Relationship Set / Mapping Cardinality 实体集 / 联系集 / 映射基数 Ch7 Total vs. Partial Participation 全参与（双线）vs 部分参与（单线） Ch7 Weak Entity Set / Identifying Entity / Discriminator 弱实体集 / 标识实体 / 分辨符（虚下划线） Ch7 Composite / Multivalued / Derived Attribute 复合 / 多值 / 派生属性 Ch7 Specialization / Generalization / Disjoint / Aggregation 特化 / 概化 / 不相交 / 聚集 Ch7 Functional Dependency (FD) / Trivial FD / Attribute Closure 函数依赖 / 平凡依赖 / 属性闭包 Ch8 Armstrong's Axioms (Reflexivity, Augmentation, Transitivity) Armstrong 公理（自反、增补、传递） Ch8 Canonical Cover / Extraneous Attribute 正则覆盖 F c / 冗余属性 Ch8 Lossless-Join / Dependency-Preserving Decomposition 无损连接分解 / 保持依赖分解 Ch8 Prime Attribute / Partial Dependency / Transitive Dependency 主属性 / 部分依赖 / 传递依赖 Ch8 Multivalued Dependency (MVD) / 4NF 多值依赖 / 第四范式 Ch8 Seek Time / Rotational Latency / Block Transfer 寻道时间 / 旋转延迟 / 块传输 Ch10 Slotted-Page Structure / Free List / Pinned Block 分槽页结构 / 空闲链表 / 钉住块 Ch10 Clustering (Primary) vs. Secondary / Dense vs. Sparse Index 聚集(主)索引 vs 辅助索引 / 稠密 vs 稀疏索引 Ch11 B+-Tree / Search Key / Bucket Overflow / Static Hashing B+ 树 / 搜索码 / 桶溢出 / 静态散列 Ch11 External Sort-Merge / Initial Runs / Merge Passes 外部归并排序 / 初始归并段 / 归并趟数 Ch12 Block Nested-Loop Join / Indexed NLJ / Merge-Join / Hash-Join 块嵌套循环 / 索引嵌套 / 归并 / 散列连接 Ch12 Materialization vs. Pipelining (Demand- vs. Producer-driven) 物化 vs 流水线（拉模式 vs 推模式） Ch12 Equivalence Rules / Selectivity / Equi-depth Histogram 等价规则 / 选择率 / 等深直方图 Ch13 Left-Deep Join Tree / Heuristic Optimization 左深连接树 / 启发式优化 Ch13 Atomicity / Consistency / Isolation / Durability (ACID) 原子性 / 一致性 / 隔离性 / 持久性 Ch14 Conflict Serializability / Precedence Graph / Topological Sort 冲突可串行化 / 前驱图 / 拓扑排序 Ch14 Recoverable / Cascadeless Schedule / Isolation Level 可恢复 / 无级联调度 / 隔离级别 Ch14 Two-Phase Locking (2PL) / Lock Point / Strict & Rigorous 2PL 两阶段封锁 / 锁点 / 严格与强严格 2PL Ch15 Deadlock Prevention (Wait-Die / Wound-Wait) / Wait-for Graph 死锁预防（老等少死 / 老杀少等）/ 等待图 Ch15 Starvation / Multiple Granularity / Intention Lock (IS/IX/SIX) 饥饿(饿死) / 多粒度 / 意向锁 Ch15 Volatile / Nonvolatile / Stable Storage / Fail-Stop 易失 / 非易失 / 稳定存储 / 故障停止假设 Ch16 Write-Ahead Logging (WAL) / Deferred vs. Immediate Modification 先写日志规则 / 延迟 vs 立即修改 Ch16 Checkpoint / Compensation Log Record (CLR) / Idempotent 检查点 / 补偿日志记录 / 幂等性 Ch16",
    "snippet": "考前速查 · 🔤 四、英文期末试卷必识核心术语表（60+ 词）"
  },
  {
    "id": "sec-ppt-models",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ppt-models",
    "module": "模块一·基础模型",
    "title": "数据模型与设计层次 · 同一个选课系统，为什么要画图又要建表？",
    "tags": "数据模型 Data Model 逻辑设计 物理设计 第 1 章课件 · 第 10、16–19 页 数据模型规定了用什么方式表达数据、联系和约束。比如“林夏选了数据库”这件事，画 E-R 图时会画出学生、课程和两者之间的选课联系。换成关系模型，就用三张表，靠学号和课程号把记录对应起来。 逻辑设计决定要建哪些表、哪些列能唯一识别一行。物理设计再决定记录如何存放、在哪些列建索引。若题目只说“给学号加一个索引”，表里仍然记录同样的事实。 课件还列举了对象模型和半结构化模型。比如同一批 XML 记录里，有的学生有多个电话，有的没有电话，文档可以用不同数量的子元素表达这种差异。",
    "snippet": "第 1 章课件 · 第 10、16–19 页 · 数据模型规定了用什么方式表达数据、联系和约束。比如“林夏选了数据库”这件事，画 E-R 图时会画出学生、课程和两者之间的选课联系。换成关系模型，就用三张…"
  },
  {
    "id": "sec-ppt-sets",
    "type": "section",
    "page": "module1-basics.html",
    "anchor": "ppt-sets",
    "module": "模块一·基础模型",
    "title": "并集、交集与差集 · 怎样找出只选了数据库的同学？",
    "tags": "并集 交集 差集 过程式 声明式 第 2 章课件 · 第 10–18 页 只考虑 DB 和 OS。设选 DB 的学号集合 A = {S1, S2}，选 OS 的集合 B = {S1}。先把两张名单都投影到学号这一列，再做集合运算。 想知道什么运算结果SQL 写法 至少选了一门A ∪ BS1、S2UNION 两门都选A ∩ BS1INTERSECT 选 DB 没选 OSA − BS2EXCEPT 选 OS 没选 DBB − A空集EXCEPT，交换两边 差集有方向。若还有第三门课，A − B 只能说明没选 OS，无法断定这个人只选过 DB。写代数式时要把每一步列出来，这叫过程式描述。SQL 主要说明要什么结果，系统可以自己安排查找路径。",
    "snippet": "第 2 章课件 · 第 10–18 页 · 只考虑 DB 和 OS。设选 DB 的学号集合 A = {S1, S2}，选 OS 的集合 B = {S1}。先把两张名单都投影到学号这一列，再做集合运…"
  },
  {
    "id": "sec-ppt-selfjoin",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ppt-selfjoin",
    "module": "模块二·SQL与代数",
    "title": "自连接与边界条件 · 怎样比较同一张表里的两行？",
    "tags": "自连接 别名 AS BETWEEN UNION ALL 第 3 章课件 · 第 23、27–29 页 假设要找同院系的学生搭档。把同一张表分别叫作 a 和 b，就能同时谈论两位学生。这叫自连接，两个别名只是为了区分角色，不需要复制表。 SELECT a.name, b.name FROM Student AS a JOIN Student AS b ON a.dept = b.dept AND a.sid < b.sid; 计算机系有林夏和许安，结果只有这一对。把小于号改成不等号，就会同时列出“林夏、许安”和“许安、林夏”。去掉学号条件还会让人和自己配对。 另外两个常见边界也可以用小数据检查。BETWEEN 70 AND 90 包含两端的 70 和 90。若两份单列名单里 S1 分别出现 2 次和 1 次，UNION 只保留 1 次，UNION ALL 则保留 3 次。",
    "snippet": "第 3 章课件 · 第 23、27–29 页 · 假设要找同院系的学生搭档。把同一张表分别叫作 a 和 b，就能同时谈论两位学生。这叫自连接，两个别名只是为了区分角色，不需要复制表。 SELECT a.…"
  },
  {
    "id": "sec-ppt-cte",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ppt-cte",
    "module": "模块二·SQL与代数",
    "title": "WITH与标量子查询 · 一条查询要用两次统计结果，怎么写？",
    "tags": "WITH CTE 公共表表达式 标量子查询 UNIQUE 相关子查询 第 3 章课件 · 第 40–43、55、60–62 页 先求每门课的选课人数，再找人数高于各课平均值的课程。课件用院系工资总额讲这类题，换成三条选课记录也能算明白。 WITH sizes AS ( SELECT cid, COUNT(*) AS n FROM Enroll GROUP BY cid ), mean_size AS ( SELECT AVG(1.0 * n) AS avg_n FROM sizes ) SELECT cid, n FROM sizes WHERE n > (SELECT avg_n FROM mean_size); 第一步，sizes 有两行，DB 为 2，OS 为 1。第二步，mean_size 算出 (2 + 1) ÷ 2 = 1.5。最后，只有 DB 的人数大于 1.5。这里从 Enroll 开始，平均值只考虑有人选的课。 WITH 给中间结果命名，多个定义用逗号分开，最后一个定义后直接写主查询。括号里的子查询用在单值位置，称为标量子查询。标准 SQL 中它只能返回一列，零行按 NULL 处理，多行会出错。 如果题目改成“最多开过一次”，开过零次也符合。课件用 UNIQUE (子查询) 检查结果是否有重复，子查询只返回该课程号。也可以从课程表逐门查对应的教学班，用 COUNT(*) <= 1 表达次数限制。",
    "snippet": "第 3 章课件 · 第 40–43、55、60–62 页 · 先求每门课的选课人数，再找人数高于各课平均值的课程。课件用院系工资总额讲这类题，换成三条选课记录也能算明白。 WITH sizes AS ( SELEC…"
  },
  {
    "id": "sec-ppt-fkcheck",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ppt-fkcheck",
    "module": "模块二·SQL与代数",
    "title": "外码检查与大对象 · 父记录还没建好，外码检查会发生什么？",
    "tags": "延迟检查 外键 参照完整性 自引用 CREATE DOMAIN BLOB CLOB 第 4 章课件 · 第 30–39 页 课件里的 Person 表同时保存本人编号和父母编号。假设子女记录写着父亲编号 P1，而 P1 本人的记录尚未插入。若每条语句结束就检查外码，第一条插入会被拒绝。 可行办法适用条件 先插入父母，再插入子女被引用的记录能先建好 先留空，稍后补上父母编号相应外码列允许 NULL 事务结束时再统一检查系统支持延迟检查，且约束已设置为延迟检查 延迟只改变检查时机。到提交时仍找不到 P1，约束依旧不能通过。选课时也一样，必须先有对应的学生记录，或在允许延迟检查的事务中及时补齐。 建表时还可以把多张表共用的取值规则定义为域（CREATE DOMAIN）。学生证照片是二进制内容，可用 BLOB 表示，长篇文字可用 CLOB 表示。具体类型名和语法随数据库而异。",
    "snippet": "第 4 章课件 · 第 30–39 页 · 课件里的 Person 表同时保存本人编号和父母编号。假设子女记录写着父亲编号 P1，而 P1 本人的记录尚未插入。若每条语句结束就检查外码，第一条插入…"
  },
  {
    "id": "sec-ppt-assignment",
    "type": "section",
    "page": "module2-query.html",
    "anchor": "ppt-assignment",
    "module": "模块二·SQL与代数",
    "title": "赋值与数据修改 · 用关系代数怎样表示退课、选课和改分？",
    "tags": "赋值 Assignment 插入 删除 更新 广义投影 第 6 章课件 · 第 25–26、43–46 页 读 r ← E 时，先用原来的数据计算右边的表达式 E，再把结果作为 r 的新内容。这里 r 的列为 (学号, 课程号, 成绩)，以下三行从同一份原表分别开始。 操作代数式怎样理解 退课r ← r − DD 是筛出来要退掉的完整记录 选课r ← r ∪ NN 是要加入的新记录，列要与 r 相容 统一调分r ← πsid, cid, score + 2 → score(r)保留前两列，重新计算成绩列 例如成绩原来是 90 和 70，第三种操作会得到 92 和 72。若只给 DB 调分，先把 DB 行和其他行分开，只对前者做广义投影，再把两部分并起来。这里假设分数已知且调整后仍合法。",
    "snippet": "第 6 章课件 · 第 25–26、43–46 页 · 读 r ← E 时，先用原来的数据计算右边的表达式 E，再把结果作为 r 的新内容。这里 r 的列为 (学号, 课程号, 成绩)，以下三行从同一份原表分…"
  },
  {
    "id": "sec-ppt-role",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ppt-role",
    "module": "模块三·ER与范式",
    "title": "角色与三元联系 · 先修课和当前课来自同一张表，箭头应该怎么看？",
    "tags": "角色 Roles 递归联系 三元联系 基数约束 第 7 章课件 · 第 20、28–29、61–62 页 “数据库要求先修数据结构”涉及两门课程。两端都是 Course，但一端扮演当前课程，另一端扮演先修课。转表时分别叫 course_id 和 prereq_id，它们都指向课程表。把两个值交换，要求就完全变了。 再看三元联系“教师指导学生做项目”。若从联系指向教师画箭头，先固定另外两端，即一个学生和一个项目的组合至多对应一位教师。换到另一个项目，同一个学生仍可以有另一位导师。 只记“学生认识哪些老师”和“学生参加哪些项目”，就可能拼出未发生过的指导关系。判断能否拆成二元联系，可以先试着从拆开的记录还原原来的三元组。",
    "snippet": "第 7 章课件 · 第 20、28–29、61–62 页 · “数据库要求先修数据结构”涉及两门课程。两端都是 Course，但一端扮演当前课程，另一端扮演先修课。转表时分别叫 course_id 和 prereq…"
  },
  {
    "id": "sec-ppt-participation",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ppt-participation",
    "module": "模块三·ER与范式",
    "title": "全参与和部分参与 · E-R 图转表时，哪些联系表应该保留？",
    "tags": "部分参与 全参与 去掉冗余 一对多 角色 第 7 章课件 · 第 41–53 页 课件先把各个联系都转成关系模式，再逐个去掉冗余。按照第 45 页的小结，处理一对多时要先看“多”端是否全参与。 业务规则按课件步骤处理原因 每名学生必须属于一个院系把院系号并入学生表每名学生恰好需要一个院系号 学生可以还没有导师单独保留指导关系表只有已经分配导师的学生才有对应行 学生与课程是多对多保留选课表同一学号可以对应多门课 教学班靠课程识别教学班表已含课程号，省掉重复的标识联系表标识所需的列已经齐全 实际设计中，可选的导师也可以用允许 NULL 的外码表示。做课件里的转表练习时，先写明参与约束，再按课堂步骤决定保留或合并。角色不同的先修联系也应保留两个角色列。",
    "snippet": "第 7 章课件 · 第 41–53 页 · 课件先把各个联系都转成关系模式，再逐个去掉冗余。按照第 45 页的小结，处理一对多时要先看“多”端是否全参与。 业务规则按课件步骤处理原因 每名学生必须…"
  },
  {
    "id": "sec-ppt-bcnfprojection",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ppt-bcnfprojection",
    "module": "模块三·ER与范式",
    "title": "BCNF依赖投影 · 分解后看不到原来的依赖，为什么还会违反 BCNF？",
    "tags": "依赖投影 F+ BCNF 无损 保持依赖 第 8 章课件 · 第 46–48、52–55 页 课件给出 R(A,B,C,D,E)，依赖为 A → B、BC → D。分解得到 AB 和 ACDE。原来的两条依赖都用到 B，乍看 ACDE 里似乎没有规则需要检查。 先算原表中的闭包。从 AC 出发，A 能推出 B，有了 B 和 C 就能推出 D，所以 (AC)⁺ = {A,B,C,D}。再和 ACDE 取交集，留下 A、C、D。 再看子表。AC → D 仍然成立，但 AC 推不出 E，无法唯一确定 ACDE 的整行。这就是一条违反 BCNF 的依赖。继续按它拆成 ACD 和 ACE，公共列 AC 可以决定 ACD，故这一步无损。 另一个例子是 R(J,K,L)，只有 JK → L、L → K。按 L → K 拆成 LK 和 JL，连接无损，但两张表各自都看不到 JK → L。只用分表内的依赖，从 JK 也推不出 L，所以这个分解没有保持全部依赖。",
    "snippet": "第 8 章课件 · 第 46–48、52–55 页 · 课件给出 R(A,B,C,D,E)，依赖为 A → B、BC → D。分解得到 AB 和 ACDE。原来的两条依赖都用到 B，乍看 ACDE 里似乎没有…"
  },
  {
    "id": "sec-ppt-denorm",
    "type": "section",
    "page": "module3-design.html",
    "anchor": "ppt-denorm",
    "module": "模块三·ER与范式",
    "title": "多值依赖与反规范化 · 到了 BCNF 还可能重复吗？",
    "tags": "第四范式 多值依赖 反规范化 Denormalization 物化视图 第 8 章课件 · 第 76–83 页 假设一名教师有两个电话号码、两个孩子，电话号码与孩子之间没有对应关系。把“教师、电话、孩子”都放在一张表，要列出 2 × 2 = 4 种组合。再加一个电话就得多写两行。 在没有其他非平凡函数依赖的前提下，这张表可以满足 BCNF。重复来自两组独立的多值事实。把它拆成“教师与电话”“教师与孩子”，就能分别维护。这是理解多值依赖和第四范式的直观例子，课件将这部分列为了解。 反过来，若经常同时读取课程名和先修课号，也可能为了减少连接而保存预先合并的结果。反规范化要付出额外空间和同步更新的代价。另一种做法是保留规范化的基表，用物化视图保存查询结果，并约定刷新时机。",
    "snippet": "第 8 章课件 · 第 76–83 页 · 假设一名教师有两个电话号码、两个孩子，电话号码与孩子之间没有对应关系。把“教师、电话、孩子”都放在一张表，要列出 2 × 2 = 4 种组合。再加一个电…"
  },
  {
    "id": "sec-ppt-lru",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-lru",
    "module": "模块四·索引与优化",
    "title": "LRU逐页演算 · 缓存明明能装两页，为什么一次也没命中？",
    "tags": "LRU MRU Toss-immediate 缓冲区置换 第 10 章课件 · 第 10–12 页 假设缓冲区最初为空，只有两个位置，按 A、B、C、A、B、C 的顺序访问。LRU 每次淘汰最久没用的页。把刚用过的页写在右边，跟着算一遍。 本次访问处理后留在缓冲区淘汰谁 AA无 BA、B无 CB、CA AC、AB BA、BC CB、CA 每次要用的页恰好刚被淘汰，六次都没命中。若能容纳三页，第二遍就会全部命中。因此“零命中”取决于访问顺序和容量。嵌套循环反复扫内表时，系统还可考虑优先替换最近用完的页（MRU），或在明确不再需要某页时立即释放它（Toss-immediate）。",
    "snippet": "第 10 章课件 · 第 10–12 页 · 假设缓冲区最初为空，只有两个位置，按 A、B、C、A、B、C 的顺序访问。LRU 每次淘汰最久没用的页。把刚用过的页写在右边，跟着算一遍。 本次访问处理…"
  },
  {
    "id": "sec-ppt-catalog",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-catalog",
    "module": "模块四·索引与优化",
    "title": "数据字典 · 查询还没开始，系统怎么知道表里有哪些列？",
    "tags": "数据字典 系统目录 Data Dictionary Catalog 元数据 第 10 章课件 · 第 23–24 页 输入 SELECT score FROM Enroll 后，系统要先确认表和列存在，再判断可用的读取方式。描述数据的数据叫元数据，记录这些信息的系统目录也叫数据字典。 想回答的问题需要查的目录信息 score 是数字还是文字？列名、类型和长度 能不能再插入同一人的同一门课？主码、唯一约束和外码 有没有按课程号查找的捷径？索引类型及所含列 估计要读多少数据？行数、页数和列值分布等统计信息 “林夏考了 90”是业务数据，“score 是整数列”是元数据。目录里的统计信息可能只在某些时刻更新，所以优化器的估计和查询实际行数可以不同。",
    "snippet": "第 10 章课件 · 第 23–24 页 · 输入 SELECT score FROM Enroll 后，系统要先确认表和列存在，再判断可用的读取方式。描述数据的数据叫元数据，记录这些信息的系统目录…"
  },
  {
    "id": "sec-ppt-composite",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-composite",
    "module": "模块四·索引与优化",
    "title": "复合索引与多级索引 · 两个单列索引和一个复合索引有什么区别？",
    "tags": "复合索引 多列索引 联合索引 多键访问 字典序 多级索引 第 11 章课件 · 第 9、14–20、36–38、67 页 课件要查金融系里工资为 80,000 的教师。可以先按院系找人再核对工资，也可以分别找到两份记录指针列表并取交集。若经常同时查这两列，可以考虑建一个复合索引。 CREATE INDEX dept_salary ON instructor (dept_name, salary); 按字典序看一遍。先排院系，同系内再排工资。假设索引顺序是 (CS, 70000)、(CS, 80000)、(Finance, 65000)、(Finance, 80000)。查 Finance 且工资低于 80,000，只要在 Finance 这一段里找。若只查工资为 80,000，两条结果却分散在不同院系中。 多级索引解决另一个问题。当目录本身跨了很多页，再给目录页建一层稀疏目录。它说的是有几层，复合索引说的是每个键由几列组成。同一个索引可以同时是多列、多级的。 同一工资对应多位教师时，课件第 9 页画了一个指针桶。目录项先找到桶，桶内每个指针再指向一条实际记录。记录可能散在不同页，找到目录项后仍有读取数据页的成本。",
    "snippet": "第 11 章课件 · 第 9、14–20、36–38、67 页 · 课件要查金融系里工资为 80,000 的教师。可以先按院系找人再核对工资，也可以分别找到两份记录指针列表并取交集。若经常同时查这两列，可以考虑建一个复合…"
  },
  {
    "id": "sec-ppt-deleteleaf",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-deleteleaf",
    "module": "模块四·索引与优化",
    "title": "B+树删除 · 删掉一个键，为什么连根节点也会变？",
    "tags": "B+ 树删除 合并 重分配 Coalesce Redistribute 第 11 章课件 · 第 49–53 页 沿用 4 阶树的例子。根里只有分隔键 25，两片叶子是 [10, 20] 和 [25, 30]。非根叶至少要有 ⌈(4 − 1) ÷ 2⌉ = 2 个键。 删除 10 后，左叶只剩 20，低于下限。左右合计三个键，正好装得进一片叶子。把它们合成 [20, 25, 30]，父节点删掉对应的分隔键和多余的指针。 根只剩一个孩子，让这个孩子成为新根，整棵树就少了一层。若相邻节点的键合起来超过容量，则可以在兄弟间重新分配，并更新父层分隔键。课件把删除列为了解，重点是看懂何时合并、何时调整边界。",
    "snippet": "第 11 章课件 · 第 49–53 页 · 沿用 4 阶树的例子。根里只有分隔键 25，两片叶子是 [10, 20] 和 [25, 30]。非根叶至少要有 ⌈(4 − 1) ÷ 2⌉ = 2 个键…"
  },
  {
    "id": "sec-ppt-joincost",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-joincost",
    "module": "模块四·索引与优化",
    "title": "连接代价对比 · 同两张表做连接，为什么能少读近 200 万块？",
    "tags": "嵌套循环连接 NLJ BNLJ 块传输 寻道 第 12 章课件 · 第 19–28 页 沿用课件给出的数据。student 有 5,000 行，占 100 块。takes 有 10,000 行，占 400 块。先固定 student 为外表，忽略写出结果，只数块传输。 做法内表要扫几遍总传输块数 逐行嵌套循环，按最坏情况每行一次，共 5,000 遍100 + 5,000 × 400 = 2,000,100 每次读外表 1 块每块一次，共 100 遍100 + 100 × 400 = 40,100 假设内存有 12 块每批 10 块，共 10 遍100 + 10 × 400 = 4,100 差别在于一遍内表能服务多少外表记录。最后一行给内表和输出各留 1 块，剩下 10 块一次能放下 500 条学生记录。把传输次数换成耗时，还要加寻道代价。 再把逐行算法的外表换成 takes，传输变为 400 + 10,000 × 100 = 1,000,400，寻道却从 5,100 增到 10,400。若题目给出了每块传输和每次寻道的时间，就把两项分别乘好再相加。",
    "snippet": "第 12 章课件 · 第 19–28 页 · 沿用课件给出的数据。student 有 5,000 行，占 100 块。takes 有 10,000 行，占 400 块。先固定 student 为外表…"
  },
  {
    "id": "sec-ppt-pipeline",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-pipeline",
    "module": "模块四·索引与优化",
    "title": "物化与流水线 · 可以一边查，一边把结果送到下一步吗？",
    "tags": "物化 Materialization 流水线 Pipelining 需求驱动 生产者驱动 第 12 章课件 · 第 43–50 页 要列出办公楼在 Watson 的教师姓名，先筛院系，再按院系连接教师表，最后只留姓名。怎样把筛选结果交给连接操作，有两种不同安排。 物化先把中间结果完整保存，再交给下一步。若临时结果有 20 块，全部写到磁盘再完整读一次，就多出 40 次块传输。需要多次复用中间结果时，这种安排也可能划算。 流水线把能用的行直接交给下一步。拉模式是上层要一行，下层再找一行。推模式是下层先产生结果，放入缓冲区，缓冲区满了就等上层取走。 若还要求按工资从高到低输出，又没有能提供顺序的索引，完整排序通常要先看完输入。这个位置就不能指望读到第一条记录后立刻给出第一名。",
    "snippet": "第 12 章课件 · 第 43–50 页 · 要列出办公楼在 Watson 的教师姓名，先筛院系，再按院系连接教师表，最后只留姓名。怎样把筛选结果交给连接操作，有两种不同安排。 物化先把中间结果完整…"
  },
  {
    "id": "sec-ppt-histogram",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-histogram",
    "module": "模块四·索引与优化",
    "title": "直方图与不同值 · 筛完有 200 行，为什么不同值个数只有 1？",
    "tags": "直方图 等宽 等深 V(A,r) 选择率 不同值估算 第 13 章课件 · 第 25–28、33–36 页 假设选 DB 得到 200 条记录，每行的课程号都是 DB。结果行数是 200，课程号的不同值个数 V 却只有 1。如果一条也没选中，V 就是 0。无论怎么估，不同值数都不能超过结果行数。 如果过滤条件换成分数范围，光知道平均数就不够了。看八个成绩 40、41、42、43、44、70、80、90，分成两个桶来记录分布。 划分方式第一桶第二桶 等宽，分数跨度相同40–69，共 5 人70–99，共 3 人 等深，每桶人数相同40、41、42、4344、70、80、90 等宽让每个区间一样宽，等深让每个桶里的人数尽量相等。课件这张直方图的纵轴表示元组数。若只知道一个桶内有多少人，条件又刚好截在桶中间，仍要估计桶内的分布。",
    "snippet": "第 13 章课件 · 第 25–28、33–36 页 · 假设选 DB 得到 200 条记录，每行的课程号都是 DB。结果行数是 200，课程号的不同值个数 V 却只有 1。如果一条也没选中，V 就是 0。无论…"
  },
  {
    "id": "sec-ppt-dp",
    "type": "section",
    "page": "module4-storage-query.html",
    "anchor": "ppt-dp",
    "module": "模块四·索引与优化",
    "title": "连接顺序与动态规划 · 三张表连接，优化器会先试哪些组合？",
    "tags": "动态规划 Dynamic Programming 左深树 连接顺序 第 13 章课件 · 第 38–48 页 用 S、E、C 表示学生、选课、课程。假设只考虑内连接，先各自选择读表的方式，再计算两表组合的代价，最后考虑第三张表。下面用假设的代价单位演示，数字越小越好。 左深执行计划前两表的代价加入第三表的代价合计 (S ⋈ E) ⋈ C3080110 (E ⋈ C) ⋈ S452065 (S × C) ⋈ E20040240 这三个候选方案里，第一步最便宜的是 S ⋈ E，但总成本最低的是第二行。如果课程表先筛掉了绝大多数课，E ⋈ C 的结果就可能很小，后面再找学生会便宜很多。 动态规划会保存已经算过的子集方案，之后遇到同一组表就复用。若只考虑左深树，最后一步的右侧必须是单张基表，所以只需轮流试谁放在最后。实际比较还要留意已有排序能否为下一步省事。",
    "snippet": "第 13 章课件 · 第 38–48 页 · 用 S、E、C 表示学生、选课、课程。假设只考虑内连接，先各自选择读表的方式，再计算两表组合的代价，最后考虑第三张表。下面用假设的代价单位演示，数字越小…"
  },
  {
    "id": "sec-ppt-autocommit",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ppt-autocommit",
    "module": "模块五·事务与恢复",
    "title": "自动提交 · 两条 SQL 都能执行，为什么还要划定事务边界？",
    "tags": "自动提交 Auto Commit COMMIT ROLLBACK 第 14 章课件 · 第 3–7、35 页 沿用课件的转账例子，假设 A 有 1,000 元，B 有 500 元，要转 50 元。正确结果是 950 和 550。如果第一条扣款语句已经自动提交，第二条入账语句却执行失败，两边合计就只剩 1,450 元。 把扣款和入账放在同一个事务里，检查两边是否各更新了预期的一行。都成功才 COMMIT，任一步失败就 ROLLBACK。尤其要留意“账户不存在”可能只会更新零行，程序仍需检查受影响行数。 选课同理。扣减名额时可以把“余量大于 0”写进更新条件，确认确实扣到了名额再登记选课。若登记失败，两步一起撤销。写程序前要确认连接的自动提交设置。",
    "snippet": "第 14 章课件 · 第 3–7、35 页 · 沿用课件的转账例子，假设 A 有 1,000 元，B 有 500 元，要转 50 元。正确结果是 950 和 550。如果第一条扣款语句已经自动提交，第…"
  },
  {
    "id": "sec-ppt-phantom",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ppt-phantom",
    "module": "模块五·事务与恢复",
    "title": "三种读现象 · 同一个事务读两次，变的是分数还是名单？",
    "tags": "脏读 不可重复读 幻读 Dirty Read Non-repeatable Read Phantom 第 14 章课件 · 第 26–28、33–35 页 假设 T1 在一个事务内先后查询两次，期间 T2 在修改数据。区分三种读现象，先问 T2 提交了没有，再看第二次查的对象。 T1 观察到的现象T2 在中间做了什么名称 读到 92，后来改分被撤销把 90 改成 92，未提交脏读 同一条成绩从 90 变成 92改分并提交不可重复读 两次查 DB 名单，第二次多了许安插入符合条件的新选课记录并提交幻读 不可重复读关注同一条记录的值。幻读关注同一个筛选条件匹配的记录集合。课件中的 SQL-92 分级描述允许出现哪些现象，具体数据库的默认级别和实际保证还要看实现。",
    "snippet": "第 14 章课件 · 第 26–28、33–35 页 · 假设 T1 在一个事务内先后查询两次，期间 T2 在修改数据。区分三种读现象，先问 T2 提交了没有，再看第二次查的对象。 T1 观察到的现象T2 在中…"
  },
  {
    "id": "sec-ppt-queue",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ppt-queue",
    "module": "模块五·事务与恢复",
    "title": "锁队列与饥饿 · 读锁彼此兼容，为什么新来的读者还要排队？",
    "tags": "锁表 锁转换 升级 降级 饥饿 Starvation 排队 第 15 章课件 · 第 7、13–18、32 页 锁管理器为每个数据项维护请求队列。假设教材中的 Q 是一门课的余量。T1 已持有共享锁 S，T2 申请排他锁 X，随后 T3 又申请共享锁 S。 顺序请求采用排队策略时的处理 1T1 读 Q授予 S 锁 2T2 要修改 Q与 T1 冲突，等待 3T3 读 Q排在 T2 后面，避免写者一直等 4T1 释放T2 得到 X 锁，用完释放后才轮到 T3 若允许新读者不断越过 T2，系统一直有人在工作，T2 却可能永远等不到。这叫饥饿。死锁则是形成了互相等待的环。死锁恢复时若总让同一个事务回滚，也可能造成饥饿。 同一事务从读改为写，需要把 S 升级成 X，其他读者也要先释放。基本两阶段锁中，升级只能在增长阶段，X 降为 S 只能在缩减阶段。",
    "snippet": "第 15 章课件 · 第 7、13–18、32 页 · 锁管理器为每个数据项维护请求队列。假设教材中的 Q 是一门课的余量。T1 已持有共享锁 S，T2 申请排他锁 X，随后 T3 又申请共享锁 S。 顺序请…"
  },
  {
    "id": "sec-ppt-stable",
    "type": "section",
    "page": "module5-txn-recovery.html",
    "anchor": "ppt-stable",
    "module": "模块五·事务与恢复",
    "title": "稳定存储与写回 · 执行了 write(X)，为什么断电后磁盘仍是旧值？",
    "tags": "稳定存储 双副本 部分写 input output read write 缓冲区 第 16 章课件 · 第 7–12、14–15、25 页 设磁盘块 B 存着余量 X = 1。把磁盘、共享缓冲区、事务私有变量看成三个位置，就能分清课件里的四个操作。 动作数据从哪里到哪里磁盘上的 X input(B)把磁盘块装入共享缓冲区1 read(X)缓冲区的 1 复制给事务变量1 本地减 1，再 write(X)把变量的新值 0 写回共享缓冲区1 output(B) 成功完成把包含 X 的整个块写回磁盘0 因此 write(X) 本身不能证明数据已经落盘。一个共享块还可能包含多个事务的修改，写出该块前，要先保证相关日志已安全保存。 写一半断电怎么办？课件的稳定存储模型维护两份块副本，先成功写完第一份，再写第二份。恢复时若一份校验失败，就用完好的那份修复。若两份都完整却不同，在这个写入顺序下用第一份更新第二份。修好副本之后，哪些事务该撤销仍要由日志判定。",
    "snippet": "第 16 章课件 · 第 7–12、14–15、25 页 · 设磁盘块 B 存着余量 X = 1。把磁盘、共享缓冲区、事务私有变量看成三个位置，就能分清课件里的四个操作。 动作数据从哪里到哪里磁盘上的 X inpu…"
  }
];
