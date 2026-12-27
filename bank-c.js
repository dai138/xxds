// 题图取自课堂练习报告，按各章题目出现顺序编号。答案和解析由 AI 提供。
window.BANK_C = [
  {
    "id": "c-1-1",
    "ch": 1,
    "topic": "表达式求值",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 1 题",
    "note": "按课堂约定结果为 16.5。注意：a++ 修改 a，同时表达式其他部分读取 a，标准 C 中这些操作未排序，属于未定义行为。",
    "accepts": [
      ["16.5"]
    ],
    "blanks": ["16.5"]
  },
  {
    "id": "c-1-2",
    "ch": 1,
    "topic": "字符运算",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 2 题",
    "note": "A 的 ASCII 编码为 65。第一个字符按整数输出 67，第二个字符按字符输出 D。",
    "accepts": [
      [
        "67,D"
      ]
    ],
    "blanks": [
      "67,D"
    ]
  },
  {
    "id": "c-1-3",
    "ch": 1,
    "topic": "逻辑表达式",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 3 题",
    "note": "用 && 连接两个比较。连续写 0<=a<=10 会先得到 0 或 1。",
    "accepts": [
      [
        "a>=0&&a<=10",
        "0<=a&&a<=10",
        "a>=0&&10>=a",
        "0<=a&&10>=a",
        "a<=10&&a>=0",
        "a<=10&&0<=a",
        "10>=a&&a>=0",
        "10>=a&&0<=a",
        "(a>=0)&&(a<=10)",
        "(0<=a)&&(a<=10)",
        "(a<=10)&&(a>=0)"
      ]
    ],
    "blanks": [
      "a>=0&&a<=10"
    ]
  },
  {
    "id": "c-1-4",
    "ch": 1,
    "topic": "短路求值",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 4 题",
    "note": "a>b 为假，&& 右侧不执行，n 保持初值。",
    "accepts": [
      [
        "2"
      ]
    ],
    "blanks": [
      "2"
    ]
  },
  {
    "id": "c-1-5",
    "ch": 1,
    "topic": "自增与自减",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 5 题",
    "note": "两个条件都为真。比较后 a 变为 0，b 变为 3。",
    "accepts": [
      [
        "103"
      ]
    ],
    "blanks": [
      "103"
    ]
  },
  {
    "id": "c-1-6",
    "ch": 1,
    "topic": "整数除法",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 6 题",
    "note": "整数除法得到 2，2 对 9 取余仍为 2。两个非零值逻辑与得到 1。",
    "accepts": [
      [
        "2,1"
      ]
    ],
    "blanks": [
      "2,1"
    ]
  },
  {
    "id": "c-1-7",
    "ch": 1,
    "topic": "条件分支",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 7 题",
    "note": "K 大于 0，执行 else 分支。",
    "accepts": [
      [
        "&&&&"
      ]
    ],
    "blanks": [
      "&&&&"
    ]
  },
  {
    "id": "c-1-8",
    "ch": 1,
    "topic": "嵌套分支",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 8 题",
    "note": "else 与内层 if 配对。外层条件为假，c 不变。",
    "accepts": [
      [
        "2"
      ]
    ],
    "blanks": [
      "2"
    ]
  },
  {
    "id": "c-1-9",
    "ch": 1,
    "topic": "switch 贯穿",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 9 题",
    "note": "从 case 1 进入，没有 break，继续执行 case 2。",
    "accepts": [
      [
        "a=2, b=1"
      ]
    ],
    "blanks": [
      "a=2, b=1"
    ]
  },
  {
    "id": "c-1-10",
    "ch": 1,
    "topic": "嵌套 switch",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 10 题",
    "note": "15 对 3 取余为 0，m 自增一次后退出外层 switch。",
    "accepts": [
      [
        "1"
      ]
    ],
    "blanks": [
      "1"
    ]
  },
  {
    "id": "c-1-11",
    "ch": 1,
    "topic": "语句范围",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 11 题",
    "note": "只有 t=x 受条件控制，后两句照常执行，t 仍为 0。",
    "accepts": [
      [
        "20,0"
      ]
    ],
    "blanks": [
      "20,0"
    ]
  },
  {
    "id": "c-1-12",
    "ch": 1,
    "topic": "格式化输入",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 12 题",
    "note": "float 对应 %f，字符对应 %c，传入 j 的地址。",
    "accepts": [
      [
        "%f"
      ],
      [
        "%c"
      ],
      [
        "&j"
      ]
    ],
    "blanks": [
      "%f",
      "%c",
      "&j"
    ]
  },
  {
    "id": "c-1-13",
    "ch": 1,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 13 题",
    "note": "scanf 需要变量地址。先把两个数相加，再除以 2。",
    "accepts": [
      [
        "scanf(\"%f\",&a);"
      ],
      [
        "scanf(\"%f\",&b);"
      ],
      [
        "c=(a+b)/2;",
        "c=(a+b)/2.0;",
        "c=(a+b)/2.0f;",
        "c=(b+a)/2;",
        "c=(a+b)*0.5;"
      ]
    ],
    "blanks": [
      "scanf(\"%f\",&a);",
      "scanf(\"%f\",&b);",
      "c=(a+b)/2;"
    ]
  },
  {
    "id": "c-1-14",
    "ch": 1,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 14 题",
    "note": "取地址读入整数，用 == 判断相等。",
    "accepts": [
      [
        "scanf(\"%d\",&x);"
      ],
      [
        "x==0",
        "0==x",
        "!x",
        "x>=0"
      ]
    ],
    "blanks": [
      "scanf(\"%d\",&x);",
      "x==0"
    ]
  },
  {
    "id": "c-1-15",
    "ch": 1,
    "topic": "程序改错",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 15 题",
    "note": "先判断字符是否在 a 到 z 之间。小写字母的 ASCII 码比对应大写字母大 32。",
    "accepts": [
      [
        "if(ch>='a'&&ch<='z')",
        "if('a'<=ch&&ch<='z')",
        "if(ch>=97&&ch<=122)",
        "if((ch>='a')&&(ch<='z'))"
      ],
      [
        "ch=ch-32;",
        "ch-=32;",
        "ch=ch-'a'+'A';",
        "ch=ch-('a'-'A');"
      ]
    ],
    "blanks": [
      "if(ch>='a'&&ch<='z')",
      "ch=ch-32;"
    ]
  },
  {
    "id": "c-2-1",
    "ch": 2,
    "topic": "while 循环",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 1 题",
    "note": "先减再打印，最后一次从 6 减到 5。",
    "accepts": [
      [
        "8765"
      ]
    ],
    "blanks": [
      "8765"
    ]
  },
  {
    "id": "c-2-2",
    "ch": 2,
    "topic": "自减运算",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 2 题",
    "note": "每轮条件和循环体各减一次，输出 2 和 0。",
    "accepts": [
      [
        "2 0"
      ]
    ],
    "blanks": [
      "2 0"
    ]
  },
  {
    "id": "c-2-3",
    "ch": 2,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 3 题",
    "note": "只在新成绩更小时更新最低分。",
    "accepts": [
      [
        "x<amin",
        "amin>x",
        "x<=amin",
        "amin>=x"
      ]
    ],
    "blanks": [
      "x<amin"
    ]
  },
  {
    "id": "c-2-4",
    "ch": 2,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 4 题",
    "note": "从 1 到 x 依次乘入当前结果。",
    "accepts": [
      [
        "result*i",
        "i*result"
      ]
    ],
    "blanks": [
      "result*i"
    ]
  },
  {
    "id": "c-2-5",
    "ch": 2,
    "topic": "switch 贯穿",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 5 题",
    "note": "2 依次经过 case 0、1、2，输出 66。4 输出 8，7 走 default 输出 9，3 输出 77。",
    "accepts": [
      [
        "668977"
      ]
    ],
    "blanks": [
      "668977"
    ]
  },
  {
    "id": "c-2-6",
    "ch": 2,
    "topic": "do while",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 6 题",
    "note": "第一次输出 1，条件中 x 减到 0，取反为真。第二次输出 -2，条件中 x 减到 -3，循环结束。",
    "accepts": [
      [
        "1 -2"
      ]
    ],
    "blanks": [
      "1 -2"
    ]
  },
  {
    "id": "c-2-7",
    "ch": 2,
    "topic": "累加",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 7 题",
    "note": "从初值 1 开始，加上 0 到 5，得到 16。",
    "accepts": [
      [
        "16"
      ]
    ],
    "blanks": [
      "16"
    ]
  },
  {
    "id": "c-2-8",
    "ch": 2,
    "topic": "switch 贯穿",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 8 题",
    "note": "偶数一轮减 3，奇数一轮减 2。每次输出后都有逗号。",
    "accepts": [
      [
        "1,-1,"
      ]
    ],
    "blanks": [
      "1,-1,"
    ]
  },
  {
    "id": "c-2-9",
    "ch": 2,
    "topic": "程序改错",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 9 题",
    "note": "应当包含分母等于 n 的最后一项。",
    "accepts": [
      [
        "while(i<=n);",
        "while(n>=i);",
        "while(i<n+1);"
      ]
    ],
    "blanks": [
      "while(i<=n);"
    ]
  },
  {
    "id": "c-2-10",
    "ch": 2,
    "topic": "for 循环",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 10 题",
    "note": "只有 3 的倍数才打印。后缀自减先取原值，额外减掉的一步没有跳过下一个倍数。",
    "accepts": [
      [
        "963"
      ]
    ],
    "blanks": [
      "963"
    ]
  },
  {
    "id": "c-2-11",
    "ch": 2,
    "topic": "字符输入",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 11 题",
    "note": "遇到问号停止。Y、D、G 各自减一后是 X、C、F。",
    "accepts": [
      [
        "XCF"
      ]
    ],
    "blanks": [
      "XCF"
    ]
  },
  {
    "id": "c-2-12",
    "ch": 2,
    "topic": "break 与 continue",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 12 题",
    "note": "b 始终除以 3 余 1，每轮加 3。七轮后 b=22，此时 a=8，执行 break。",
    "accepts": [
      [
        "8"
      ]
    ],
    "blanks": [
      "8"
    ]
  },
  {
    "id": "c-2-13",
    "ch": 2,
    "topic": "嵌套循环",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 13 题",
    "note": "j 为 1 时只跳出内层。每轮外层使 a 增加 2。",
    "accepts": [
      [
        "4"
      ]
    ],
    "blanks": [
      "4"
    ]
  },
  {
    "id": "c-2-14",
    "ch": 2,
    "topic": "并列循环",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 14 题",
    "note": "两个独立循环分别执行 3 次和 5 次。",
    "accepts": [
      [
        "8"
      ]
    ],
    "blanks": [
      "8"
    ]
  },
  {
    "id": "c-2-15",
    "ch": 2,
    "topic": "嵌套循环",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 15 题",
    "note": "外层循环每次都运行完整的内层循环，共 3×5 次。",
    "accepts": [
      [
        "15"
      ]
    ],
    "blanks": [
      "15"
    ]
  },
  {
    "id": "c-2-16",
    "ch": 2,
    "topic": "循环变量",
    "type": "blank",
    "stem": "课堂练习第 6 页 · 第 16 题",
    "note": "从 10 开始，第一次输出 7，更新后为 6。第二次跳过 if 中的自减，输出 4。",
    "accepts": [
      [
        "7 4"
      ]
    ],
    "blanks": [
      "7 4"
    ]
  },
  {
    "id": "c-2-17",
    "ch": 2,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 6 页 · 第 17 题",
    "note": "十位数字 i 取 0 到 9，依次生成 6 到 96，再过滤。",
    "accepts": [
      [
        "i<10",
        "i<=9",
        "i*10+6<100",
        "i*10+6<=100",
        "10*i+6<100",
        "10*i+6<=100"
      ]
    ],
    "blanks": [
      "i<10"
    ]
  },
  {
    "id": "c-2-18",
    "ch": 2,
    "topic": "continue",
    "type": "blank",
    "stem": "课堂练习第 6 页 · 第 18 题",
    "note": "奇数输出 # 后跳过本轮剩余语句，偶数输出 *。",
    "accepts": [
      [
        "#*#*#"
      ]
    ],
    "blanks": [
      "#*#*#"
    ]
  },
  {
    "id": "c-2-19",
    "ch": 2,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 6 页 · 第 19 题",
    "note": "在上一轮阶乘的基础上乘以 i，就得到 i!。",
    "accepts": [
      [
        "fac*i",
        "i*fac"
      ]
    ],
    "blanks": [
      "fac*i"
    ]
  },
  {
    "id": "c-2-20",
    "ch": 2,
    "topic": "程序改错",
    "type": "blank",
    "stem": "课堂练习第 7 页 · 第 20 题",
    "note": "从 0 数到 4 恰好五次。原条件会多读一个数。",
    "accepts": [
      [
        "for(i=0;i<5;i++)",
        "for(i=0;i<=4;i++)",
        "for(i=1;i<=5;i++)",
        "for(i=0;i<5;++i)",
        "for(i=1;i<=5;++i)"
      ]
    ],
    "blanks": [
      "for(i=0;i<5;i++)"
    ]
  },
  {
    "id": "c-3-1",
    "ch": 3,
    "topic": "二维数组",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 1 题",
    "note": "下标从 0 开始，取第二行第三列。",
    "accepts": [
      [
        "6"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-3-2",
    "ch": 3,
    "topic": "字符串数组",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 2 题",
    "note": "ch[1] 是第二行，%s 输出到字符串结束符为止。",
    "accepts": [
      [
        "BBB"
      ]
    ],
    "blanks": [
      "BBB"
    ]
  },
  {
    "id": "c-3-3",
    "ch": 3,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 3 题",
    "note": "读入时传递数组元素的地址。遇到更小的元素就更新 small。",
    "accepts": [
      [
        "\"%d\",&x[i]",
        "\"%d\",x+i"
      ],
      [
        "small=x[i]"
      ]
    ],
    "blanks": [
      "\"%d\",&x[i]",
      "small=x[i]"
    ]
  },
  {
    "id": "c-3-4",
    "ch": 3,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 4 题",
    "note": "余数等于 0 即可整除，字符常量用单引号。",
    "accepts": [
      [
        "a[i]%12==0",
        "!(a[i]%12)",
        "0==a[i]%12"
      ],
      [
        "b[i]='F'"
      ]
    ],
    "blanks": [
      "a[i]%12==0",
      "b[i]='F'"
    ]
  },
  {
    "id": "c-3-5",
    "ch": 3,
    "topic": "程序改错",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 5 题",
    "note": "j 是写入位置，只有与 c 不同的字符才应保留。",
    "accepts": [
      [
        "if(ch[i]!=c)",
        "if(c!=ch[i])"
      ]
    ],
    "blanks": [
      "if(ch[i]!=c)"
    ]
  },
  {
    "id": "c-3-6",
    "ch": 3,
    "topic": "数组下标",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 6 题",
    "note": "循环只更新 a[0] 和 a[1]，a[2] 仍为 0。",
    "accepts": [
      [
        "0"
      ]
    ],
    "blanks": [
      "0"
    ]
  },
  {
    "id": "c-3-7",
    "ch": 3,
    "topic": "数组下标",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 7 题",
    "note": "p 依次为 0、2、6，最终 k=5+2×8=21。",
    "accepts": [
      [
        "21"
      ]
    ],
    "blanks": [
      "21"
    ]
  },
  {
    "id": "c-3-8",
    "ch": 3,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 8 题",
    "note": "先累加再保存当前成绩，最后用总分除以人数。原报告输出 float 使用了 %d，这里已改为 %f。",
    "accepts": [
      [
        "a"
      ],
      [
        "a"
      ],
      [
        "sum/n"
      ]
    ],
    "blanks": [
      "a",
      "a",
      "sum/n"
    ]
  },
  {
    "id": "c-3-9",
    "ch": 3,
    "topic": "二维数组",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 9 题",
    "note": "从第二行开始累加，未显式初始化的元素为 0，和为 3+4+5+6+0。",
    "accepts": [
      [
        "18"
      ]
    ],
    "blanks": [
      "18"
    ]
  },
  {
    "id": "c-3-10",
    "ch": 3,
    "topic": "副对角线",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 10 题",
    "note": "依次访问右上角、中心和左下角，输出间没有分隔符。",
    "accepts": [
      [
        "357"
      ]
    ],
    "blanks": [
      "357"
    ]
  },
  {
    "id": "c-3-11",
    "ch": 3,
    "topic": "字符串长度",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 11 题",
    "note": "5 个字母后还有一个字符串结束符。",
    "accepts": [
      [
        "6",
        "6字节"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-3-12",
    "ch": 3,
    "topic": "二维数组",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 12 题",
    "note": "最小值 -850 在第三行第一列，对应下标 2、0。",
    "accepts": [
      [
        "-850, 2, 0"
      ]
    ],
    "blanks": [
      "-850, 2, 0"
    ]
  },
  {
    "id": "c-4-1",
    "ch": 4,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 1 题",
    "note": "j 初值是长度，右侧下标是 j-1。左右下标相遇或交叉即可停止。",
    "accepts": [
      [
        "j-1",
        "j",
        "strlen(str)/2",
        "(int)strlen(str)/2"
      ],
      [
        "str[j-1]"
      ]
    ],
    "blanks": [
      "j-1",
      "str[j-1]"
    ]
  },
  {
    "id": "c-4-2",
    "ch": 4,
    "topic": "辗转相除",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 2 题",
    "note": "参数依次变为 (16,8)、(8,0)，返回最大公约数 8。",
    "accepts": [
      [
        "8"
      ]
    ],
    "blanks": [
      "8"
    ]
  },
  {
    "id": "c-4-3",
    "ch": 4,
    "topic": "函数返回值",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 3 题",
    "note": "传入 2 和 3，走最后一个分支。",
    "accepts": [
      [
        "-1"
      ]
    ],
    "blanks": [
      "-1"
    ]
  },
  {
    "id": "c-4-4",
    "ch": 4,
    "topic": "值传递",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 4 题",
    "note": "函数内部只修改形参副本，实参保持原值。",
    "accepts": [
      [
        "10; 20; 30"
      ]
    ],
    "blanks": [
      "10; 20; 30"
    ]
  },
  {
    "id": "c-4-5",
    "ch": 4,
    "topic": "嵌套调用",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 5 题",
    "note": "内层返回 7，外层再加 8。",
    "accepts": [
      [
        "15"
      ]
    ],
    "blanks": [
      "15"
    ]
  },
  {
    "id": "c-4-6",
    "ch": 4,
    "topic": "逗号表达式",
    "type": "blank",
    "stem": "课堂练习第 2 页 · 第 6 题",
    "note": "最内层括号中的逗号是运算符，整个括号只构成一个实参。",
    "accepts": [
      [
        "3",
        "3个"
      ]
    ],
    "blanks": [
      "3"
    ]
  },
  {
    "id": "c-4-7",
    "ch": 4,
    "topic": "递归",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 7 题",
    "note": "递归到 n=2 时停止，返回 4+3+2。",
    "accepts": [
      [
        "9"
      ]
    ],
    "blanks": [
      "9"
    ]
  },
  {
    "id": "c-4-8",
    "ch": 4,
    "topic": "静态局部变量",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 8 题",
    "note": "c 只初始化一次，两次调用分别返回 3、4，最终打印第二次的结果。",
    "accepts": [
      [
        "4"
      ]
    ],
    "blanks": [
      "4"
    ]
  },
  {
    "id": "c-4-9",
    "ch": 4,
    "topic": "静态局部变量",
    "type": "blank",
    "stem": "课堂练习第 3 页 · 第 9 题",
    "note": "a 从 3 开始，先加 2，再加 1。",
    "accepts": [
      [
        "6"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-4-10",
    "ch": 4,
    "topic": "静态局部变量",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 10 题",
    "note": "a 在三次调用之间保留数值，每次增加 2。",
    "accepts": [
      [
        "2 4 6"
      ]
    ],
    "blanks": [
      "2 4 6"
    ]
  },
  {
    "id": "c-4-11",
    "ch": 4,
    "topic": "程序改错",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 11 题",
    "note": "长度为 10 的数组最大下标是 9，对称位置的下标之和为 9。",
    "accepts": [
      [
        "a[i-1]=i;"
      ],
      [
        "a[9-i]=a[i];",
        "a[10-i-1]=a[i];"
      ]
    ],
    "blanks": [
      "a[i-1]=i;",
      "a[9-i]=a[i];"
    ]
  },
  {
    "id": "c-4-12",
    "ch": 4,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 4 页 · 第 12 题",
    "note": "z 已初始化为 x，还需乘 y-1 次 x。",
    "accepts": [
      [
        "x"
      ]
    ],
    "blanks": [
      "x"
    ]
  },
  {
    "id": "c-4-13",
    "ch": 4,
    "topic": "递归",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 13 题",
    "note": "逐层累加 5+4+3+2+1。",
    "accepts": [
      [
        "15"
      ]
    ],
    "blanks": [
      "15"
    ]
  },
  {
    "id": "c-4-14",
    "ch": 4,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 5 页 · 第 14 题",
    "note": "调用 fibo(n)，前两项直接返回 1，后续项等于前两项之和。原报告的函数声明已与定义统一为 int。",
    "accepts": [
      [
        "fibo(n)"
      ],
      [
        "1"
      ],
      [
        "fibo(n-1)+fibo(n-2)",
        "fibo(n-2)+fibo(n-1)"
      ]
    ],
    "blanks": [
      "fibo(n)",
      "1",
      "fibo(n-1)+fibo(n-2)"
    ]
  },
  {
    "id": "c-4-15",
    "ch": 4,
    "topic": "程序填空",
    "type": "blank",
    "stem": "课堂练习第 6 页 · 第 15 题",
    "note": "返回值为整数，用更大的元素更新 max。调用时传入数组首地址，本例得到 99。",
    "accepts": [
      [
        "int"
      ],
      [
        "num[i]"
      ],
      [
        "getMax(num)",
        "getMax(&num[0])"
      ]
    ],
    "blanks": [
      "int",
      "num[i]",
      "getMax(num)"
    ]
  }
,
  {
    "id": "c-6-1",
    "ch": 6,
    "topic": "指针解引用",
    "type": "blank",
    "stem": "指针课堂练习第 1 页 · 第 1 题",
    "note": "AI 推导：p 指向 a，*p+b 为 10+1。",
    "accepts": [
      [
        "11"
      ]
    ],
    "blanks": [
      "11"
    ]
  },
  {
    "id": "c-6-2",
    "ch": 6,
    "topic": "指针参数",
    "type": "blank",
    "stem": "指针课堂练习第 1 页 · 第 2 题",
    "note": "AI 推导：func 将全局 b 改为 4 并返回，res 从 2 增加到 6。",
    "accepts": [
      [
        "6"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-6-3",
    "ch": 6,
    "topic": "指针自增",
    "type": "blank",
    "stem": "指针课堂练习第 1 页 · 第 3 题（原图 inta 按 int a 理解）",
    "note": "AI 推导：++*x 先将所指的整数加一再输出。原图 inta 按 int a 理解。",
    "accepts": [
      [
        "26"
      ]
    ],
    "blanks": [
      "26"
    ]
  },
  {
    "id": "c-6-4",
    "ch": 6,
    "topic": "指针参数",
    "type": "blank",
    "stem": "指针课堂练习第 2 页 · 第 4 题",
    "note": "AI 推导：两个指针分别接收 4+3 和 4-3。",
    "accepts": [
      [
        "7 1",
        "7,1",
        "7，1"
      ]
    ],
    "blanks": [
      "7 1"
    ]
  },
  {
    "id": "c-6-5",
    "ch": 6,
    "topic": "指针参数",
    "type": "blank",
    "stem": "指针课堂练习第 2 页 · 第 5 题",
    "note": "AI 推导：三次调用依次得到 a=-5、b=-12、c=-7。",
    "accepts": [
      [
        "-5,-12,-7",
        "-5，-12，-7",
        "-5 -12 -7"
      ]
    ],
    "blanks": [
      "-5,-12,-7"
    ]
  },
  {
    "id": "c-6-6",
    "ch": 6,
    "topic": "指针比较",
    "type": "blank",
    "stem": "指针课堂练习第 2 页 · 第 6 题（原图 inta 按 int a 理解）",
    "note": "AI 推导：p1 指向 k，与 m 的地址不同，比较结果为 0。原图 inta 按 int a 理解。",
    "accepts": [
      [
        "0"
      ]
    ],
    "blanks": [
      "0"
    ]
  },
  {
    "id": "c-6-7",
    "ch": 6,
    "topic": "指针与数组",
    "type": "blank",
    "stem": "指针课堂练习第 2 页 · 第 7 题",
    "note": "AI 推导：98 是数组下标为 5 的元素，p 指向首元素。",
    "accepts": [
      [
        "*(p+5)",
        "p[5]",
        "5[p]"
      ]
    ],
    "blanks": [
      "*(p+5)"
    ]
  },
  {
    "id": "c-6-8",
    "ch": 6,
    "topic": "指针与数组",
    "type": "blank",
    "stem": "指针课堂练习第 2 页 · 第 8 题（原图 inta 按 int a 理解）",
    "note": "AI 推导：p 指向 a[1]，*(p+2) 是 a[3]，值为 4。原图 inta 按 int a 理解。",
    "accepts": [
      [
        "4"
      ]
    ],
    "blanks": [
      "4"
    ]
  },
  {
    "id": "c-6-9",
    "ch": 6,
    "topic": "指针与数组",
    "type": "blank",
    "stem": "指针课堂练习第 3 页 · 第 9 题（原图 inta 按 int a 理解）",
    "note": "AI 推导：p 指向 a[1]，依次加上 4、6、8，得到 19。原图 inta 按 int a 理解。",
    "accepts": [
      [
        "19"
      ]
    ],
    "blanks": [
      "19"
    ]
  },
  {
    "id": "c-6-10",
    "ch": 6,
    "topic": "字符串",
    "type": "blank",
    "stem": "指针课堂练习第 3 页 · 第 10 题",
    "note": "AI 推导：Hello 的下标 5 是字符串结束符，字符值为 0。",
    "accepts": [
      [
        "\\0",
        "'\\0'",
        "0",
        "空字符",
        "字符串结束符"
      ]
    ],
    "blanks": [
      "\\0"
    ]
  },
  {
    "id": "c-6-13",
    "ch": 6,
    "topic": "指针解引用",
    "type": "blank",
    "stem": "指针课堂练习第 3 页 · 第 13 题",
    "note": "AI 推导：b 指向 a，*b 的值为 511。",
    "accepts": [
      [
        "511"
      ]
    ],
    "blanks": [
      "511"
    ]
  },
  {
    "id": "c-6-14",
    "ch": 6,
    "topic": "字符串",
    "type": "blank",
    "stem": "指针课堂练习第 3 页 · 第 14 题",
    "note": "AI 推导：第一次复制后为 Afgh；第二次从下标 3 复制 d 和终止符，得到 Afgd。",
    "accepts": [
      [
        "Afgd"
      ]
    ],
    "blanks": [
      "Afgd"
    ]
  },
  {
    "id": "c-6-15",
    "ch": 6,
    "topic": "指针改错",
    "type": "blank",
    "stem": "指针课堂练习第 4 页 · 第 15 题",
    "note": "AI 推导：计数需要修改 n 指向的整数；调用时传入 num 的地址。",
    "accepts": [
      [
        "(*n)+=1;",
        "*n+=1;",
        "(*n)++;",
        "++(*n);",
        "++*n;"
      ],
      [
        "fun(s,&num);"
      ]
    ],
    "blanks": [
      "(*n)+=1;",
      "fun(s,&num);"
    ]
  },
  {
    "id": "c-6-16",
    "ch": 6,
    "topic": "指针填空",
    "type": "blank",
    "stem": "指针课堂练习第 5 页 · 第 16 题（原题 intv 按 int v 理解，并需补充声明循环变量 i）",
    "note": "AI 推导：实参使用 n、ap、bp、pp；对 p90 指向的计数加一。原图 intv 按 int v 理解，循环变量 i 未声明，需补充 int i 后程序才能编译。",
    "accepts": [
      [
        "fun(n,ap,bp,pp)",
        "fun(n,ap,bp,pp);"
      ],
      [
        "(*p90)++",
        "(*p90)++;",
        "++(*p90)",
        "++(*p90);",
        "++*p90",
        "++*p90;"
      ]
    ],
    "blanks": [
      "fun(n,ap,bp,pp)",
      "(*p90)++"
    ]
  },
  {
    "id": "c-7-1",
    "ch": 7,
    "topic": "结构体指针",
    "type": "blank",
    "stem": "结构体课堂练习第 1 页 · 第 1 题",
    "note": "AI 推导：next 指向同类型的 struct link 结点。",
    "accepts": [
      [
        "struct link *next;",
        "struct link*next;"
      ]
    ],
    "blanks": [
      "struct link *next;"
    ]
  },
  {
    "id": "c-7-2",
    "ch": 7,
    "topic": "结构体数组",
    "type": "blank",
    "stem": "结构体课堂练习第 1 页 · 第 2 题",
    "note": "AI 推导：class[2] 是 Mary，name[0] 为 M。",
    "accepts": [
      [
        "M"
      ]
    ],
    "blanks": [
      "M"
    ]
  },
  {
    "id": "c-7-3",
    "ch": 7,
    "topic": "结构体指针",
    "type": "blank",
    "stem": "结构体课堂练习第 2 页 · 第 3 题",
    "note": "AI 推导：h[0].p 指向 h[1]，其 x 为 3；h[1].p 指向 h[0]，其 y 为 2。",
    "accepts": [
      [
        "3 2",
        "3,2",
        "3，2"
      ]
    ],
    "blanks": [
      "3 2"
    ]
  },
  {
    "id": "c-7-5",
    "ch": 7,
    "topic": "结构体指针",
    "type": "blank",
    "stem": "结构体课堂练习第 2 页 · 第 5 题",
    "note": "AI 推导：students+2 指向第 3 项，输出 Zhao。",
    "accepts": [
      [
        "Zhao"
      ]
    ],
    "blanks": [
      "Zhao"
    ]
  },
  {
    "id": "c-7-6",
    "ch": 7,
    "topic": "结构体数组",
    "type": "blank",
    "stem": "结构体课堂练习第 2 页 · 第 6 题",
    "note": "AI 推导：s[0].a=1，s[1].b=5，和为 6。",
    "accepts": [
      [
        "6"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-7-7",
    "ch": 7,
    "topic": "结构体数组",
    "type": "blank",
    "stem": "结构体课堂练习第 2 页 · 第 7 题",
    "note": "AI 推导：cnum[0].y 为 3、x 为 1，cnum[1].x 为 2，整数运算结果为 6。",
    "accepts": [
      [
        "6"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-7-8",
    "ch": 7,
    "topic": "结构体数组填空",
    "type": "blank",
    "stem": "结构体课堂练习第 3 页 · 第 8 题",
    "note": "AI 推导：调用时传入数组及长度；累加每项的 score。",
    "accepts": [
      [
        "fun33(a,5)",
        "fun33(a,5);"
      ],
      [
        "a[i].score"
      ]
    ],
    "blanks": [
      "fun33(a,5)",
      "a[i].score"
    ]
  },
  {
    "id": "c-7-9",
    "ch": 7,
    "topic": "结构体指针改错",
    "type": "blank",
    "stem": "结构体课堂练习第 3 页 · 第 9 题（原图 intnum、structstu 按 int num、struct stu 理解）",
    "note": "AI 推导：箭头访问指针指向的成员；Wang 是下标 1 的记录。原图 intnum、structstu 按 int num、struct stu 理解。",
    "accepts": [
      [
        "printf(\"%s\",p->name);"
      ],
      [
        "fun33(&students[1]);"
      ]
    ],
    "blanks": [
      "printf(\"%s\",p->name);",
      "fun33(&students[1]);"
    ]
  },
  {
    "id": "c-7-10",
    "ch": 7,
    "topic": "结构体填空",
    "type": "blank",
    "stem": "结构体课堂练习第 4 页 · 第 10 题",
    "note": "AI 推导：scanf 需要两个 double 成员的地址。",
    "accepts": [
      [
        "&p2.x,&p2.y"
      ]
    ],
    "blanks": [
      "&p2.x,&p2.y"
    ]
  },
  {
    "id": "c-7-11",
    "ch": 7,
    "topic": "结构体数组改错",
    "type": "blank",
    "stem": "结构体课堂练习第 4 页 · 第 11 题",
    "note": "AI 推导：要找最高分，当前成绩大于已记录的最高分时更新 k。",
    "accepts": [
      [
        "if(s[i].score>s[k].score)"
      ]
    ],
    "blanks": [
      "if(s[i].score>s[k].score)"
    ]
  }
,
  {
    "id": "c-doc-1-1",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "输入两个整数 a、b，求它们的和并输出。\n#include <stdio.h>\nint main()\n{int a, b, sum;\nscanf( 【1】 , &a, &b);\nsum = 【2】;\nprintf(\"sum=%d\\n\", 【3】);\nreturn 0;\n}",
    "note": "AI 推导：scanf 读取两个整数，相加后输出 sum。",
    "accepts": [
      [
        "\"%d%d\"",
        "\"%d %d\""
      ],
      [
        "a+b",
        "b+a"
      ],
      [
        "sum"
      ]
    ],
    "blanks": [
      "\"%d%d\"",
      "a+b",
      "sum"
    ]
  },
  {
    "id": "c-doc-1-2",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "输入一个大写字母，将其转换为对应的小写字母后输出。\n#include <stdio.h>\nint main()\n{char c;\nscanf(\"%c\", &c);\nif(c >= 'A' && 【1】)\nc = 【2】;\nprintf(\"%c\\n\", c);\nreturn 0;\n}",
    "note": "AI 推导：判断大写字母上界，再转换为小写字母。",
    "accepts": [
      [
        "c<='Z'",
        "'Z'>=c"
      ],
      [
        "c+32",
        "c-'A'+'a'"
      ]
    ],
    "blanks": [
      "c<='Z'",
      "c+32"
    ]
  },
  {
    "id": "c-doc-1-3",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "输入正整数 n，求 1+2+…+n 的和并输出。\n#include <stdio.h>\nint main()\n{int i, n, s = 0;\nscanf(\"%d\", &n);\nfor(i = 1; 【1】; i++)\n【2】;\nprintf(\"%d\\n\", s);\nreturn 0;\n}",
    "note": "AI 推导：循环到 n，并将每个 i 累加。",
    "accepts": [
      [
        "i<=n",
        "n>=i"
      ],
      [
        "s+=i",
        "s=s+i",
        "s=i+s"
      ]
    ],
    "blanks": [
      "i<=n",
      "s+=i"
    ]
  },
  {
    "id": "c-doc-1-4",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "输入正整数 n，计算 n 的阶乘并输出。\n#include <stdio.h>\nint main()\n{int i, n;\nlong t = 1;\nscanf(\"%d\", &n);\nfor(i = 1; i <= n; i++)\n【1】;\nprintf(\"%ld\\n\", t);\nreturn 0;\n}",
    "note": "AI 推导：依次乘以 1 到 n。",
    "accepts": [
      [
        "t*=i",
        "t=t*i",
        "t=i*t"
      ]
    ],
    "blanks": [
      "t*=i"
    ]
  },
  {
    "id": "c-doc-1-5",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "输入一个正整数，求它各位数字之和并输出（例如 123 输出 6）。#include <stdio.h>\nint main()\n{int n, s = 0;\nscanf(\"%d\", &n);\nwhile(n > 0)\n{\ns += 【1】;\nn = 【2】;\n}\nprintf(\"%d\\n\", s);\nreturn 0;\n}",
    "note": "AI 推导：取个位并用整数除法去掉个位。",
    "accepts": [
      [
        "n%10"
      ],
      [
        "n/10"
      ]
    ],
    "blanks": [
      "n%10",
      "n/10"
    ]
  },
  {
    "id": "c-doc-1-6",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "输出 100 以内个位数为 4 且能被 7 整除的所有整数。\n#include <stdio.h>\nint main()\n{int i, j;\nfor(i = 0; 【1】; i++)\n{j = i * 10 + 【2】;\nif(【3】) continue;\nprintf(\"%4d\", j);\n}\nreturn 0;}",
    "note": "AI 推导：十位取 0 到 9，个位为 4；不被 7 整除时跳过。",
    "accepts": [
      [
        "i<10",
        "i<=9"
      ],
      [
        "4"
      ],
      [
        "j%7!=0",
        "j%7"
      ]
    ],
    "blanks": [
      "i<10",
      "4",
      "j%7!=0"
    ]
  },
  {
    "id": "c-doc-1-7",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "将一维数组 a [5]={1,2,3,4,5} 逆序输出（即输出 5 4 3 2 1）。\n#include <stdio.h>\nint main()\n{int a[5] = {1,2,3,4,5}, i;\nfor(i = 【1】; i >= 0; i--)\nprintf(\"%d \", 【2】);\nreturn 0;\n}",
    "note": "AI 推导：下标从 4 递减到 0。",
    "accepts": [
      [
        "4"
      ],
      [
        "a[i]"
      ]
    ],
    "blanks": [
      "4",
      "a[i]"
    ]
  },
  {
    "id": "c-doc-1-8",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "求整型数组 a [5]={3,7,2,9,5} 中的最大值并输出。\n#include <stdio.h>\nint main()\n{\nint a[5] = {3,7,2,9,5}, i, max = 【1】;\nfor(i = 1; i < 5; i++)\nif( 【2】 ) max = a[i];\nprintf(\"%d\\n\", max);\nreturn 0;\n}",
    "note": "AI 推导：以首元素为初始最大值，遇到更大值就更新。",
    "accepts": [
      [
        "a[0]"
      ],
      [
        "a[i]>max",
        "max<a[i]"
      ]
    ],
    "blanks": [
      "a[0]",
      "a[i]>max"
    ]
  },
  {
    "id": "c-doc-1-9",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "程序输入 10 个整数，求其中的最大值。\n#include <stdio.h>\nint main( )\n{int i, max, x[10];\nfor(i = 0; i < 10; i++)\nscanf(\"%d\", 【1】);\nmax = 【2】;\nfor(i = 1; i < 10; i++)\nif(【3】) max = x[i];\nprintf(\"max=%d\\n\", max);\nreturn 0;\n}",
    "note": "AI 推导：输入每个元素，以第一个元素初始化并比较。",
    "accepts": [
      [
        "&x[i]",
        "x+i"
      ],
      [
        "x[0]"
      ],
      [
        "x[i]>max",
        "max<x[i]"
      ]
    ],
    "blanks": [
      "&x[i]",
      "x[0]",
      "x[i]>max"
    ]
  },
  {
    "id": "c-doc-1-10",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "函数 sort 用冒泡法把数组 a 中的 n 个元素按从小到大排序。\nvoid sort(int a[], int n)\n{int i, j, t;\nfor(i = 0; i < n - 1; i++)\nfor(j = 0; j < 【1】; j++)\nif(【2】)\n{ t = a[j]; a[j] = a[j+1]; a[j+1] = t; }\n}",
    "note": "AI 推导：每趟将最大值向后交换，末尾已有序。",
    "accepts": [
      [
        "n-1-i",
        "n-i-1"
      ],
      [
        "a[j]>a[j+1]",
        "a[j+1]<a[j]"
      ]
    ],
    "blanks": [
      "n-1-i",
      "a[j]>a[j+1]"
    ]
  },
  {
    "id": "c-doc-1-11",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "不使用 strlen，计算字符串 \"hello\" 的长度并输出。\n#include <stdio.h>\nint main()\n{char s[] = \"hello\";\nint i = 0;\nwhile(s[i] 【1】 '\\0') i++;\nprintf(\"%d\\n\", i);\nreturn 0;\n}",
    "note": "AI 推导：遇到字符串结束符停止。",
    "accepts": [
      [
        "!="
      ]
    ],
    "blanks": [
      "!="
    ]
  },
  {
    "id": "c-doc-1-12",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "把字符串 \"good luck to you\" 中的所有空格删除，其余字符依次前移后输出。\n#include <stdio.h>\n#include <string.h>\nint main()\n{\nchar s[] = \"good luck to you\";\nint i, j = 0, n;\nn = 【1】;\nfor(i = 0; i < n; i++)\nif(【2】)\ns[j++] = s[i];\ns[j] = 【3】;\nprintf(\"%s\\n\", s);\nreturn 0;}",
    "note": "AI 推导：遍历长度，保留非空格字符，末尾补结束符。",
    "accepts": [
      [
        "strlen(s)"
      ],
      [
        "s[i]!=' '",
        "' '!=s[i]"
      ],
      [
        "'\\0'",
        "0"
      ]
    ],
    "blanks": [
      "strlen(s)",
      "s[i]!=' '",
      "'\\0'"
    ]
  },
  {
    "id": "c-doc-1-13",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "已有数组 a [3]={10,20,30}，用指针 p 输出第 2 个元素（即 20）。\n#include <stdio.h>\nint main()\n{\nint a[3] = {10,20,30}, *p = 【1】;\nprintf(\"%d\\n\", *(p+1));\nreturn 0;\n}",
    "note": "AI 推导：p 指向数组首元素。",
    "accepts": [
      [
        "a",
        "&a[0]"
      ]
    ],
    "blanks": [
      "a"
    ]
  },
  {
    "id": "c-doc-1-14",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "定义学生结构体并给成员赋值，输出姓名与成绩。（原题未初始化姓名，按填空意图作答。）\n#include <stdio.h>\nstruct stu\n{int num;\nchar name[10];\nfloat score;\n};\nint main()\n{\nstruct stu s;\ns.num = 1001;\n【1】 = 85.5;\nprintf(\"%s %.1f\\n\", s.name, 【2】);\nreturn 0;\n}",
    "note": "AI 推导：两空均引用 score。原题未初始化 s.name，输出姓名的行为无定义；这里仅按填空意图判分。",
    "accepts": [
      [
        "s.score"
      ],
      [
        "s.score"
      ]
    ],
    "blanks": [
      "s.score",
      "s.score"
    ]
  },
  {
    "id": "c-doc-1-15",
    "ch": 8,
    "topic": "程序基础补全",
    "type": "blank",
    "stem": "已有字符数组 s []=\"China\"，用字符串整体输出方式输出它。\n#include <stdio.h>\nint main()\n{\nchar s[] = \"China\";\nprintf(\"%c %s\\n\", s[0], 【1】);\nreturn 0;\n}",
    "note": "AI 推导：数组名在这里转换为首字符地址，用 %s 输出整个字符串。",
    "accepts": [
      [
        "s",
        "&s[0]"
      ]
    ],
    "blanks": [
      "s"
    ]
  },
  {
    "id": "c-doc-2-1",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int a = 3, b = 4;\nprintf(\"%d\\n\", a > b ? a : b);\nreturn 0;\n}",
    "note": "AI 推导：条件为假，选择 b。",
    "accepts": [
      [
        "4"
      ]
    ],
    "blanks": [
      "4"
    ]
  },
  {
    "id": "c-doc-2-2",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{float x = 3.8;\nprintf(\"%d\\n\", (int)x);\nreturn 0;\n}",
    "note": "AI 推导：浮点值转换为整数时向零截断。",
    "accepts": [
      [
        "3"
      ]
    ],
    "blanks": [
      "3"
    ]
  },
  {
    "id": "c-doc-2-3",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int i = 5, j;\nj = i++;\nprintf(\"%d %d\\n\", j, i);\nreturn 0;\n}",
    "note": "AI 推导：后缀自增先赋原值 5，再使 i 变为 6。",
    "accepts": [
      [
        "5 6"
      ]
    ],
    "blanks": [
      "5 6"
    ]
  },
  {
    "id": "c-doc-2-4",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int x = 2;\nswitch(x)\n{\ncase 1: printf(\"A\"); break;\ncase 2: printf(\"B\");\ncase 3: printf(\"C\"); break;\ndefault: printf(\"D\");\n}\nreturn 0;\n}",
    "note": "AI 推导：case 2 没有 break，继续执行 case 3。",
    "accepts": [
      [
        "BC"
      ]
    ],
    "blanks": [
      "BC"
    ]
  },
  {
    "id": "c-doc-2-5",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int i;\nfor(i = 1; i <= 10; i++)\n{\nif(i % 3 == 0) break;\nprintf(\"%d \", i);\n}\nreturn 0;\n}",
    "note": "AI 推导：i 为 3 时 break，停止循环。",
    "accepts": [
      [
        "1 2"
      ]
    ],
    "blanks": [
      "1 2"
    ]
  },
  {
    "id": "c-doc-2-6",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int i;\nfor(i = 1; i <= 5; i++)\n{\nif(i % 2 == 0) continue;\nprintf(\"%d \", i);\n}\nreturn 0;}",
    "note": "AI 推导：偶数时 continue，跳过输出。",
    "accepts": [
      [
        "1 3 5"
      ]
    ],
    "blanks": [
      "1 3 5"
    ]
  },
  {
    "id": "c-doc-2-7",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int i = 3;\ndo { printf(\"%d\", i--); } while(i > 0);\nreturn 0;\n}",
    "note": "AI 推导：每次先输出再递减，直到 i 为 0。",
    "accepts": [
      [
        "321"
      ]
    ],
    "blanks": [
      "321"
    ]
  },
  {
    "id": "c-doc-2-8",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{char s[] = \"abcde\";\nprintf(\"%c %s\\n\", s[1], s+2);\nreturn 0;\n}",
    "note": "AI 推导：s[1] 是 b，s+2 指向 cde。",
    "accepts": [
      [
        "b cde"
      ]
    ],
    "blanks": [
      "b cde"
    ]
  },
  {
    "id": "c-doc-2-9",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nint main()\n{int a[4] = {1,3,5,7}, *p = a;\np += 2;\nprintf(\"%d %d\\n\", *p, *(p-1));\nreturn 0;\n}",
    "note": "AI 推导：p 移到下标 2；*p 为 5，*(p-1) 为 3。",
    "accepts": [
      [
        "5 3"
      ]
    ],
    "blanks": [
      "5 3"
    ]
  },
  {
    "id": "c-doc-2-11",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nvoid g()\n{\nstatic int x = 0;\nx++;\nprintf(\"%d \", x);\n}\nint main()\n{\ng(); g(); g();\nreturn 0;\n}",
    "note": "AI 推导：静态局部变量保留上次调用后的值。",
    "accepts": [
      [
        "1 2 3"
      ]
    ],
    "blanks": [
      "1 2 3"
    ]
  },
  {
    "id": "c-doc-2-12",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nstruct P { int x, y; };\nint main()\n{\nstruct P a = {2,5}, *p = &a;\nprintf(\"%d\\n\", p->y - p->x);\nreturn 0;\n}",
    "note": "AI 推导：p 指向 a，5-2 为 3。",
    "accepts": [
      [
        "3"
      ]
    ],
    "blanks": [
      "3"
    ]
  },
  {
    "id": "c-doc-2-14",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\n#define M 3\n#define N M*2\nint main()\n{\nprintf(\"%d\\n\", N);\nreturn 0;\n}",
    "note": "AI 推导：宏 N 展开为 3*2，结果为 6。",
    "accepts": [
      [
        "6"
      ]
    ],
    "blanks": [
      "6"
    ]
  },
  {
    "id": "c-doc-2-15",
    "ch": 8,
    "topic": "程序阅读",
    "type": "blank",
    "stem": "阅读程序，写出运行结果。\n#include <stdio.h>\nvoid f(int x) { x = 10; }\nint main()\n{\nint a = 5;\nf(a);\nprintf(\"%d\\n\", a);\nreturn 0;\n}",
    "note": "AI 推导：函数形参是实参的副本，修改 x 不改变 a。",
    "accepts": [
      [
        "5"
      ]
    ],
    "blanks": [
      "5"
    ]
  },
  {
    "id": "c-doc-3-1",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ int x;\nscanf (\"% d\", x); /* 错误 */\nprintf(\"%d\\n\", x);\nreturn 0;\n}",
    "note": "AI 推导：scanf 需要 x 的地址；原题格式控制中的空格也应去掉。",
    "accepts": [
      [
        "scanf(\"%d\",&x);"
      ]
    ],
    "blanks": [
      "scanf(\"%d\",&x);"
    ]
  },
  {
    "id": "c-doc-3-2",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ int a = 5;\nif (a = 3) printf (\"yes\\n\"); /* 错误 */\nreturn 0;\n}",
    "note": "AI 推导：比较相等应使用 ==。",
    "accepts": [
      [
        "if(a==3)printf(\"yes\\n\");"
      ]
    ],
    "blanks": [
      "if(a==3)printf(\"yes\\n\");"
    ]
  },
  {
    "id": "c-doc-3-3",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ char c = 'a';\nif (c == \"a\") printf (\"equal\\n\"); /* 错误 */\nreturn 0;\n}",
    "note": "AI 推导：字符常量使用单引号。",
    "accepts": [
      [
        "if(c=='a')printf(\"equal\\n\");"
      ]
    ],
    "blanks": [
      "if(c=='a')printf(\"equal\\n\");"
    ]
  },
  {
    "id": "c-doc-3-4",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ char s[10];\ns = \"hello\"; /* 错误 */\nprintf(\"%s\\n\", s);\nreturn 0;\n}",
    "note": "AI 推导：数组不能整体赋值，可使用 stdio.h 中的 snprintf 写入。若使用 strcpy，还须包含 string.h。",
    "accepts": [
      [
        "snprintf(s,sizeof s,\"hello\");"
      ]
    ],
    "blanks": [
      "snprintf(s,sizeof s,\"hello\");"
    ]
  },
  {
    "id": "c-doc-3-6",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ int a = 5, b = 2;\nfloat c;\nc = (a + b) / 2; /* 错误：想得到 3.5 */\nprintf(\"%.1f\\n\", c);\nreturn 0;\n}",
    "note": "AI 推导：使用浮点运算以保留 3.5。",
    "accepts": [
      [
        "c=(a+b)/2.0;",
        "c=(float)(a+b)/2;",
        "c=(double)(a+b)/2;"
      ]
    ],
    "blanks": [
      "c=(a+b)/2.0;"
    ]
  },
  {
    "id": "c-doc-3-7",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ int x = 1;\nswitch(x)\n{case = 1: printf (\"A\"); break; /* 错误 */\ndefault: printf(\"B\");\n}\nreturn 0;\n}",
    "note": "AI 推导：case 后直接写常量，不写等号。",
    "accepts": [
      [
        "case 1:printf(\"A\");break;"
      ]
    ],
    "blanks": [
      "case 1:printf(\"A\");break;"
    ]
  },
  {
    "id": "c-doc-3-8",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nstruct S { int x; };\nint main()\n{ struct S s = {3}, *p = &s;\nprintf (\"% d\\n\", p.x); /* 错误 */\nreturn 0;\n}",
    "note": "AI 推导：结构体指针用 -> 访问成员。",
    "accepts": [
      [
        "printf(\"%d\\n\",p->x);",
        "printf(\"% d\\n\",p->x);"
      ]
    ],
    "blanks": [
      "printf(\"%d\\n\",p->x);"
    ]
  },
  {
    "id": "c-doc-3-9",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ char c;\nwhile (c = getchar () != '\\n') putchar (c); /* 错误 */\nreturn 0;\n}",
    "note": "AI 推导：先给 c 赋值，再与换行符比较。健壮程序还应使用 int 并处理 EOF。",
    "accepts": [
      [
        "while((c=getchar())!='\\n')putchar(c);"
      ]
    ],
    "blanks": [
      "while((c=getchar())!='\\n')putchar(c);"
    ]
  },
  {
    "id": "c-doc-3-10",
    "ch": 8,
    "topic": "程序分析修正",
    "type": "blank",
    "stem": "写出改正后的语句，不得改动其他部分。\n#include <stdio.h>\nint main()\n{ int i = 1;\ndo {i++;} while (i < 10) /* 错误 */\nprintf(\"%d\\n\", i);\nreturn 0;\n}\nturn 0;\n}",
    "note": "AI 推导：do-while 语句末尾需要分号。",
    "accepts": [
      [
        "do{i++;}while(i<10);"
      ]
    ],
    "blanks": [
      "do{i++;}while(i<10);"
    ]
  }
];
