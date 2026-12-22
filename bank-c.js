// 题图取自课堂练习报告，按各章题目出现顺序编号。答案和解析由 AI 提供。
window.BANK_C = [
  {
    "id": "c-1-1",
    "ch": 1,
    "topic": "表达式求值",
    "type": "blank",
    "stem": "课堂练习第 1 页 · 第 1 题",
    "note": "a++ 修改 a，与其他加数中读取 a 的操作没有规定先后顺序，标准 C 不保证结果。",
    "accepts": [
      [
        "未定义行为",
        "未定义",
        "不确定",
        "无法确定",
        "UB",
        "undefined behavior"
      ]
    ],
    "blanks": [
      "未定义行为"
    ]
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
];
