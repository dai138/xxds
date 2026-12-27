// ============================================================
// C 语言 · 程序设计大题（20 题）
// 原题来源：老师《C 语言期末复习题2026.docx》第四部分 程序设计应用题 第 1～20 题
// 原题逐字取自老师文档，未自行增删题目；另与《期末复习/C语言程序设计20题》核对过题意。
// 老师文档未附参考答案：以下全部为明确标注的 AI 参考解答（非教师答案），
// 已由 tools/test-c-essay.mjs 逐题 gcc 编译并运行测试，仅供自评对照。
// ============================================================
window.ESSAYS_C = [
  {
    id: 'cprog-01', no: 1, ch: 5, topic: '顺序结构',
    short: '长方形面积与周长',
    title: '第 1 题 · 长方形面积与周长',
    stem: '输入长方形的长和宽（正整数），计算并输出其面积与周长。',
    source: '老师《C 语言期末复习题2026》第四部分 第 1 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    long long a, b;
    if (scanf("%lld%lld", &a, &b) != 2) return 0;
    printf("%lld %lld\n", a * b, 2 * (a + b));
    return 0;
}`,
    ambiguity: '题目未规定输出格式；参考解答按“面积 周长”输出，如输入 1 1 输出 1 4；使用 long long 避免大数溢出，若老师要求分行输出只需改 printf。',
    test_note: 'gcc -std=c11 -Wall -Wextra -Werror 编译通过；测试：1 1→1 4；3 4→12 14；100000 200000→20000000000 600000。'
  },
  {
    id: 'cprog-02', no: 2, ch: 5, topic: '选择结构',
    short: '等级说明（switch）',
    title: '第 2 题 · 等级说明（switch）',
    stem: '从键盘输入一个等级字符（A、B、C、D），用 switch 语句输出对应说明：A 为 “90 分以上”，B 为 “80~89 分”，C 为 “70~79 分”，D 为 “60~69 分”，其它字符输出 “无效等级”。',
    source: '老师《C 语言期末复习题2026》第四部分 第 2 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    char level;
    if (scanf(" %c", &level) != 1) return 0;
    switch (level) {
    case 'A': printf("90 分以上\n"); break;
    case 'B': printf("80~89 分\n"); break;
    case 'C': printf("70~79 分\n"); break;
    case 'D': printf("60~69 分\n"); break;
    default:  printf("无效等级\n");
    }
    return 0;
}`,
    ambiguity: '参考解答按题目给出的说明文字原样输出（不带题目中的引号）；输入前加空格可跳过前导空白。',
    test_note: '编译通过；测试：A→90 分以上；B→80~89 分；C→70~79 分；D→60~69 分；x→无效等级；a→无效等级。'
  },
  {
    id: 'cprog-03', no: 3, ch: 5, topic: '循环结构',
    short: '9×9 乘法表',
    title: '第 3 题 · 9×9 乘法表',
    stem: '输出 9×9 乘法表（每行的乘法式子以 i*j = 积 的形式，行末换行）。',
    source: '老师《C 语言期末复习题2026》第四部分 第 3 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    for (int i = 1; i <= 9; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d*%d = %d", i, j, i * j);
            if (j < i) printf("  ");
        }
        printf("\n");
    }
    return 0;
}`,
    ambiguity: '题目未限定上三角/下三角及式子间隔；参考解答按常见下三角输出，第 i 行有 i 个式子，式子形如 2*1 = 2，行末换行。若老师要求完整 9×9 表，把内层循环改为 j = 1; j <= 9 即可。',
    test_note: '编译通过；运行输出 9 行、共 45 个式子，首行 1*1 = 1、末行 9*1 = 9 至 9*9 = 81，逐字符与预期输出一致。'
  },
  {
    id: 'cprog-04', no: 4, ch: 5, topic: '循环结构',
    short: '完数判断',
    title: '第 4 题 · 完数判断',
    stem: '输入一个正整数 n，判断它是否为完数（各真因子之和等于自身，如 6=1+2+3）。是则输出 Yes，否则输出 No。',
    source: '老师《C 语言期末复习题2026》第四部分 第 4 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    int sum = 0;
    for (int i = 1; i < n; i++) {
        if (n % i == 0) sum += i;
    }
    printf("%s\n", sum == n ? "Yes" : "No");
    return 0;
}`,
    ambiguity: '按题目要求输出 Yes/No；1 的真因子之和为 0，不是完数，输出 No。',
    test_note: '编译通过；测试：6→Yes；28→Yes；496→Yes；12→No；1→No。'
  },
  {
    id: 'cprog-05', no: 5, ch: 5, topic: '循环结构',
    short: '水仙花数判断',
    title: '第 5 题 · 水仙花数判断',
    stem: '输入一个三位正整数，判断它是否为水仙花数（各位数字的立方和等于该数本身）。',
    source: '老师《C 语言期末复习题2026》第四部分 第 5 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    if (n < 100 || n > 999) {
        printf("No\n");
        return 0;
    }
    int a = n % 10;
    int b = n / 10 % 10;
    int c = n / 100;
    printf("%s\n", a * a * a + b * b * b + c * c * c == n ? "Yes" : "No");
    return 0;
}`,
    ambiguity: '题目未规定输出文字；参考解答沿用第 4 题用 Yes/No 表示是/否，并对非三位数输出 No。',
    test_note: '编译通过；测试：153→Yes；370→Yes；371→Yes；407→Yes；100→No；999→No。'
  },
  {
    id: 'cprog-06', no: 6, ch: 5, topic: '循环结构',
    short: '数字逆序输出',
    title: '第 6 题 · 数字逆序输出',
    stem: '输入一个正整数，将其各位数字逆序输出（如输入 1234 输出 4321）。',
    source: '老师《C 语言期末复习题2026》第四部分 第 6 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    long long n;
    if (scanf("%lld", &n) != 1 || n <= 0) return 0;
    while (n > 0) {
        printf("%d", (int)(n % 10));
        n /= 10;
    }
    printf("\n");
    return 0;
}`,
    ambiguity: '按位逆序输出，末尾的 0 会变成前导 0 一起输出（如 100→001）；题目示例未涉及末尾 0，若老师要求省略前导 0 需改用整数反序构造。',
    test_note: '编译通过；测试：1234→4321；100→001；7→7；12030→03021；123456789012→210987654321。'
  },
  {
    id: 'cprog-07', no: 7, ch: 5, topic: '循环结构',
    short: '分数求和',
    title: '第 7 题 · 分数求和',
    stem: '输入正整数 n，计算 1 + 1/2 + 1/3 + … + 1/n 的和并保留 6 位小数输出。',
    source: '老师《C 语言期末复习题2026》第四部分 第 7 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    double sum = 0.0;
    for (int i = 1; i <= n; i++) {
        sum += 1.0 / i;
    }
    printf("%.6f\n", sum);
    return 0;
}`,
    ambiguity: '用 double 累加避免 float 在第 6 位小数产生累计误差；printf 的 %.6f 按四舍五入输出 6 位小数。',
    test_note: '编译通过；测试：1→1.000000；3→1.833333；5→2.283333；10→2.928968；100→5.187378。'
  },
  {
    id: 'cprog-08', no: 8, ch: 5, topic: '数组',
    short: '3×3 矩阵主对角线',
    title: '第 8 题 · 3×3 矩阵主对角线',
    stem: '定义一个 3×3 整型二维数组，求主对角线元素之和并输出。',
    source: '老师《C 语言期末复习题2026》第四部分 第 8 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    int a[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += a[i][i];
    }
    printf("%d\n", sum);
    return 0;
}`,
    ambiguity: '题目只说“定义一个 3×3 整型二维数组”，未要求从键盘输入；参考解答用 1～9 初始化并输出 15。若课堂要求输入矩阵，把初始化改为双重循环 scanf 即可。',
    test_note: '编译通过；运行输出 15（1+5+9）。'
  },
  {
    id: 'cprog-09', no: 9, ch: 5, topic: '数组与字符串',
    short: '字符串逆序',
    title: '第 9 题 · 字符串逆序',
    stem: '输入一个字符串，将其逆序后输出（不使用系统字符串反转函数）。',
    source: '老师《C 语言期末复习题2026》第四部分 第 9 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

#define MAXLEN 1000

int main(void)
{
    char s[MAXLEN];
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    int len = 0;
    while (s[len] != '\0' && s[len] != '\n' && s[len] != '\r') len++;
    for (int i = 0, j = len - 1; i < j; i++, j--) {
        char t = s[i];
        s[i] = s[j];
        s[j] = t;
    }
    s[len] = '\0';
    printf("%s\n", s);
    return 0;
}`,
    ambiguity: '题目未限定是否含空格及字符串长度；参考解答用 fgets 读整行（空格一并逆序，约定不超过 999 个字符），手动双指针交换，不使用 strrev 等系统反转函数。若只输入一个单词，也可用 scanf("%s", s)。',
    test_note: '编译通过；测试：hello→olleh；ab cd→dc ba；a→a；空行→空行；无末尾换行的 EOF 输入；30 字符与 900 字符长串均正确逆序。'
  },
  {
    id: 'cprog-10', no: 10, ch: 5, topic: '循环结构',
    short: '统计大小写字母',
    title: '第 10 题 · 统计大小写字母',
    stem: '输入一行字符，分别统计其中大写字母和小写字母的个数并输出。',
    source: '老师《C 语言期末复习题2026》第四部分 第 10 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    int c, upper = 0, lower = 0;
    while ((c = getchar()) != EOF && c != '\n') {
        if (c >= 'A' && c <= 'Z') upper++;
        else if (c >= 'a' && c <= 'z') lower++;
    }
    printf("%d %d\n", upper, lower);
    return 0;
}`,
    ambiguity: '输出顺序参考解答按“大写个数 小写个数”空格分隔；用 int 保存 getchar() 返回值以正确处理 EOF 和无末尾换行的输入。',
    test_note: '编译通过；测试：Ab C9z→2 2；空行→0 0；无末尾换行的 Ab→1 1；Hello World 123→2 8；非字母忽略。'
  },
  {
    id: 'cprog-11', no: 11, ch: 5, topic: '数组与排序',
    short: '选择法降序排序',
    title: '第 11 题 · 选择法降序排序',
    stem: '输入 5 个整数，用选择法将它们按从大到小的顺序排序并输出。',
    source: '老师《C 语言期末复习题2026》第四部分 第 11 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    int a[5];
    for (int i = 0; i < 5; i++) {
        if (scanf("%d", &a[i]) != 1) return 0;
    }
    for (int i = 0; i < 4; i++) {
        int max = i;
        for (int j = i + 1; j < 5; j++) {
            if (a[j] > a[max]) max = j;
        }
        if (max != i) {
            int t = a[i];
            a[i] = a[max];
            a[max] = t;
        }
    }
    for (int i = 0; i < 5; i++) {
        printf("%d%c", a[i], i == 4 ? '\n' : ' ');
    }
    return 0;
}`,
    ambiguity: '题目未规定分隔方式；参考解答按空格分隔、行末换行输出。选择法每轮在未排序区间选出最大值放到位置 i。',
    test_note: '编译通过；测试：10 9 8 7 6→10 9 8 7 6；3 1 4 1 5→5 4 3 1 1；-2 0 9 -7 3→9 3 0 -2 -7；5 5 5 5 5→顺序不变。'
  },
  {
    id: 'cprog-12', no: 12, ch: 5, topic: '数组与函数',
    short: '冒泡排序函数',
    title: '第 12 题 · 冒泡排序函数',
    stem: '编写函数 bubble (int a [], int n) 用冒泡法排序；在主函数中输入 8 个整数，调用该函数按从大到小的顺序排列后输出。',
    source: '老师《C 语言期末复习题2026》第四部分 第 12 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

void bubble(int a[], int n)
{
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] < a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int main(void)
{
    int a[8];
    for (int i = 0; i < 8; i++) {
        if (scanf("%d", &a[i]) != 1) return 0;
    }
    bubble(a, 8);
    for (int i = 0; i < 8; i++) {
        printf("%d%c", a[i], i == 7 ? '\n' : ' ');
    }
    return 0;
}`,
    ambiguity: '函数名与参数按题目要求为 bubble(int a[], int n)；按从大到小排序，输出用空格分隔、行末换行。',
    test_note: '编译通过；测试：10 9 8 7 6 5 4 3→10 9 8 7 6 5 4 3；1..8→8 7 6 5 4 3 2 1；3 -1 3 0 -5 8 8 2→8 8 3 3 2 0 -1 -5。'
  },
  {
    id: 'cprog-13', no: 13, ch: 5, topic: '循环结构',
    short: '最大公约数与最小公倍数',
    title: '第 13 题 · 最大公约数与最小公倍数',
    stem: '输入两个正整数m和n，用辗转相除法求最大公约数和最小公倍数。',
    source: '老师《C 语言期末复习题2026》第四部分 第 13 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int main(void)
{
    long long m, n;
    if (scanf("%lld %lld", &m, &n) != 2 || m <= 0 || n <= 0) return 0;
    long long a = m, b = n, r;
    while (b != 0) {
        r = a % b;
        a = b;
        b = r;
    }
    long long gcd = a;
    long long lcm = m / gcd * n;
    printf("%lld %lld\n", gcd, lcm);
    return 0;
}`,
    ambiguity: '题目未规定输出顺序；参考解答按“最大公约数 最小公倍数”空格分隔输出。先保存原始 m、n，先除后乘避免中间溢出，并用 long long 扩大范围。',
    test_note: '编译通过；测试：6 4→2 12；6 3→3 6；12 18→6 36；7 7→7 7；17 13→1 221；100000 99999→1 9999900000。'
  },
  {
    id: 'cprog-14', no: 14, ch: 5, topic: '函数',
    short: '判断素数（200～300）',
    title: '第 14 题 · 判断素数（200～300）',
    stem: '编写函数判断整数是否为素数，在主函数中输出 200～300 之间的所有素数。',
    source: '老师《C 语言期末复习题2026》第四部分 第 14 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int isPrime(int n)
{
    if (n < 2) return 0;
    for (int i = 2; i <= n / i; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void)
{
    int first = 1;
    for (int i = 200; i <= 300; i++) {
        if (isPrime(i)) {
            if (!first) printf(" ");
            printf("%d", i);
            first = 0;
        }
    }
    printf("\n");
    return 0;
}`,
    ambiguity: '输出范围包含端点 200 和 300；参考解答用空格分隔素数并换行。试除条件 i <= n / i 等价于 i*i <= n 且不易溢出，会检查平方根（289=17×17 不是素数）。',
    test_note: '编译通过；输出 16 个素数 211 223 227 229 233 239 241 251 257 263 269 271 277 281 283 293，不含 289、299、300；首尾无多余空格。'
  },
  {
    id: 'cprog-15', no: 15, ch: 5, topic: '函数',
    short: '闰年函数（2000～2020）',
    title: '第 15 题 · 闰年函数（2000～2020）',
    stem: '编写函数 leap (year) 判断某年是否为闰年；主函数输出 2000～2020 之间所有闰年。',
    source: '老师《C 语言期末复习题2026》第四部分 第 15 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

int leap(int year)
{
    return (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);
}

int main(void)
{
    int first = 1;
    for (int year = 2000; year <= 2020; year++) {
        if (leap(year)) {
            if (!first) printf(" ");
            printf("%d", year);
            first = 0;
        }
    }
    printf("\n");
    return 0;
}`,
    ambiguity: '函数名按题目要求为 leap(year)；闰年条件为能被 4 整除且不能被 100 整除，或能被 400 整除；参考解答用空格分隔输出。',
    test_note: '编译通过；输出 2000 2004 2008 2012 2016 2020。'
  },
  {
    id: 'cprog-16', no: 16, ch: 5, topic: '函数与递归',
    short: '递归阶乘',
    title: '第 16 题 · 递归阶乘',
    stem: '编写递归函数 fac (n) 求 n 的阶乘，在主函数中输入 n 并输出结果。',
    source: '老师《C 语言期末复习题2026》第四部分 第 16 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

unsigned long long fac(int n)
{
    if (n <= 1) return 1;
    return (unsigned long long)n * fac(n - 1);
}

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    if (n < 0 || n > 20) {
        printf("输入超出范围（0 <= n <= 20）\n");
        return 0;
    }
    printf("%llu\n", fac(n));
    return 0;
}`,
    ambiguity: '题目未规定输入范围；参考解答处理 0! = 1（终止条件 n <= 1），用 unsigned long long 支持到 20!（21! 会溢出），超出 0～20 时提示范围；递归函数名按题目要求为 fac。',
    test_note: '编译通过；测试：0→1；1→1；5→120；13→6227020800；20→2432902008176640000；-1、21→范围提示。'
  },
  {
    id: 'cprog-17', no: 17, ch: 5, topic: '函数与递归',
    short: '递归斐波那契',
    title: '第 17 题 · 递归斐波那契',
    stem: '编写递归函数求斐波那契数列第 n 项，在主函数中输入 n，输出第 n 项以及该数列的前 n 项，每行输出 5 项。',
    source: '老师《C 语言期末复习题2026》第四部分 第 17 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

long long fib(int n)
{
    static long long memo[93];
    if (n <= 2) return 1;
    if (memo[n] != 0) return memo[n];
    return memo[n] = fib(n - 1) + fib(n - 2);
}

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 92) {
        printf("输入超出范围（1 <= n <= 92）\n");
        return 0;
    }
    printf("第%d项=%lld\n", n, fib(n));
    for (int i = 1; i <= n; i++) {
        printf("%lld", fib(i));
        if (i % 5 == 0 || i == n) printf("\n");
        else printf(" ");
    }
    return 0;
}`,
    ambiguity: '题目未明确“第 n 项”与前 n 项是否分行，也未规定 n 的上限；参考解答约定 F1=F2=1，先单独输出第 n 项一行，再把前 n 项每行 5 个输出（n=5 时第二行正好 5 个），并使用记忆化递归与 long long（1≤n≤92）避免重复计算和溢出。若老师要求把第 n 项并入同一行，删去第一行 printf 即可。',
    test_note: '编译通过；测试：1→第1项=1 / 1；2→第2项=1 / 1 1；5→第5项=5 / 1 1 2 3 5；6→第6项=8 / 1 1 2 3 5 / 8；10→第10项=55 / 1 1 2 3 5 / 8 13 21 34 55；0→范围提示。'
  },
  {
    id: 'cprog-18', no: 18, ch: 5, topic: '结构体',
    short: '学生平均分（结构体）',
    title: '第 18 题 · 学生平均分（结构体）',
    stem: '定义学生结构体（学号、姓名、3 门成绩），输入 1 名学生信息，计算并输出其平均分。',
    source: '老师《C 语言期末复习题2026》第四部分 第 18 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

struct Student {
    int id;
    char name[20];
    float score[3];
};

int main(void)
{
    struct Student s;
    if (scanf("%d %19s %f %f %f", &s.id, s.name,
              &s.score[0], &s.score[1], &s.score[2]) != 5) return 0;
    double avg = ((double)s.score[0] + s.score[1] + s.score[2]) / 3.0;
    printf("%.2f\n", avg);
    return 0;
}`,
    ambiguity: '老师未规定成绩输入顺序、精度和输出位数；参考解答约定输入一行“学号 姓名 成绩1 成绩2 成绩3”，平均分用 double 计算并保留 2 位小数输出（如 80 80 81→80.33）。姓名用 %19s 存入 char[20]。',
    test_note: '编译通过；测试：1 Tom 90 80 70→80.00；2 李雷 80 80 81→80.33；1001 Alice 90.5 85 77.5→84.33。'
  },
  {
    id: 'cprog-19', no: 19, ch: 5, topic: '结构体',
    short: '最高分学生（结构体数组）',
    title: '第 19 题 · 最高分学生（结构体数组）',
    stem: '定义学生结构体（学号、姓名、成绩），输入 3 名学生的信息存入结构体数组，输出成绩最高的学生的学号、姓名和成绩。',
    source: '老师《C 语言期末复习题2026》第四部分 第 19 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

struct Student {
    int id;
    char name[20];
    int score;
};

int main(void)
{
    struct Student s[3];
    for (int i = 0; i < 3; i++) {
        if (scanf("%d %19s %d", &s[i].id, s[i].name, &s[i].score) != 3) return 0;
    }
    struct Student *max = &s[0];
    for (int i = 1; i < 3; i++) {
        if (s[i].score > max->score) max = &s[i];
    }
    printf("%d %s %d\n", max->id, max->name, max->score);
    return 0;
}`,
    ambiguity: '输入按每行“学号 姓名 成绩”读入 3 人；输出格式为“学号 姓名 成绩”。若有并列最高分，参考解答保留最先出现的一名（用 > 比较）。',
    test_note: '编译通过；测试：1 A 90 / 2 B 80 / 3 C 70→1 A 90；第二人最高→2 B 95；并列 88→1 A 88。'
  },
  {
    id: 'cprog-20', no: 20, ch: 5, topic: '结构体与指针',
    short: '候选人计票（结构体指针）',
    title: '第 20 题 · 候选人计票（结构体指针）',
    stem: '已定义候选人结构体（编号、姓名、所属班级、得票数）。设有 4 名候选人，对应编号分别为 1、2、3、4。编写函数统计 2026 张选票（每张为一个候选人编号）的得票数，通过指针遍历结构体数组，最后在主函数中输出得票最高者的姓名和最终得票数。',
    source: '老师《C 语言期末复习题2026》第四部分 第 20 题',
    answer_source: 'AI 参考解答（非教师答案，未经老师核验）',
    answer: String.raw`#include <stdio.h>

struct Candidate {
    int id;
    char name[20];
    char className[20];
    int votes;
};

void countVotes(struct Candidate *cands, int n, int ballots)
{
    for (int i = 0; i < ballots; i++) {
        int vote;
        if (scanf("%d", &vote) != 1) return;
        for (struct Candidate *p = cands; p < cands + n; p++) {
            if (p->id == vote) {
                p->votes++;
                break;
            }
        }
    }
}

int main(void)
{
    struct Candidate cands[4] = {0};
    for (int i = 0; i < 4; i++) {
        if (scanf("%d %19s %19s", &cands[i].id, cands[i].name, cands[i].className) != 3) return 0;
    }
    countVotes(cands, 4, 2026);
    struct Candidate *best = &cands[0];
    for (struct Candidate *p = cands + 1; p < cands + 4; p++) {
        if (p->votes > best->votes) best = p;
    }
    printf("%s %d\n", best->name, best->votes);
    return 0;
}`,
    ambiguity: '题面未规定候选人资料和选票的输入方式、无效票与并列处理；参考解答约定先输入 4 行候选人“编号 姓名 班级”，再输入 2026 个选票编号（空白分隔），编号与结构体 id 匹配计票、无效编号忽略，并列最高取先出现者，最后输出“姓名 得票数”。统计函数通过结构体指针遍历数组。',
    test_note: '编译通过；测试：4 名候选人 + 2026 张全投 1→A 2026；500/526/500/500→B 526；300/300/300/1126→D 1126；并列 507/507/506/506→A 507；混入无效票 9→忽略且有效票数正确。'
  }
];
