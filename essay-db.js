// ============================================================
// 简答与大题自评题库：根据简答题、SQL语句题、关系代数题、MySQL编程题、设计题整理
// 自评模式：先默想/手写作答，再对照参考答案，自评"掌握了/没掌握"
// ============================================================
window.ESSAYS_DB = [
// ==================== 简答题 ====================
{id:'e1', ch:1, topic:'数据独立性', title:'简答：什么是数据的独立性？数据库系统中为什么能具有数据独立性？',
 stem:'',
 answer:`① 数据独立性：应用程序与数据库中存储的数据之间相互独立，即数据结构的改变不影响应用程序（用户不必关心数据的存储与表示方式）。
② 原因：数据库采用三级模式 + 两级映像结构。
　· 物理独立性：由模式/内模式映像保证——存储结构改变时只需修改该映像，模式和外模式不变，应用程序不受影响；
　· 逻辑独立性：由外模式/模式映像保证——模式（逻辑结构）改变时只需修改该映像，外模式不变，应用程序不受影响。`},
{id:'e2', ch:1, topic:'三级模式', title:'简答：简述数据库的三级模式结构的优点。',
 stem:'',
 answer:`① 保证数据的独立性（物理独立性、逻辑独立性）；
② 简化了用户接口，外模式面向具体用户，用户只需关心自己的视图；
③ 有利于数据共享，同一数据可被不同用户以不同视图使用；
④ 有利于数据的安全控制与保密，通过外模式屏蔽无关数据；
⑤ DBMS 通过两级映像实现三级模式之间的转换。`},
{id:'e3', ch:7, topic:'视图', title:'简答：概述视图的主要作用。',
 stem:'',
 answer:`① 简化用户的查询操作——把复杂查询封装为视图，用户只需查视图；
② 提供安全保护——通过视图隐藏底层表结构和敏感数据，只暴露允许查看的列/行；
③ 提高逻辑独立性——视图对应外模式，模式改变时可调整视图定义而不影响用户；
④ 数据集成——把来自多个表的数据整合为一个虚拟视图供用户使用。`},
{id:'e4', ch:7, topic:'视图', title:'简答：简述视图与基本表的区别和联系。',
 stem:'',
 answer:`区别：
① 视图是虚拟表，只保存定义、不保存数据，数据仍存储在基本表中；基本表是真正存储数据的表；
② 视图由查询语句动态生成，每次访问都重新计算；基本表的数据是静态存储的；
③ 视图对应外模式，基本表对应模式。
联系：
① 视图基于一个或多个基本表（或视图）定义；
② 对视图的查询和操作最终转化为对基本表的操作；
③ 视图可像基本表一样被查询。`},
{id:'e5', ch:9, topic:'事务', title:'简答：试述事务的概念及事务的 4 个特性。',
 stem:'',
 answer:`① 事务的概念：用户定义的一组数据库操作序列，是数据库应用程序的基本逻辑单元、不可分割的工作单位，要么全做、要么全不做。
② 4 个特性（ACID）：
　· 原子性（Atomicity）：事务中的操作要么全部执行，要么全部不执行；
　· 一致性（Consistency）：事务执行使数据从一个一致性状态转换到另一个一致性状态；
　· 隔离性（Isolation）：并发执行的事务互不干扰，一个事务的内部操作及数据对其他事务是隔离的；
　· 持久性（Durability）：事务一旦提交，对数据库的改变是永久的。`},
{id:'e6', ch:9, topic:'封锁', title:'简答：基本的封锁类型有几种？试述它们的含义。',
 stem:'',
 answer:`两种：排它锁和共享锁。
① 排它锁（X 锁 / 写锁）：事务对数据加 X 锁后即可读又可写；在 X 锁释放前，其他任何事务都不能对该数据加任何类型的锁；
② 共享锁（S 锁 / 读锁）：事务对数据加 S 锁后只能读不能写；其他事务还可以对该数据加 S 锁（共享读），但不能加 X 锁。`},
{id:'e7', ch:12, topic:'范式', title:'简答：有关系 R（职工号，姓名，年龄，性别，单位号，单位名称）如下表，简述 R 是第几范式，为什么？',
 stem:`职工表 R：
| 职工号 | 姓名 | 年龄 | 性别 | 单位号 | 单位名称 |
| E1 | ZHAO | 20 | F | D3 | CCC |
| E2 | QIAN | 25 | M | D1 | AAA |
| E3 | LI | 38 | M | D3 | CCC |
| E4 | LI | 25 | F | D3 | CCC |`,
 answer:`① 找候选码：职工号→姓名、年龄、性别、单位号；职工号→单位号、单位号→单位名称，故职工号→单位名称（传递）。候选码 = 职工号（单一属性）。
② 主属性：职工号；非主属性：姓名、年龄、性别、单位号、单位名称。
③ 候选码是单一属性，非主属性不可能部分依赖码 → 满足 2NF。
④ 存在传递函数依赖：职工号→单位号，单位号→单位名称（单位号不能决定职工号），即非主属性"单位名称"传递依赖于码 → 不满足 3NF。
⑤ 结论：R ∈ 2NF。
（规范化：分解为 R1(职工号,姓名,年龄,性别,单位号)、R2(单位号,单位名称)，二者均达 3NF。）`},
{id:'e8', ch:12, topic:'范式', title:'简答：有关系 R（课程名，教师名，教师地址）如下表。语义：一门课只能由一个老师讲授；一个老师可以讲授多门课；一个教师只有一个教师寝室。简述该关系是否有删除异常和插入异常，若存在，说明在什么情况下发生。',
 stem:`关系 R：
| 课程名 | 教师名 | 教师地址 |
| C1 | 马洁 | D1 |
| C2 | 于洪 | D2 |
| C3 | 李维 | D3 |
| C4 | 于洪 | D2 |`,
 answer:`① 函数依赖：课程名→教师名（一门课一个老师）；教师名→教师地址（一个教师一个寝室）；故课程名→教师地址（传递）。候选码 = 课程名。该关系属于 2NF（存在非主属性对码的传递依赖，不是 3NF）。
② 存在插入异常：新来的教师还没有安排课程时，因为没有课程名（主码不能为空），教师信息无法插入。
③ 存在删除异常：删除某门课程（如 C1）的元组时，该教师（马洁）的信息会一并丢失；若某教师只教一门课，删掉这条记录后教师信息就不存在了。
④ 解决：将 R 分解为 R1(课程名, 教师名)、R2(教师名, 教师地址)，消除传递依赖后两关系均为 3NF，删除 R1 中的课程记录不再影响 R2 中的教师信息。`},

// ==================== SQL 语句大题 ====================
{id:'s1', ch:6, topic:'SQL综合', title:'SQL大题：商品管理系统（建表+增删改查）',
 stem:`商品表 goods（gid CHAR(6) 唯一、gname VARCHAR(50) 必填、price DECIMAL(8,2)、stock INT 必填）：
(1) 写出创建商品表的 SQL 语句，需满足相应约束。
(2) 插入一条记录：商品编号"a001"、名称"矿泉水"、单价 2.00、库存 100。
(3) 修改 gid='a001' 的商品单价为 2.50。
(4) 删除 stock<10 的商品记录。
(5) 查询所有单价大于 5.00 的商品名称和单价。`,
 answer:`(1) CREATE TABLE goods(
　　　gid CHAR(6) PRIMARY KEY,          -- 唯一（主键）
　　　gname VARCHAR(50) NOT NULL,       -- 必填
　　　price DECIMAL(8,2),
　　　stock INT NOT NULL
　　);
(2) INSERT INTO goods VALUES('a001','矿泉水',2.00,100);
(3) UPDATE goods SET price=2.50 WHERE gid='a001';
(4) DELETE FROM goods WHERE stock<10;
(5) SELECT gname, price FROM goods WHERE price>5.00;`},
{id:'s2', ch:6, topic:'SQL综合', title:'SQL大题：学生选课系统（多表查询）',
 stem:`S(S#, SNAME, SAGE, SEX, DEPT#)　D(DEPT#, DNAME)　C(C#, CNAME, CREDIT)　E(S#, C#, GRADE)
(1) 检索所有年龄大于 20 岁的学生姓名和年龄。
(2) 检索每个系别的名称以及该系别中选修了"数据库系统"课程的学生人数。
(3) 检索每门课程的平均成绩，并列出平均成绩低于 70 分的课程编号和课程名称。
(4) 创建视图 male_stu，包含所有男学生的学号、姓名。
(5) 为选课表 E 的"课程编号 C#"和"成绩 GRADE"创建联合索引。`,
 answer:`(1) SELECT SNAME, SAGE FROM S WHERE SAGE > 20;

(2) SELECT D.DNAME, COUNT(*) AS 人数
　　FROM D JOIN S ON D.DEPT# = S.DEPT#
　　　　　 JOIN E ON S.S# = E.S#
　　　　　 JOIN C ON E.C# = C.C#
　　WHERE C.CNAME = '数据库系统'
　　GROUP BY D.DEPT#, D.DNAME;

(3) SELECT C.C#, C.CNAME
　　FROM C JOIN E ON C.C# = E.C#
　　GROUP BY C.C#, C.CNAME
　　HAVING AVG(GRADE) < 70;

(4) CREATE VIEW male_stu AS
　　SELECT S#, SNAME FROM S WHERE SEX = '男';

(5) CREATE INDEX idx_e_cno_grade ON E(C#, GRADE);`},
{id:'s3', ch:6, topic:'SQL综合', title:'SQL大题：图书馆管理系统（查询+视图）',
 stem:`Book(B#, BTITLE, BAUTHOR, BPRICE)　Reader(R#, RNAME, RTYPE)（RTYPE：学生/教师/外部人员）　Borrow(B#, R#, BDATE, RDATE)
(1) 检索所有价格超过 100 元的图书标题和作者。
(2) 分别统计三种读者类型的总读者人数。
(3) 检索读者编号为 '001' 的所有借阅记录：读者编号、图书编号和图书标题。
(4) 创建视图 Tea_Readers，包含所有读者类型为教师的姓名。`,
 answer:`(1) SELECT BTITLE, BAUTHOR FROM Book WHERE BPRICE > 100;

(2) SELECT RTYPE, COUNT(*) AS 人数 FROM Reader GROUP BY RTYPE;

(3) SELECT Borrow.R#, Borrow.B#, BTITLE
　　FROM Borrow JOIN Book ON Borrow.B# = Book.B#
　　WHERE Borrow.R# = '001';

(4) CREATE VIEW Tea_Readers AS
　　SELECT RNAME FROM Reader WHERE RTYPE = '教师';`},
{id:'s4', ch:6, topic:'SQL综合', title:'SQL大题：电影租赁系统（外连接+子查询）',
 stem:`Customer(CustID, Name, Email, MembershipDate)　Movie(MovieID, Title, Genre, ReleaseYear)　Rental(RentalID, CustID, MovieID, RentalDate, ReturnDate)
(1) 检索所有动作类型电影的标题和发行年份。
(2) 检索所有顾客的姓名和邮箱，以及他们最后租赁的电影标题；没有租赁记录的显示"无租赁记录"。
(3) 计算每部电影类型的平均租赁次数，并列出租赁次数少于 10 次的电影类型。
(4) 创建视图 ActiveCustomers，包含过去一年内租赁过电影的顾客编号、姓名和最后租赁日期。`,
 answer:`(1) SELECT Title, ReleaseYear FROM Movie WHERE Genre = '动作';

(2) -- 方法一：LEFT JOIN + 相关子查询
　　SELECT c.Name, c.Email,
　　　　　 IFNULL((SELECT m.Title FROM Rental r JOIN Movie m ON r.MovieID = m.MovieID
　　　　　　　　　 WHERE r.CustID = c.CustID
　　　　　　　　　 ORDER BY r.RentalDate DESC LIMIT 1), '无租赁记录') AS 最后租赁电影
　　FROM Customer c;

(3) SELECT m.Genre, COUNT(*) / COUNT(DISTINCT m.MovieID) AS 平均租赁次数
　　FROM Rental r JOIN Movie m ON r.MovieID = m.MovieID
　　GROUP BY m.Genre
　　HAVING COUNT(*) / COUNT(DISTINCT m.MovieID) < 10;

(4) CREATE VIEW ActiveCustomers AS
　　SELECT c.CustID, c.Name, MAX(r.RentalDate) AS 最后租赁日期
　　FROM Customer c JOIN Rental r ON c.CustID = r.CustID
　　WHERE r.RentalDate >= DATE_SUB(CURDATE(), INTERVAL 1 YEAR)
　　GROUP BY c.CustID, c.Name;`},

// ==================== 关系代数 ====================
{id:'r1', ch:2, topic:'关系代数', title:'关系代数练习一（4题）',
 stem:`S(SNo 学号, SName 姓名, SSex 性别, SMaj 专业)　SC(SNo, CNo, Grade)　C(CNo, CName 课程名, CPre 先行课, CCredit 学分)
1. 找出选修"计算机"专业的女同学名单
2. 求选修课号为 3080 课程的学生姓名和专业
3. 求选修"数据库"课程的学生学号
4. 求所有课程被选修的情况，列出课程号、课程名、先行课、学分、学号和成绩`,
 answer:`1. πSName(σSMaj='计算机' ∧ SSex='女'(S))
2. πSName, SMaj(S ⋈ σCNo='3080'(SC))
3. πSNo(SC ⋈ σCName='数据库'(C))
4. C ⋈ SC（自然连接后列出全部属性：CNo, CName, CPre, CCredit, SNo, Grade）

写法要点：先选择(σ)后投影(π)；涉及多表先连接(⋈)；自然连接自动去掉重复列。`},
{id:'r2', ch:2, topic:'关系代数', title:'关系代数练习二（4题）',
 stem:`S(SNO 学号, SN 姓名, DEPT 所在系, AGE 年龄)　C(CNO 课程号, CN 课程名, CPNO 先修课号)　SC(SNO, CNO, SCORE)
1. 检索学生年龄大于等于 20 岁的学生姓名
2. 检索先修课号为 C2 的课程号
3. 检索学号为 S1 的学生修读的所有课程名及先修课号
4. 检索年龄为 23 岁的学生所修读的课程名`,
 answer:`1. πSN(σAGE≥20(S))
2. πCNO(σCPNO='C2'(C))
3. πCN, CPNO(σSNO='S1'(SC) ⋈ C)
4. πCN(σAGE=23(S) ⋈ SC ⋈ C)

写法要点：先选择(σ)后投影(π)；涉及多表先连接(⋈)；自然连接自动去掉重复列。`},

// ==================== MySQL 编程题 ====================
{id:'p1', ch:15, topic:'存储函数', title:'编程题：存储函数（返回班级辅导员姓名）',
 stem:`数据库 gradem：
　student(sno, sname, ssex, sbirthday, classno, saddress)
　class(classno, classname, inyear, header)
要求：创建一个名为 func_name 的存储函数，传入班级号（classno）时返回该班级的辅导员姓名（header）。`,
 answer:`DELIMITER $$
CREATE FUNCTION func_name(class_no VARCHAR(6)) RETURNS VARCHAR(20)
BEGIN
　DECLARE h VARCHAR(20);
　SELECT header INTO h FROM class WHERE classno = class_no;
　RETURN h;
END$$
DELIMITER ;

-- 调用：SELECT func_name('C001');
要点：存储函数必须有 RETURN；用 SELECT…INTO 给局部变量赋值；函数用 SELECT 调用。`},
{id:'p2', ch:15, topic:'存储函数', title:'编程题：存储函数（返回学生总分）',
 stem:`教学数据库 teaching：
　S(sno, sn, sex, age, dept)　SC(sno, cno, score)
要求：创建一个存储函数 show_average，根据给定的学号（sno）返回该学生的总分。`,
 answer:`DELIMITER $$
CREATE FUNCTION show_average(sid VARCHAR(6)) RETURNS DECIMAL(8,2)
BEGIN
　DECLARE total DECIMAL(8,2);
　SELECT SUM(score) INTO total FROM SC WHERE sno = sid;
　RETURN total;
END$$
DELIMITER ;

-- 调用：SELECT show_average('S1');
要点：总分用聚合函数 SUM；无选课记录时 SUM 返回 NULL（可配合 IFNULL）。`},
{id:'p3', ch:15, topic:'存储过程', title:'编程题：存储过程（按学号查姓名和系别）',
 stem:`数据库 Teaching：S(sno, sn, sex, age, dept)
要求：创建一个名为 QueryTeach 的存储过程，根据学号（sno）查询某同学的姓名（sn）和系别（dept），查询结果由参数 name 和 DE 返回。`,
 answer:`DELIMITER $$
CREATE PROCEDURE QueryTeach(IN sid VARCHAR(6), OUT name VARCHAR(20), OUT DE VARCHAR(20))
BEGIN
　SELECT sn, dept INTO name, DE FROM S WHERE sno = sid;
END$$
DELIMITER ;

-- 调用并查看输出参数：
CALL QueryTeach('S1', @n, @d);
SELECT @n, @d;
要点：OUT 参数用 SELECT…INTO 赋值；过程用 CALL 调用；查看结果需配合会话变量 @。`},
{id:'p4', ch:16, topic:'触发器', title:'编程题：触发器（删除教师时备份）',
 stem:`数据库 gradem：
　teacher(tno, tname, tsex)
　delteacher 表已创建
要求：在 teacher 表上定义名为 trig_teacher 的触发器，当一个教师的信息被删除时，把该教师的编号（tno）和姓名（tname）添加到 delteacher 表中。`,
 answer:`DELIMITER $$
CREATE TRIGGER trig_teacher AFTER DELETE ON teacher FOR EACH ROW
BEGIN
　INSERT INTO delteacher VALUES(OLD.tno, OLD.tname);
END$$
DELIMITER ;

要点：删除操作取删除前的值用 OLD.；INSERT/UPDATE 的新值用 NEW.；触发器不能与表同名冲突。`},
{id:'p5', ch:16, topic:'触发器', title:'编程题：触发器（删除课程时级联删除选课记录）',
 stem:`教学数据库 teaching 中有课程表 c(cno, cn)、选课表 sc(sno, cno, score) 和授课表 tc(tno, cno)。
要求：在 c 表上创建一个触发器，当删除 c 表中的一门课程时，自动同时删除 sc 表和 tc 表中关于此课程的所有数据。`,
 answer:`DELIMITER $
CREATE TRIGGER trigger_name BEFORE DELETE ON c FOR EACH ROW
BEGIN
　DELETE FROM sc WHERE sc.cno = OLD.cno;
　DELETE FROM tc WHERE tc.cno = OLD.cno;
END$
DELIMITER ;

要点：删除操作引用被删记录用 OLD.cno；放在 BEFORE DELETE 中，先清掉外键关联数据再删主表记录；触发器体内多条语句必须用 BEGIN…END 包裹，定义时需用 DELIMITER 临时换结束符。`},
{id:'p6', ch:16, topic:'触发器', title:'编程题：触发器（修改成绩时限定 60～90 分）',
 stem:`教学数据库 teaching 中有选课表 sc(sno, cno, score)。
要求：在 sc 表上创建一个触发器，当修改 sc 表中的成绩时：
(1) 修改后的成绩小于 60 分时，按成绩等于 60 分设定；
(2) 修改后的成绩大于或等于 90 分时，按成绩等于 90 分设定。`,
 answer:`DELIMITER $
CREATE TRIGGER updateScore BEFORE UPDATE ON sc FOR EACH ROW
BEGIN
　IF NEW.score < 60 THEN
　　SET NEW.score = 60;
　ELSEIF NEW.score >= 90 THEN
　　SET NEW.score = 90;
　END IF;
END$
DELIMITER ;

要点：UPDATE 型触发器修改新值用 SET NEW.字段名 = …；校验类操作放在 BEFORE UPDATE，先改好再写入；IF 语句以 END IF 结束。`},

// ==================== 设计题 ====================
{id:'d1', ch:13, topic:'E-R设计', title:'设计题：图书管理系统（E-R图+关系模式）',
 stem:`图书：书号、书名、数量、位置
借书人：借书证号、姓名、单位
出版社：出版社名、邮编、地址、电话、E-mail
约定：任何人可以借多种书，任何一种书可以被多个人借，借书和还书时登记借书日期和还书日期；一个出版社可以出版多种书籍，同一本书仅为一个出版社出版，出版社名唯一。
(1) 设计 E-R 图　(2) 转换为关系模式　(3) 指出每个关系模式的主码`,
 answer:`(1) E-R 图：三个实体——图书(书号,书名,数量,位置)、借书人(借书证号,姓名,单位)、出版社(出版社名,邮编,地址,电话,E-mail)；
　两个联系——"借阅"（借书人—图书 m:n，属性：借书日期、还书日期）、"出版"（出版社—图书 1:n）。
(2)(3) 关系模式及主码（下划线为主码）：
　图书(书号, 书名, 数量, 位置, 出版社名)　　主码：书号（出版社名作外码）
　借书人(借书证号, 姓名, 单位)　　　　　　主码：借书证号
　出版社(出版社名, 邮编, 地址, 电话, E-mail)　主码：出版社名
　借阅(借书证号, 书号, 借书日期, 还书日期)　主码：(借书证号, 书号)　-- m:n 联系独立成表，码为两端主码组合`},
{id:'d2', ch:13, topic:'E-R设计', title:'设计题：商店购物系统（E-R图+关系模式）',
 stem:`"商店"有属性：商店编号、商店名、地址、电话；"顾客"有属性：顾客编号、姓名、地址、年龄、性别。
一个商店有多个顾客购物，一个顾客可以到多个商店购物，顾客每次去商店购物有一个消费金额和日期。
(1) 设计 E-R 图　(2) 转换为关系模式并指出主码`,
 answer:`(1) E-R 图：两个实体——商店(商店编号,商店名,地址,电话)、顾客(顾客编号,姓名,地址,年龄,性别)；
　一个联系——"购物"（商店—顾客 m:n，属性：消费金额、日期）。
(2) 关系模式及主码（下划线为主码）：
　商店(商店编号, 商店名, 地址, 电话)　　主码：商店编号
　顾客(顾客编号, 姓名, 地址, 年龄, 性别)　主码：顾客编号
　购物(顾客编号, 商店编号, 消费金额, 日期)　主码：(顾客编号, 商店编号)　-- m:n 联系独立成表`},
{id:'d3', ch:13, topic:'E-R设计', title:'设计题：学生选课系统（E-R图+关系模式）',
 stem:`学生可查看课程信息（课程号、课程名、学时、学分）并选修（一学生选多门课，一课多学生选）；
学生可查看授课教师信息（教师姓名、性别、学历、职称）；教师可查看选修自己课程的学生信息（学号、姓名、性别、出生日期、班级）；
一个教师可以教授多门课程，一门课程只能由一个教师任教；
考试后教师录入学生成绩，学生查看自己的成绩。
(1) 设计 E-R 图　(2) 转换为关系模式并指出主码`,
 answer:`(1) E-R 图：三个实体——学生(学号,姓名,性别,出生日期,班级)、课程(课程号,课程名,学时,学分)、教师(教师号,姓名,性别,学历,职称)；
　两个联系——"选修"（学生—课程 m:n，属性：成绩）、"任教"（教师—课程 1:n，一个教师教多门课、一门课只有一个教师）。
(2) 关系模式及主码（下划线为主码）：
　学生(学号, 姓名, 性别, 出生日期, 班级)　　主码：学号
　课程(课程号, 课程名, 学时, 学分, 教师号)　　主码：课程号（教师号作外码，1:n 联系并入 n 端）
　教师(教师号, 姓名, 性别, 学历, 职称)　　　　主码：教师号
　选修(学号, 课程号, 成绩)　　　　　　　　　主码：(学号, 课程号)　-- m:n 联系独立成表`},
];
