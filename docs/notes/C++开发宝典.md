# C++ 开发宝典（参考黑马程序员《C++从入门到精通》系列课程）

> 本宝典按照黑马程序员经典 C++ 教程的完整大纲组织，分为三大阶段：
> **阶段一：C++ 入门基础** → **阶段二：C++ 核心编程** → **阶段三：C++ 提高编程（泛型与 STL）**，
> 并附三大实战项目（通讯录管理系统、职工管理系统、机房预约系统）。

---

# 目录

- [阶段一：C++ 入门](#阶段一c-入门)
  - [1.1 第一个程序](#11-第一个程序)
  - [1.2 注释](#12-注释)
  - [1.3 变量、常量、关键字、标识符](#13-变量常量关键字标识符)
  - [1.4 数据类型](#14-数据类型)
  - [1.5 运算符](#15-运算符)
  - [1.6 程序流程结构](#16-程序流程结构)
  - [1.7 数组](#17-数组)
  - [1.8 函数](#18-函数)
  - [1.9 指针](#19-指针)
  - [1.10 结构体](#110-结构体)
  - [1.11 案例：通讯录管理系统](#111-案例通讯录管理系统)
- [阶段二：C++ 核心编程](#阶段二c-核心编程)
  - [2.1 内存分区与 new](#21-内存分区与-new)
  - [2.2 引用](#22-引用)
  - [2.3 函数提高（默认参数、占位参数、重载）](#23-函数提高)
  - [2.4 类和对象——封装](#24-类和对象封装)
  - [2.5 类和对象——对象特性](#25-类和对象对象特性)
  - [2.6 友元](#26-友元)
  - [2.7 运算符重载](#27-运算符重载)
  - [2.8 继承](#28-继承)
  - [2.9 多态](#29-多态)
  - [2.10 文件操作](#210-文件操作)
  - [2.11 案例：职工管理系统](#211-案例职工管理系统)
- [阶段三：C++ 提高编程](#阶段三c-提高编程)
  - [3.1 模板（函数模板与类模板）](#31-模板)
  - [3.2 STL 总览](#32-stl-总览)
  - [3.3 vector 容器](#33-vector-容器)
  - [3.4 deque 容器](#34-deque-容器)
  - [3.5 stack 与 queue](#35-stack-与-queue)
  - [3.6 list 容器](#36-list-容器)
  - [3.7 set / multiset](#37-set--multiset)
  - [3.8 map / multimap](#38-map--multimap)
  - [3.9 函数对象与谓词](#39-函数对象与谓词)
  - [3.10 常用算法](#310-常用算法)
  - [3.11 案例：机房预约系统](#311-案例机房预约系统)

---

# 阶段一：C++ 入门

## 1.1 第一个程序

创建项目的四步：**创建项目 → 创建文件 → 编写代码 → 运行程序**。

```cpp
#include <iostream>   // 头文件：包含输入输出流
using namespace std;  // 使用标准命名空间

int main()            // main 函数是程序入口，有且只有一个
{
    cout << "Hello World!" << endl;  // cout 打印，endl 换行
    system("pause");  // Windows 下暂停（可选）
    return 0;
}
```

要点：

- `#include <iostream>` 不是 C++ 的语句，是预处理指令。
- `<<` 是流插入运算符，可以连续拼接：`cout << "a" << "b" << 123 << endl;`
- 每条语句以分号结尾。

## 1.2 注释

```cpp
// 单行注释：本行右侧的内容被忽略

/*
   多行注释
   可以写多行
*/
```

> 技巧：`Ctrl + K + C` 添加注释，`Ctrl + K + U` 取消注释（VS）。

## 1.3 变量、常量、关键字、标识符

### 变量

变量存在的意义：方便我们管理内存空间。给一段指定的内存空间起名，方便操作这段内存。

```cpp
int a = 10;
```

创建语法：`数据类型 变量名 = 变量初始值;`

### 常量（两种定义方式）

```cpp
// 方式1：#define 宏常量（预处理阶段做替换，通常写在文件上方）
#define Day 7

// 方式2：const 修饰的变量（推荐，有类型，可检查）
const int week = 7;
```

### 关键字

C++ 内置的关键字（不能用作变量名或函数名），如：`int、float、double、char、bool、if、else、while、for、do、break、continue、return、switch、case、default、goto、static、const、sizeof、struct、class、public、private、protected、new、delete、this、virtual、friend、template、typename、namespace、using ...`

### 标识符命名规则

1. 不能是关键字；
2. 只能由字母、数字、下划线组成；
3. 第一个字符必须是字母或下划线；
4. 区分大小写。

> 命名建议：见名知意，变量名用小驼峰 `numOfStudent`。

## 1.4 数据类型

C++ 规定在创建一个变量或常量时，必须指定相应的数据类型，否则无法分配内存。

### 整型

| 类型                | 占用空间                      | 取值范围                     |
| ----------------- | ------------------------- | ------------------------ |
| `short`（短整型）      | 2 字节                      | -2^15 ~ 2^15-1（约 ±3.2 万） |
| `int`（整型）         | 4 字节                      | -2^31 ~ 2^31-1（约 ±21 亿）  |
| `long`（长整型）       | Windows 4 字节 / Linux 8 字节 | -2^31 ~ 2^31-1           |
| `long long`（长长整型） | 8 字节                      | -2^63 ~ 2^63-1           |

### sizeof 关键字

求出数据类型占用内存大小：

```cpp
cout << "int 所占内存空间为：" << sizeof(int) << endl;  // 4
```

### 实型（浮点型）

| 类型       | 占用空间 | 有效数字范围      |
| -------- | ---- | ----------- |
| `float`  | 4 字节 | 7 位有效数字     |
| `double` | 8 字节 | 15~16 位有效数字 |

```cpp
float f1 = 3.14f;      // 默认是 double，加 f 表示 float
double d1 = 3.14;
// 科学计数法
float f2 = 3e2;   // 3 * 10^2 = 300
float f3 = 3e-2;  // 3 * 0.1^2 = 0.03
```

> 注意：默认情况下输出一个小数，会显示 6 位有效数字。

### 字符型

```cpp
char ch = 'a';  // 单引号，只能放单个字符
cout << sizeof(char) << endl;      // 1
cout << (int)ch << endl;           // 97，ASCII 码
```

- 字符型变量并不是把字符本身放到内存中存储，而是将对应的 ASCII 编码放入存储单元。
- 常用 ASCII：`'a'=97，'A'=65，'0'=48`（小写转大写：`ch - 32`）。

### 转义字符

| 转义字符                     | 含义               | ASCII |
| ------------------------ | ---------------- | ----- |
| `\n`                     | 换行               | 10    |
| `\\`                     | 反斜杠 `\`          | 92    |
| `\t`                     | 水平制表（8 空格对齐）     | 9     |
| `\'` `\"`                | 单引号 / 双引号        |       |
| `\r` `\a` `\b` `\f` `\v` | 回车/响铃/退格/换页/垂直制表 |       |

### 字符串型

```cpp
// C 风格字符串
char str1[] = "hello world";
// C++ 风格字符串（需要 #include <string>）
string str2 = "hello world";
```

### 布尔类型

`bool` 只有两个值：`true`（本质 1）、`false`（本质 0），占 1 个字节。

### 数据的输入

`cin >> 变量`：

```cpp
int a = 0;
cin >> a;        // 输入整型
string name;
cin >> name;     // 输入字符串（遇空格停止）
double d; char c; bool b;
cin >> d >> c >> b;   // 连续输入
```

## 1.5 运算符

### 算术运算符

`+ - * / % ++ --`

- 整数相除仍是整数（`10 / 3 == 3`），两个小数可以相除。
- 取模 `%` 只能用于整型变量（对整型常量也不允许是浮点）。
- `a++`（先赋值后加 1）、`++a`（先加 1 后赋值）。

### 赋值运算符

`=` `+=` `-=` `*=` `/=` `%=`

### 比较运算符

`== != < > <= >=`，返回 `true/false`。

### 逻辑运算符

| 运算符    | 含义  | 示例              |
| ------ | --- | --------------- |
| `&&`   | 逻辑与 | `a && b`，都真才真   |
| `\|\|` | 逻辑或 | `a \|\| b`，都假才假 |
| `!`    | 逻辑非 | `!a`，真变假、假变真    |

## 1.6 程序流程结构

顺序、选择、循环三大结构。

### 选择结构

```cpp
// 单行 if
if (score > 600) { cout << "考上一本" << endl; }

// 多行 if ... else
if (score > 600) { ... } else { ... }

// 多条件 if ... else if ... else
if (score > 700) { ... }
else if (score > 600) { ... }
else { ... }

// 嵌套 if
if (a > b) { if (a > c) { max = a; } }

// switch
switch (grade) {
case 1: cout << "钻石会员" << endl; break;
case 2: cout << "黄金会员" << endl; break;
default: cout << "普通会员" << endl; break;
}
```

- `if` 后不要加分号；`switch` 中 `case` 里若无 `break`，会一直向下执行（穿透）。
- `switch` 判断时只能是整型或字符型，不可以是区间；`if` 判断区间更方便。

### 循环结构

```cpp
// while 循环：先判断条件再执行
while (num < 5) { cout << num << endl; num++; }

// do...while：先执行一次再判断
do { cout << num << endl; num++; } while (num < 5);

// for 循环：起始表达式; 条件表达式; 末尾循环体
for (int i = 0; i < 10; i++) { cout << i << endl; }

// 嵌套循环（例：打印 9*9 乘法口诀表）
for (int i = 1; i <= 9; i++) {
    for (int j = 1; j <= i; j++) {
        cout << j << "*" << i << "=" << j * i << "  ";
    }
    cout << endl;
}
```

### 跳转语句

```cpp
break;    // 跳出当前循环/switch
continue; // 跳过本次循环中尚未执行的语句，进入下一次循环
goto flag; // 无条件跳转（不推荐滥用）
flag: cout << "跳到这里" << endl;
```

## 1.7 数组

### 一维数组

三种定义方式：

```cpp
int a[5];              // 1. 数据类型 数组名[元素个数]
int b[5] = {1,2,3,4,5};// 2. 全部初始化
int c[]   = {1,2,3};   // 3. 不指定长度，编译器自动推断
```

特点：

- 数组中每个元素的数据类型都相同。
- 由连续的内存位置组成。
- 数组下标从 0 开始。
- 一维数组数组名：可以统计整个数组长度 `sizeof(arr)/sizeof(arr[0])`；可以获取数组在内存中的首地址；数组名是常量，不可以赋值。

```cpp
// 例：五只小猪称体重（求最值）
int arr[5] = {300, 350, 200, 400, 250};
int max = arr[0];
for (int i = 1; i < 5; i++) {
    if (max < arr[i]) max = arr[i];
}
cout << "最重的小猪体重：" << max << endl;

// 例：元素逆置（首尾互换）
int start = 0, end = sizeof(arr)/sizeof(arr[0]) - 1;
while (start < end) {
    int temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;
    start++; end--;
}

// 例：冒泡排序
for (int i = 0; i < 4; i++) {          // 排序轮数 = 元素个数-1
    for (int j = 0; j < 4 - i; j++) {  // 每轮对比次数 = 元素个数-排序轮数-1
        if (arr[j] > arr[j+1]) {
            int temp = arr[j]; arr[j] = arr[j+1]; arr[j+1] = temp;
        }
    }
}
```

### 二维数组

```cpp
int a[2][3];                       // 1. 数据类型 数组名[行数][列数]
int b[2][3] = {{1,2,3},{4,5,6}};   // 2. 按行初始化（推荐）
int c[2][3] = {1,2,3,4,5,6};       // 3. 顺序初始化
int d[][3] = {1,2,3,4,5,6};        // 4. 可省略行数，不可省略列数
```

数组名用途：查看内存空间大小、查看首地址。

```cpp
// 例：考试成绩统计（行求和）
int scores[3][3] = {{100,100,100},{90,50,100},{60,70,80}};
for (int i = 0; i < 3; i++) {
    int sum = 0;
    for (int j = 0; j < 3; j++) sum += scores[i][j];
    cout << "第" << i+1 << "个人的总分为：" << sum << endl;
}
```

## 1.8 函数

作用：将一段经常使用的代码封装起来，减少重复代码。

```cpp
返回值类型 函数名(参数列表) { 语句; return 表达式; }

int add(int num1, int num2) {   // num1 num2 是形式参数
    int sum = num1 + num2;
    return sum;
}
int main() {
    int a = 10, b = 10;
    int c = add(a, b);          // a b 是实际参数
    cout << c << endl;
}
```

### 函数的常见样式

```cpp
void test01() { }                    // 无参数无返回
void test02(int a) { }               // 有参数无返回
int  test03()        { return 10; }  // 无参数有返回
int  test04(int a)   { return a;  }  // 有参数有返回
```

### 值传递

- 值传递时，形参发生改变**不影响实参**。
- 例子：数字互换函数用值传递不会交换实参（要交换需用指针或引用）。

### 函数的声明

告诉编译器函数名称及如何调用；函数的实际主体可以单独定义。声明可以多次，定义只能一次。

```cpp
int add(int a, int b);   // 声明（可省略参数名，写分号即可）
int main() { cout << add(1, 2); }
int add(int a, int b) { return a + b; }  // 定义在 main 之后
```

### 函数的分文件编写

1. 创建后缀名为 `.h` 的头文件；
2. 创建后缀名为 `.cpp` 的源文件；
3. 在头文件中写函数的声明；
4. 在源文件中写函数的定义，并 `#include "自定义头文件名.h"`；
5. 主程序中 `#include "自定义头文件名.h"` 即可使用。

```cpp
// swap.h
#pragma once
#include <iostream>
using namespace std;
void swap(int a, int b);

// swap.cpp
#include "swap.h"
void swap(int a, int b) { int t = a; a = b; b = t; }

// main.cpp
#include "swap.h"
int main() { swap(1, 2); return 0; }
```

## 1.9 指针

指针的作用：可以通过指针间接访问内存。

- 内存编号是从 0 开始记录的，一般用十六进制表示；
- 可以利用指针变量保存地址。

### 指针变量的定义和使用

```cpp
int a = 10;
int * p;      // 定义指针，数据类型 * 指针变量名
p = &a;       // & 取地址
cout << &a << endl;  // 输出地址
cout << p << endl;
*p = 1000;    // 解引用：*p 代表指针指向的内存中的数据
cout << a << endl;   // 1000
```

### 指针所占内存空间

任何数据类型（32 位系统）指针都占 4 个字节（64 位系统占 8 字节）。

### 空指针

指针变量指向内存中编号为 0 的空间，用于给指针变量进行初始化；空指针指向的内存是不可以访问的。

```cpp
int * p = NULL;      // 空指针
// *p = 100;  // 非法！0~255 之间的内存编号是系统占用的，因此不可以访问
if (p != NULL && *p == 10) { ... }  // 使用前判空
```

### 野指针

指针变量指向非法的内存空间：

```cpp
int * p = (int*)0x1100;  // 非法地址
// 规避：初始化为 nullptr，用完置空
p = NULL;
```

### const 修饰指针（三种情况）

```cpp
// 1. const 修饰指针（常量指针）：指针指向的值不可以改，指针的指向可以改
int a = 10, b = 20;
const int * p1 = &a;
// *p1 = 20;   错
p1 = &b;      // 对

// 2. const 修饰常量（指针常量）：指针的指向不可以改，指向的值可以改
int * const p2 = &a;
*p2 = 100;    // 对
// p2 = &b;    错

// 3. 两个都 const：都不可以改
const int * const p3 = &a;
```

技巧口诀：**看 const 右侧是修饰指针还是修饰常量**。

### 指针和数组、函数

```cpp
// 指针与数组：利用指针访问数组元素
int arr[10] = {1,2,3,4,5,6,7,8,9,10};
int * p = arr;   // arr 就是数组首地址
for (int i = 0; i < 10; i++) {
    cout << *p << " "; p++;   // 或 *(arr + i)
}

// 指针与函数：地址传递，形参可以修饰实参
void bubbleSort(int * arr, int len) { /* 用 arr[j] 直接排序 */ }
bubbleSort(arr, 10);
```

## 1.10 结构体

结构体属于用户自定义的数据类型，允许用户存储不同的数据类型。

### 定义与使用

```cpp
struct Student {          // struct 关键字，分号不能丢
    string name;          // 成员列表：姓名
    int age;              // 年龄
    int score;            // 分数
};

// 创建并初始化
struct Student s1 = {"张三", 18, 100};
s1.age = 20;              // 通过 . 访问成员
```

三种创建方式：`struct Student s1;`、`struct Student s2 = {...};`、在定义结构体时顺便创建变量。

> 使用时 `struct` 关键字可以省略；定义时不可省略。

### 结构体数组

```cpp
struct Student stuArray[3] = {
    {"张三",18,100},
    {"李四",28,99},
    {"王五",38,66}
};
stuArray[2].name = "赵六";
```

### 结构体指针

利用操作符 `->` 可以访问结构体的属性：

```cpp
struct Student s = {"张三", 18, 100};
struct Student * p = &s;
p->score = 85;           // 等价于 (*p).score = 85
cout << p->name << endl;
```

### 结构体嵌套结构体

```cpp
struct Teacher {
    string name;
    struct Student stu;   // 教师辅导的学生
};
struct Teacher t = {"老王", {"小王", 18, 80}};
cout << t.stu.name << endl;
```

### 结构体做函数参数

```cpp
// 值传递：拷贝一份，函数内修改不影响实参
void printStudent1(struct Student s) { s.age = 100; }

// 地址传递：修改会影响实参，节省内存
void printStudent2(struct Student * p) { p->age = 200; }
```

### 结构体中 const 使用场景

防止误操作修改（值传递副本大又费空间，用指针省内存，用 const 防止修改）：

```cpp
void printStudent(const struct Student * stu) {
    // stu->age = 100;  // 报错，防止误操作
    cout << stu->name << " " << stu->age << " " << stu->score << endl;
}
```

## 1.11 案例：通讯录管理系统

阶段一的综合案例：实现一个基于结构体数组的通讯录。

**系统功能**：0 退出、1 添加联系人、2 显示联系人、3 删除联系人、4 查找联系人、5 修改联系人、6 清空联系人。

```cpp
#include <iostream>
#include <string>
using namespace std;
#define MAX 1000

struct Person {
    string m_Name;
    int m_Sex;    // 1 男 2 女
    int m_Age;
    string m_Phone;
    string m_Addr;
};

struct Addressbooks {
    struct Person personArray[MAX];  // 通讯录中保存的联系人数组
    int m_Size;                      // 当前记录人数
};

// 显示菜单
void showMenu() {
    cout << "***************************" << endl;
    cout << "*****  1、添加联系人  *****" << endl;
    cout << "*****  2、显示联系人  *****" << endl;
    cout << "*****  3、删除联系人  *****" << endl;
    cout << "*****  4、查找联系人  *****" << endl;
    cout << "*****  5、修改联系人  *****" << endl;
    cout << "*****  6、清空联系人  *****" << endl;
    cout << "*****  0、退出通讯录  *****" << endl;
    cout << "***************************" << endl;
}

// 1. 添加联系人（判断是否已满）
void addPerson(Addressbooks * abs) {
    if (abs->m_Size == MAX) { cout << "通讯录已满" << endl; return; }
    string name; cout << "请输入姓名：" << endl; cin >> name;
    abs->personArray[abs->m_Size].m_Name = name;

    int sex = 0;
    while (true) {
        cout << "请输入性别（1--男，2--女）：" << endl; cin >> sex;
        if (sex == 1 || sex == 2) { abs->personArray[abs->m_Size].m_Sex = sex; break; }
        cout << "输入有误，请重新输入" << endl;
    }

    int age = 0; cout << "请输入年龄：" << endl; cin >> age;
    abs->personArray[abs->m_Size].m_Age = age;

    string phone; cout << "请输入联系电话：" << endl; cin >> phone;
    abs->personArray[abs->m_Size].m_Phone = phone;

    string addr; cout << "请输入家庭住址：" << endl; cin >> addr;
    abs->personArray[abs->m_Size].m_Addr = addr;

    abs->m_Size++;
    cout << "添加成功" << endl;
    system("pause"); system("cls");
}

// 2. 显示联系人
void showPerson(Addressbooks * abs) {
    if (abs->m_Size == 0) { cout << "当前记录为空" << endl; }
    else {
        for (int i = 0; i < abs->m_Size; i++) {
            cout << "姓名：" << abs->personArray[i].m_Name << "\t";
            cout << (abs->personArray[i].m_Sex == 1 ? "男" : "女") << "\t";
            cout << "年龄：" << abs->personArray[i].m_Age << "\t";
            cout << "电话：" << abs->personArray[i].m_Phone << "\t";
            cout << "住址：" << abs->personArray[i].m_Addr << endl;
        }
    }
    system("pause"); system("cls");
}

// 检测联系人是否存在，存在返回下标，不存在返回 -1
int isExist(Addressbooks * abs, string name) {
    for (int i = 0; i < abs->m_Size; i++) {
        if (abs->personArray[i].m_Name == name) return i;
    }
    return -1;
}

// 3. 删除联系人（把后一位前移覆盖）
void deletePerson(Addressbooks * abs) {
    cout << "请输入您要删除的联系人" << endl;
    string name; cin >> name;
    int ret = isExist(abs, name);
    if (ret != -1) {
        for (int i = ret; i < abs->m_Size; i++) {
            abs->personArray[i] = abs->personArray[i + 1];
        }
        abs->m_Size--;
        cout << "删除成功" << endl;
    } else cout << "查无此人" << endl;
    system("pause"); system("cls");
}

// 4. 查找指定联系人信息
void findPerson(Addressbooks * abs) { /* isExist + 打印该下标信息 */ }

// 5. 修改指定联系人信息
void modifyPerson(Addressbooks * abs) { /* isExist + 重新录入全部字段 */ }

// 6. 清空联系人
void cleanPerson(Addressbooks * abs) {
    abs->m_Size = 0;  // 逻辑清空即可
    cout << "通讯录已清空" << endl;
}

int main() {
    Addressbooks abs;
    abs.m_Size = 0;
    int select = 0;
    while (true) {
        showMenu();
        cin >> select;
        switch (select) {
        case 1: addPerson(&abs);    break;
        case 2: showPerson(&abs);   break;
        case 3: deletePerson(&abs); break;
        case 4: findPerson(&abs);   break;
        case 5: modifyPerson(&abs); break;
        case 6: cleanPerson(&abs);  break;
        case 0: cout << "欢迎下次使用" << endl; return 0;
        default: break;
        }
    }
    return 0;
}
```

---

# 阶段二：C++ 核心编程

> 阶段一强调面向过程，阶段二引入**面向对象**思想：把属性和行为用对象封装起来。

## 2.1 内存分区与 new

C++ 程序在执行时，将内存大方向划分为 4 个区域：

| 区域  | 存放内容                             | 特点          |
| --- | -------------------------------- | ----------- |
| 代码区 | 存放函数体的二进制代码，由操作系统进行管理            | 共享、只读       |
| 全局区 | 全局变量、静态变量、常量（字符串常量、`const` 全局变量） | 程序结束后由系统释放  |
| 栈区  | 由编译器自动分配释放，存放函数的参数值、局部变量等        | 不要返回局部变量的地址 |
| 堆区  | 由程序员分配和释放，若程序员不释放，程序结束时由系统回收     | `new` 出来的在这 |

```cpp
int g_a = 10;          // 全局区
static int s_a = 10;   // 静态变量 → 全局区
const int c_g_a = 10;  // 全局常量 → 全局区
int main() {
    int a = 10;            // 局部变量 → 栈区
    static int s_b = 10;   // 静态局部变量 → 全局区
    // new 操作符：在堆区开辟内存，返回该数据类型对应的指针
    int * p = new int(10);          // new int(10)：返回 int* 指向值 10
    int * arr = new int[10];        // 开辟数组
    // 释放：delete p;  delete[] arr;
    delete p;
    delete[] arr;
    return 0;
}
```

## 2.2 引用

引用就是给变量起别名。语法：`数据类型 &别名 = 原名;`

### 引用基本使用与注意事项

1. 引用必须初始化（一旦引用了一个变量，就再也不能引用其他变量）；
2. 引用在定义时需要添加 `&`，使用时不能加；
3. 引用做运算的时候，操作的是引用指向的变量（别名操作）。

```cpp
int a = 10;
int &b = a;   // b 就是 a 的别名
b = 100;      // a 也变成 100
```

### 引用做函数参数

让形参修饰实参（相当于 `int * const p`，比指针更简单）：

```cpp
void mySwap(int &a, int &b) {  // 引用传递，会改变实参
    int temp = a; a = b; b = temp;
}
mySwap(x, y);  // 直接传变量
```

### 引用做函数返回值

```cpp
// 注意：不要返回局部变量的引用（栈区内存会被释放）
int& test01() { int a = 10; return a; }   // 错误示范

// 函数调用可以作为左值
int& test02() {
    static int a = 10;   // 静态变量存全局区，合法
    return a;
}
test02() = 1000;   // 给返回的引用赋值
```

### 引用的本质

引用的本质在 C++ 内部实现是一个**指针常量**：`int& ref = a;` 相当于 `int* const ref = &a;`

### 常量引用

用来修饰形参，防止误操作修改实参：

```cpp
void showValue(const int& v) { /* v 只读 */ }
// int& ref = 10;          // 错，引用必须引一块合法内存空间
const int& ref = 10;       // 对，编译器处理为：int temp = 10; const int& ref = temp;
```

## 2.3 函数提高

### 函数默认参数

```cpp
int func(int a, int b = 10, int c = 10) { return a + b + c; }
// 调用：func(10, 20)   → a=10, b=20, c=默认10
```

注意事项：

- 如果某个位置参数有默认值，那么从这个位置往后，从左向右，必须都要有默认值；
- 如果函数声明有默认参数，函数实现就不能有默认参数（二义性）。

### 函数的占位参数

```cpp
void func(int a, int) { }              // 占位参数
void func2(int a, int = 10) { }        // 占位参数也可以有默认值
```

### 函数重载

作用：函数名可以相同，提高复用性。满足条件：

1. 同一个作用域下；
2. 函数名称相同；
3. 函数参数**类型不同**、**个数不同**或**顺序不同**（返回值不可以作为重载条件）。

```cpp
void func() { }
void func(int a) { }
void func(double a) { }
void func(int a, double b) { }
void func(double a, int b) { }
```

注意：引用作为重载条件、函数重载碰到默认参数会产生二义性：

```cpp
void func(int &a) { cout << "func (int &a)"; }          // 传变量
void func(const int &a) { cout << "func (const int &a)"; } // 传常量
// func(10)   → const 版本
// int a=10; func(a) → 非const 版本

void func2(int a, int b = 10) { }
void func2(int a) { }
// func2(10) 二义性错误
```

## 2.4 类和对象——封装

C++ 面向对象的三大特性：**封装、继承、多态**。

### 封装的意义

1. 将属性和行为作为一个整体，表现生活中的事物；
2. 将属性和行为加以权限控制。

语法：`class 类名 { 访问权限: 属性 / 行为 };`

```cpp
const double PI = 3.14;

// 设计一个圆类，求圆的周长
class Circle {
    // 访问权限：公共权限
public:
    // 属性：半径
    int m_r;
    // 行为：获取圆的周长
    double calculateZC() {
        return 2 * PI * m_r;
    }
};

// 学生类案例
class Student {
public:
    string m_Name;  // 姓名
    int m_Id;       // 学号
    void showStudent() {
        cout << "姓名：" << m_Name << " 学号：" << m_Id << endl;
    }
    void setName(string name) { m_Name = name; }  // 通过行为给属性赋值
};
```

### 访问权限三种

| 权限               | 类内  | 类外（子类） | 说明          |
| ---------------- | --- | ------ | ----------- |
| `public` 公共权限    | 可访问 | 可访问    | 成员类内类外都可以访问 |
| `protected` 保护权限 | 可访问 | 子类可访问  | 类外不可访问      |
| `private` 私有权限   | 可访问 | 不可访问   | 子类、类外都不可访问  |

> `class` 和 `struct` 的唯一区别：`class` 默认访问权限是私有，`struct` 默认是公共。

### 成员属性设置为私有

优点 1：将所有成员属性设置为私有，可以自己控制读写权限；
优点 2：对于写权限，我们可以检测数据的有效性。

```cpp
class Person {
private:
    string m_Name;   // 姓名（可读可写）
    int m_Age;       // 年龄（只读）
    string m_Lover;  // 情人（只写）
public:
    void setName(string name) {
        m_Name = name;
    }
    string getName() { return m_Name; }

    int getAge() { m_Age = 0; return m_Age; }  // 只读

    void setLover(string lover) { m_Lover = lover; }  // 只写
};
```

> 阶段二案例：设计立方体类（求面积体积、用全局函数判断相等）、点圆关系（点是否在圆上）——练习类的设计与成员私有化。

## 2.5 类和对象——对象特性

### 构造函数和析构函数

对象的初始化和清理：**构造函数**（创建对象时为对象的成员属性赋值）与**析构函数**（对象销毁前系统自动调用）都会被编译器自动调用。

构造函数语法：`类名() {}`

- 没有返回值也不写 `void`；
- 函数名称与类名相同；
- 可以有参数，可以发生重载；
- 程序在调用对象时会自动调用构造函数，无须手动调用。

析构函数语法：`~类名() {}`

- 没有返回值也不写 `void`；
- 函数名称与类名相同，名称前加 `~`；
- 不可以有参数，不可以发生重载；
- 对象在销毁前会自动调用析构函数。

### 构造函数的分类及调用

分类：按参数分为**无参构造（默认构造）**和**有参构造**；按类型分为**普通构造**和**拷贝构造**。

```cpp
class Person {
public:
    int age;
    // 无参（默认）构造
    Person() { cout << "无参构造函数" << endl; }
    // 有参构造
    Person(int a) { age = a; }
    // 拷贝构造函数：const Person &p
    Person(const Person &p) {
        age = p.age;
    }
    // 析构函数
    ~Person() { }
};

// 调用方式：括号法 / 显示法 / 隐式转换法
Person p1;                 // 1.括号法：默认构造（不要写 Person p1(); 编译器认为是函数声明）
Person p2(10);             // 有参构造
Person p3(p2);             // 拷贝构造

Person p4 = Person(10);    // 2.显示法：Person(10) 是匿名对象，当前行执行结束立即析构
Person p5 = Person(p4);
Person(10);                // 匿名对象：创建后立即释放
// 3.隐式转换法
Person p6 = 10;            // 相当于 Person p6 = Person(10)
```

### 拷贝构造函数的调用时机

1. 使用一个已经创建完毕的对象来初始化一个新对象；
2. 值传递的方式给函数参数传值；
3. 以值方式返回局部对象。

```cpp
void doWork(Person p) { }      // 值传递会调用拷贝构造
Person doWork2() {
    Person p;
    return p;                  // 值方式返回局部对象会调用拷贝构造
}
```

### 构造函数调用规则

默认情况下，编译器至少给一个类添加 3 个函数：

1. 默认构造函数（无参，函数体为空）；
2. 默认析构函数（无参，函数体为空）；
3. 默认拷贝构造函数，对属性进行值拷贝。

规则：

- 如果用户定义有参构造函数，编译器就不再提供默认无参构造，但会提供默认拷贝构造；
- 如果用户定义拷贝构造函数，编译器不再提供其他普通构造函数。

### 深拷贝与浅拷贝

浅拷贝带来的问题：堆区内存重复释放。

```cpp
class Person {
public:
    int * m_Age;
    Person(int a) { m_Age = new int(a); }
    // 自己实现拷贝构造函数，解决浅拷贝问题
    Person(const Person &p) {
        m_Age = new int(*p.m_Age);  // 深拷贝：在堆区重新申请空间
    }
    ~Person() {
        if (m_Age != NULL) { delete m_Age; m_Age = NULL; }
    }
};
```

### 初始化列表

作用：C++ 提供了初始化列表语法，用来初始化属性。

```cpp
Person(int a, int b, int c) : m_A(a), m_B(b), m_C(c) { }
Person() : m_A(10), m_B(20), m_C(30) { }
```

### 类对象作为类成员

C++ 类中的成员可以是另一个类的对象，我们称该成员为**对象成员**。

构造和析构的顺序：先构造其他类对象（按成员声明顺序），再构造自身；析构与构造顺序相反（先析构自身再析构对象成员）。

### 静态成员

静态成员就是在成员变量和成员函数前加上 `static`。分两种：

**静态成员变量**

- 所有对象共享同一份数据；
- 在编译阶段分配内存；
- 类内声明，类外必须初始化。

**静态成员函数**

- 所有对象共享同一个函数；
- 静态成员函数只能访问静态成员变量。

```cpp
class Person {
public:
    static int m_A;                 // 类内声明
    static void func() { m_A = 100; /* m_B = 100; 错误：不能访问非静态成员 */ }
    int m_B;
};
int Person::m_A = 100;              // 类外初始化实现

// 两种访问方式
Person p;
cout << p.m_A << endl;              // 1. 通过对象访问
cout << Person::m_A << endl;        // 2. 通过类名访问
// 静态成员变量也有访问权限（private 类外访问不到）
```

### 对象模型和 this 指针

- C++ 中，类内的**成员变量和成员函数分开存储**：只有非静态成员变量才属于类的对象上（空对象占 1 字节，为了区分不同对象）。
- `this` 指针：指向被调用的成员函数所属的对象，隐含在每一个非静态成员函数内。

```cpp
class Person {
public:
    int age;
    Person(int age) { this->age = age; }   // this-> 解决名称冲突
    Person& addAge(Person &p) {            // 返回 *this 可链式编程
        this->age += p.age;
        return *this;
    }
};
p1.addAge(p2).addAge(p3);
```

### 空指针访问成员函数

C++ 中空指针也是可以调用成员函数的，但要注意有没有用到 `this`：

```cpp
Person * p = NULL;
p->showName();      // 不访问属性，可以执行
// p->showAge();    // 内部用 this->age，会报错
```

### const 修饰成员函数

常函数：成员函数后加 `const`，称为常函数；常函数内不可以修改成员属性；成员属性声明时加 `mutable` 后，在常函数中依然可以修改。

常对象：声明对象前加 `const` 称常对象；常对象只能调用常函数。

```cpp
class Person {
public:
    mutable int m_A;   // 特殊变量，即使在常函数中也可以修改
    int m_B;
    void showPerson() const {   // 常函数：this 是 const Person * const this
        m_A = 100;
        // m_B = 100;  // 错误
    }
};
const Person p;    // 常对象
// p.m_A = 100;    // mutable 修饰的可以改
p.showPerson();    // 常对象只能调用常函数
```

## 2.6 友元

让一个函数或者类访问另一个类中的私有成员。关键词：`friend`。三种实现：

### 全局函数做友元

```cpp
class Building {
    friend void goodGay(Building * building);  // 告诉编译器 goodGay 全局函数是好朋友
public:
    string m_SittingRoom;  // 客厅
private:
    string m_BedRoom;      // 卧室
};
void goodGay(Building * building) {
    cout << building->m_BedRoom << endl;  // 可以访问私有
}
```

### 类做友元

```cpp
class Building { friend class GoodGay; ... };  // GoodGay 类可以访问 Building 私有
```

### 成员函数做友元

```cpp
class Building { friend void GoodGay::visit(); ... };
```

## 2.7 运算符重载

对已有的运算符重新进行定义，赋予其另一种功能，以适应不同的数据类型。关键词：`operator`。

### 加号运算符重载

```cpp
class Person {
public:
    int m_A, m_B;
    // 1. 成员函数重载 + 号
    Person operator+(Person &p) {
        Person temp;
        temp.m_A = this->m_A + p.m_A;
        temp.m_B = this->m_B + p.m_B;
        return temp;
    }
};
// 2. 全局函数重载 + 号
Person operator+(Person &p1, Person &p2) { ... }
// 运算符重载也可以发生函数重载
Person operator+(Person &p1, int num) { ... }

Person p3 = p1 + p2;      // 本质：p1.operator+(p2) 或 operator+(p1, p2)
Person p4 = p1 + 10;      // 简化写法
```

### 左移运算符重载（配合友元输出对象）

```cpp
class Person {
    friend ostream& operator<<(ostream& out, Person& p);
public:
    int m_A, m_B;
private:
};
// 只能利用全局函数重载 << ，且返回 ostream& 以支持链式
ostream& operator<<(ostream &out, Person &p) {
    out << "m_A = " << p.m_A << " m_B = " << p.m_B;
    return out;
}
cout << p << endl;   // 本质：operator<<(cout, p)
```

### 递增运算符重载

```cpp
class MyInteger {
    friend ostream& operator<<(ostream& out, MyInteger myint);
public:
    MyInteger& operator++() {         // 前置 ++：先加再返回（返回引用）
        m_Num++;
        return *this;
    }
    MyInteger operator++(int) {       // 后置 ++：int 是占位参数；返回值（局部对象）
        MyInteger temp = *this;
        m_Num++;
        return temp;
    }
private:
    int m_Num;
};
```

### 赋值运算符重载

C++ 编译器至少给一个类添加 4 个函数：默认构造、默认析构、默认拷贝构造（值拷贝）、**赋值运算符 operator=（值拷贝）**。

浅拷贝问题：如果有属性指向堆区，赋值时也会出现重复释放问题；还要解决赋值自增（`p1 = p1`）与连续赋值：

```cpp
Person& operator=(Person &p) {
    // 编译器提供的是浅拷贝：m_Age = p.m_Age（指向堆区会重复释放）
    if (m_Age != NULL) { delete m_Age; m_Age = NULL; }
    m_Age = new int(*p.m_Age);        // 深拷贝
    return *this;                     // 返回自身，支持 a = b = c 链式
}
```

### 关系运算符重载

让两个自定义类型对象可以进行对比运算：

```cpp
bool operator==(Person &p) {
    if (this->m_Name == p.m_Name && this->m_Age == p.m_Age) return true;
    else return false;
}
// 还可重载 != < > 等等
```

### 函数调用运算符重载（仿函数）

```cpp
class MyAdd {
public:
    int operator()(int num1, int num2) { return num1 + num2; }
};
MyAdd add;
int ret = add(10, 10);   // 由于使用上非常像函数调用，故称为仿函数

// 匿名函数对象
cout << MyAdd()(100, 100) << endl;
```

## 2.8 继承

利用继承减少重复代码。语法：`class 子类 : 继承方式 父类`。

### 继承方式三种

| 继承方式             | 父类 public | 父类 protected | 父类 private |
| ---------------- | --------- | ------------ | ---------- |
| `public` 公共继承    | public    | protected    | 不可访问       |
| `protected` 保护继承 | protected | protected    | 不可访问       |
| `private` 私有继承   | private   | private      | 不可访问       |

> 父类中的私有成员，无论哪种方式子类都访问不到（但确实被继承了，占内存）。

```cpp
class BasePage {
public:
    void header() { cout << "首页、公开课、登录" << endl; }
    void footer() { ... }
};
// 普通实现页面与继承实现页面，减少重复代码
class Java : public BasePage {
public:
    void content() { cout << "Java 学科视频" << endl; }
};
```

### 继承中的对象模型

- 父类中私有成员也被子类继承下去了，只是被编译器隐藏后访问不到；
- 利用开发人员命令提示工具查看对象模型：`cl /d1 reportSingleClassLayoutSon "文件名"`。

### 构造和析构顺序

继承中先调用**父类构造**再调用**子类构造**，析构顺序与之相反（先子后父）。

### 同名成员处理方式

- 子类对象访问子类同名成员：直接访问即可；
- 子类对象访问父类同名成员：需要加作用域 `s.Base::m_A`；
- 当子类与父类出现同名的函数，子类的同名成员（函数）会**隐藏**掉父类中所有同名函数（包括重载版本），需要加作用域访问。

### 同名静态成员处理方式

和上面一致，两种访问方式：

```cpp
Son s;
cout << s.m_A << endl;        // 访问子类
cout << s.Base::m_A << endl;  // 访问父类
cout << Son::Base::m_A << endl;   // 类名方式（静态成员）
```

### 多继承语法

C++ 允许一个类继承多个类。语法：`class 子类 : 继承方式 父类1, 继承方式 父类2 ...`。多继承可能会引发父类中有同名成员出现，需要加作用域区分（实际开发中不建议用多继承）。

### 菱形继承（钻石继承）

两个派生类继承同一个基类，又有某个类同时继承两个派生类——数据会产生**二义性**和**冗余**。解决：**虚继承**。

```cpp
class Animal { public: int m_Age; };
class Sheep : virtual public Animal { };   // virtual 虚继承
class Tuo   : virtual public Animal { };
class SheepTuo : public Sheep, public Tuo { };

SheepTuo st;
st.Sheep::m_Age = 18;
st.Tuo::m_Age = 28;   // 虚继承后共享同一份 m_Age，都变成 28
cout << st.m_Age << endl;  // 不再二义
```

## 2.9 多态

### 多态的基本概念

多态分为两类：

- **静态多态**：函数重载和运算符重载，复用函数名，编译阶段确定（地址早绑定）；
- **动态多态**：派生类和**虚函数**实现运行时多态（地址晚绑定）。

动态多态满足条件：

1. 有继承关系；
2. 子类**重写**父类的虚函数（函数返回值类型、函数名、参数列表完全相同；子类虚函数的 `virtual` 可写可不写）。

动态多态的使用：父类指针或引用指向子类对象。

```cpp
class Animal {
public:
    virtual void speak() { cout << "动物在说话" << endl; }  // virtual 虚函数
};
class Cat : public Animal {
public:
    void speak() { cout << "小猫在说话" << endl; }  // 重写
};
void doSpeak(Animal &animal) { animal.speak(); }   // 地址晚绑定

doSpeak(cat);   // 输出：小猫在说话
```

原理剖析：`vfptr` 虚函数（表）指针，指向虚函数表 `vftable`，表内记录虚函数地址；子类重写会覆盖表中地址；运行时通过表查找真实函数地址。

### 案例1：计算器类

普通写法 vs 多态写法（多态利于扩展）：

```cpp
// 利用多态实现计算器（减法、乘法扩展只需添加新类，不修改原有代码 —— 开闭原则）
class AbstractCalculator {
public:
    virtual int getResult() { return 0; }
    int m_Num1, m_Num2;
};
class AddCalculator : public AbstractCalculator {
public:
    int getResult() { return m_Num1 + m_Num2; }
};
class SubCalculator : public AbstractCalculator {
public:
    int getResult() { return m_Num1 - m_Num2; }
};
class MulCalculator : public AbstractCalculator {
public:
    int getResult() { return m_Num1 * m_Num2; }
};

AbstractCalculator * abc = new AddCalculator;
abc->m_Num1 = 10; abc->m_Num2 = 10;
cout << abc->m_Num1 << "+" << abc->m_Num2 << "=" << abc->getResult() << endl;
delete abc;
```

### 纯虚函数和抽象类

在多态中，通常父类中虚函数的实现是毫无意义的，主要都是调用子类重写的内容，因此可以将虚函数改为**纯虚函数**。

语法：`virtual 返回值类型 函数名 (参数列表) = 0;`

当类中有了纯虚函数，这个类也称为**抽象类**：

- 无法实例化对象；
- 子类必须重写抽象类中的纯虚函数，否则也属于抽象类。

```cpp
class Base {
public:
    virtual void func() = 0;   // 纯虚函数
};
class Son : public Base {
public:
    void func() { cout << "Son func 调用" << endl; }
};
```

### 案例2：制作饮品（抽象类实战）

```cpp
class AbstractDrinking {
public:
    virtual void boil() = 0;        // 烧水
    virtual void brew() = 0;        // 冲泡
    virtual void pourInCup() = 0;   // 倒入杯中
    virtual void putSomething() = 0;// 加入辅料
    void makeDrink() {              // 规定流程
        boil(); brew(); pourInCup(); putSomething();
    }
};
class Coffee : public AbstractDrinking { /* 重写四个纯虚函数 */ };
class Tea : public AbstractDrinking { /* ... */ };
void doWork(AbstractDrinking * abs) {
    abs->makeDrink();
    delete abs;   // 用完记得释放
}
```

### 虚析构和纯虚析构

多态使用时，如果子类中有属性开辟到堆区，那么父类指针在释放时**无法调用到子类的析构代码**。解决：将父类中的析构函数改为**虚析构**或**纯虚析构**。

```cpp
class Animal {
public:
    Animal() { cout << "Animal 构造函数调用！" << endl; }
    // 虚析构
    virtual ~Animal() { cout << "Animal 析构函数调用！" << endl; }
    // 纯虚析构：需要类内声明 + 类外实现
    // virtual ~Animal() = 0;
    virtual void speak() = 0;
};
// Animal::~Animal() { }   // 纯虚析构也需要有实现，因为子类析构时会调用父类析构

class Cat : public Animal {
public:
    Cat(string name) { m_Name = new string(name); }
    ~Cat() { if (m_Name != NULL) { delete m_Name; m_Name = NULL; } }
    string * m_Name;
};

Animal * animal = new Cat("Tom");
animal->speak();
delete animal;   // 父类指针释放时会调用到子类析构
```

> 注意：纯虚析构函数也需要有实现代码，否则子类销毁时父类析构无法调用会崩溃。
> 如果一个类中有了纯虚析构，这个类也属于抽象类，无法实例化对象。

### 案例3：电脑组装

```cpp
// 抽象 CPU、显卡、内存条类（纯虚 work()），组装电脑类组合三个零件的抽象类指针，
// 构造函数传入三个具体零件对象（IntelCpu、IntelVidaoCard、IntelMemory 等），
// work() 中调用三个零件的 work，析构时释放三个零件 —— 多态综合案例。
```

## 2.10 文件操作

程序运行时产生的数据都属于临时数据，程序一旦运行结束都会被释放，通过**文件**可以将数据持久化。C++ 中对文件操作需要包含头文件 `<fstream>`。文件类型分两种：

- 文本文件：文件以文本的 ASCII 码形式存储；
- 二进制文件：文件以文本的二进制形式存储。

操作文件的三大类：

1. `ofstream`：写操作；
2. `ifstream`：读操作；
3. `fstream`：读写操作。

### 文本文件——写文件

```cpp
#include <fstream>
ofstream ofs;
// 打开方式：ios::in 读、ios::out 写、ios::ate 初始位置文件尾、ios::app 追加、
//          ios::trunc 先删再建、ios::binary 二进制方式（可用 | 组合）
ofs.open("test.txt", ios::out);
ofs << "姓名：张三" << endl;   // 与 cout 一样使用 <<
ofs.close();
```

### 文本文件——读文件

```cpp
ifstream ifs;
ifs.open("test.txt", ios::in);
if (!ifs.is_open()) { cout << "文件打开失败" << endl; return; }

// 读数据方式一（字符数组）
char buf[1024] = {0};
while (ifs >> buf) { cout << buf << endl; }
// 方式二
while (ifs.getline(buf, sizeof(buf))) { cout << buf << endl; }
// 方式三
string buffer;
while (getline(ifs, buffer)) { cout << buffer << endl; }
// 方式四：单个字符
char c;
while ((c = ifs.get()) != EOF) { cout << c; }
ifs.close();
```

### 二进制文件——写文件

函数原型：`ostream& write(const char * buffer, int len);`

```cpp
class Person {
public:
    char m_Name[64];   // 用字符数组（string 类可能有指针，直接写会出问题）
    int m_Age;
};
Person p = { "张三", 18 };
ofstream ofs("person.txt", ios::out | ios::binary);
ofs.write((const char *)&p, sizeof(Person));
ofs.close();
```

### 二进制文件——读文件

函数原型：`istream& read(char * buffer, int len);`

```cpp
Person p;
ifstream ifs("person.txt", ios::in | ios::binary);
if (!ifs.is_open()) { cout << "文件打开失败" << endl; return; }
ifs.read((char *)&p, sizeof(Person));
cout << "姓名：" << p.m_Name << " 年龄：" << p.m_Age << endl;
ifs.close();
```

## 2.11 案例：职工管理系统

阶段二综合案例（面向对象 + 多态 + 文件持久化），框架如下：

```cpp
// worker.h —— 职工抽象类
class Worker {
public:
    virtual void showInfo() = 0;      // 显示个人信息
    virtual string getDeptName() = 0; // 获取岗位名称
    int m_Id;        // 职工编号
    string m_Name;   // 职工姓名
    int m_DeptId;    // 部门编号：1普通员工 2经理 3老板
};
// employee.h 普通员工、manager.h 经理、boss.h 老板，分别重写 showInfo 与 getDeptName

// workerManager.h —— 职工管理类
class WorkerManager {
public:
    WorkerManager();                      // 构造函数
    void Show_Menu();                     // 展示菜单
    void ExitSystem();                    // 退出系统
    int  m_EmpNum;                        // 记录职工人数
    Worker ** m_EmpArray;                 // 职工数组指针（二级指针）
    void Add_Emp();                       // 添加职工
    void Save();                          // 保存到文件
    bool m_FileIsEmpty;                   // 标志文件是否为空
    int  get_EmpNum();                    // 统计文件中人数
    void Init_Emp();                      // 初始化职工（从文件读取）
    void Show_Emp();                      // 显示职工
    void Del_Emp();                       // 删除职工
    int  IsExist(int id);                 // 按职工编号判断是否存在
    void Mod_Emp();                       // 修改职工
    void Find_Emp();                      // 查找职工
    void Sort_Emp();                      // 排序（升序/降序）
    void Clean_File();                    // 清空文件
    ~WorkerManager();                     // 析构函数
};
```

要点：

- 利用多态，`Worker**` 数组存放不同的职工对象；
- 添加职工：堆区 `new` 出 `Employee / Manager / Boss`，按人数开辟 `Worker**`；
- 文件交互：`Save()` 写文件；构造函数中读文件判断 `m_FileIsEmpty`，并 `Init_Emp()` 初始化数组；
- 删除、修改、查找、排序、清空全部围绕 `IsExist(id)` 与数组下标搬移实现。

---

# 阶段三：C++ 提高编程

> 本阶段主要内容：模板、STL（容器、算法、迭代器）。

## 3.1 模板

C++ 提供两种模板机制：**函数模板**和**类模板**。

### 函数模板基本语法

建立一个通用函数，函数返回值类型和形参类型可以不具体制定，用一个**虚拟的类型**来代表。

```cpp
// 声明一个模板，告诉编译器后面代码中紧跟着的 T 不要报错，T 是一个通用数据类型
template<typename T>   // 或 template<class T>
void mySwap(T &a, T &b) {
    T temp = a; a = b; b = temp;
}

// 两种使用方式：
int a = 10, b = 20;
mySwap(a, b);              // 1. 自动类型推导（必须推导出一致的 T）
mySwap<int>(a, b);         // 2. 显示指定类型
```

### 函数模板与普通函数的区别

1. 普通函数调用时可以发生**自动类型转换**（隐式类型转换）；函数模板用自动类型推导时**不会发生隐式类型转换**；
2. 显示指定类型时可以发生隐式类型转换。

### 普通函数与函数模板的调用规则

1. 如果函数模板和普通函数都可以实现，优先调用普通函数；
2. 可以通过空模板实参列表强制调用函数模板 `mySwap<>(a, b);`；
3. 函数模板可以发生重载；
4. 如果函数模板可以产生更好的匹配，优先调用函数模板。

### 函数模板的局限性

```cpp
// T 无法通用所有类型（例如自定义数据类型、T a > b 不可比较等），提供具体化模板解决
template<> bool myCompare(Person &p1, Person &p2) {   // 具体化：template<> 开头
    return p1.m_Name == p2.m_Name && p1.m_Age == p2.m_Age;
}
```

### 案例：模板实现通用数组排序

```cpp
template<class T>
void mySort(T arr[], int len) { /* 选择排序 */ }
// 输出函数模板 printArray，测试 int、char、Person（具体化）
```

### 类模板基本语法

```cpp
template<class NameType, class AgeType>
class Person {
public:
    NameType m_Name;
    AgeType  m_Age;
    Person(NameType name, AgeType age) {
        this->m_Name = name;
        this->m_Age = age;
    }
    void showPerson() { cout << m_Name << " " << m_Age << endl; }
};
Person<string, int> p("孙悟空", 999);   // 类模板使用时，不可以用自动类型推导，必须显示指定类型
```

### 类模板与函数模板区别

1. 类模板没有自动类型推导的使用方式；
2. 类模板在模板参数列表中可以有默认参数：`template<class NameType, class AgeType = int>`。

### 类模板中成员函数创建时机

- 普通类中的成员函数一开始就可以创建；
- 类模板中的成员函数并不是一开始就创建的，而是在模板被调用时再生成。

### 类模板对象做函数参数

```cpp
template<class T1, class T2>
class Person { ... };

// 1. 指定传入类型（最常用）
void printPerson1(Person<string, int> &p) { ... }
// 2. 参数模板化
template<class T1, class T2>
void printPerson2(Person<T1, T2> &p) {
    p.showPerson();
    cout << "T1 类型为：" << typeid(T1).name() << endl;
}
// 3. 整个类模板化
template<class T>
void printPerson3(T &p) { ... }
```

### 类模板与继承

```cpp
template<class T>
class Base { T m; };
// 当子类继承的父类是一个类模板时，必须要给父类指定类型
class Son : public Base<int> { };
// 如果想灵活指定父类中的 T 类型，子类也需变为类模板
template<class T1, class T2>
class Son2 : public Base<T2> { T1 obj; };
```

### 类模板成员函数类外实现

```cpp
template<class T1, class T2>
class Person {
public:
    Person(T1 name, T2 age);
    void showPerson();
    T1 m_Name; T2 m_Age;
};
template<class T1, class T2>           // 类外实现仍要加模板参数列表
Person<T1, T2>::Person(T1 name, T2 age) { this->m_Name = name; this->m_Age = age; }
template<class T1, class T2>
void Person<T1, T2>::showPerson() { ... }
```

### 类模板分文件编写

问题：类模板中成员函数创建时机是在调用阶段，导致分文件编写时链接不到。
解决方式 1：直接包含 `.cpp` 源文件；解决方式 2：将声明和实现写到同一个文件中，并更改后缀名为 `.hpp`（hpp：约定的名称，不代表官方）。

### 类模板与友元

```cpp
// 全局函数类内实现：直接在类内声明友元即可
template<class T1, class T2>
class Person {
    friend void printPerson(Person<T1, T2> &p) {
        cout << p.m_Name << p.m_Age << endl;
    }
};
// 全局函数类外实现：需要提前让编译器知道全局函数的存在（先声明模板、前置声明函数、再定义类）
template<class T1, class T2> class Person;
template<class T1, class T2>
void printPerson2(Person<T1, T2> &p) { cout << "..." << endl; }
template<class T1, class T2>
class Person {
    friend void printPerson2<>(Person<T1, T2> &p);
};
```

### 类模板案例：实现通用数组类

```cpp
// MyArray<T>：容量 m_Capacity、大小 m_Size、堆区数组指针 m_Address
// 有参构造 / 拷贝构造（深拷贝）/ operator=（深拷贝 + 防自赋值）
// 尾插 pushBack、尾删 popBack、下标访问 operator[]（返回引用可做左值）、
// 容量 getCapacity、大小 getSize、析构 delete[] m_Address
```

## 3.2 STL 总览

STL（Standard Template Library，标准模板库）大体分为六大组件：

| 组件      | 说明                                          |
| ------- | ------------------------------------------- |
| **容器**  | 各种数据结构，如 vector、list、deque、set、map 等，用来存放数据 |
| **算法**  | 常用的各种算法，如 sort、find、copy、for_each           |
| **迭代器** | 扮演容器与算法之间的胶合剂，每个容器有自己专属的迭代器                 |
| 仿函数     | 行为类似函数，可作为算法的某种策略                           |
| 适配器     | 用来修饰容器或仿函数或迭代器接口的东西                         |
| 空间配置器   | 负责空间的配置与管理                                  |

STL 的容器、算法、迭代器的设计遵循“设计容器时不知道用户放什么类型”的需求，全部采用模板方式实现。

迭代器种类：**输入迭代器、输出迭代器、前向迭代器、双向迭代器、随机访问迭代器**（常用容器中，vector/deque 随机访问，list/set/map 双向，stack/queue 不支持迭代器）。

容器使用时提前包含对应头文件；迭代器写法：`容器<类型>::iterator it = v.begin();`，`begin()` 返回第一个元素位置，`end()` 返回最后一个元素的**下一个**位置；`*it` 解引用，`it++` 移动。

## 3.3 vector 容器

本质：**动态数组**（单端数组），可以动态扩展——并不是在原空间之后续接新空间，而是找更大的内存空间，然后将原数据拷贝到新空间，释放原空间。

### 构造函数

```cpp
vector<int> v1;                            // 默认构造（无参）
vector<int> v2(v1.begin(), v1.end());      // 通过区间方式构造
vector<int> v3(10, 100);                   // n 个 elem 方式
vector<int> v4(v3);                        // 拷贝构造
```

### 赋值与容量操作

```cpp
v2 = v1;                       // operator= 赋值
v2.assign(v1.begin(), v1.end());// assign 区间
v3.assign(10, 100);            // n 个 elem

v.empty();      // 判断是否为空
v.capacity();   // 容量
v.size();       // 元素个数
v.resize(n);    // 重新指定长度（变短截断，变长默认补 0 / 可指定填充值）
```

### 插入和删除

```cpp
v.push_back(elem);       // 尾插
v.pop_back();            // 尾删
v.insert(pos, elem);     // pos 迭代器位置插入
v.insert(pos, n, elem);  // 插 n 个
v.erase(pos);            // 删除 pos 位置的元素，返回下一数据位置
v.erase(begin, end);     // 删除区间
v.clear();               // 清空
```

### 数据存取与互换容器

```cpp
v.at(i);  v[i];   // 存取（at 越界抛 out_of_range 异常，[] 越界不做判断）
v.front(); v.back();   // 首尾元素
v1.swap(v2);     // 交换两个容器元素（巧用 swap 收缩内存：
                 //   vector<int>(v).swap(v)  用匿名对象与 v 交换，收缩容量）
v1 = v2;         // 赋值交换
```

### vector 存放自定义数据类型与容器嵌套容器

```cpp
// 存放 Person 对象（或 Person 指针）
vector<Person> v; v.push_back(p1);
// 嵌套容器（类似二维数组）
vector<vector<int>> v;
vector<int> v1; ... v.push_back(v1);
for (vector<vector<int>>::iterator it = v.begin(); it != v.end(); it++) {
    for (vector<int>::iterator vit = (*it).begin(); vit != (*it).end(); vit++)
        cout << *vit << " ";
    cout << endl;
}
```

### vector 案例：分数排名

```cpp
// 5 名选手 vector<Person>，10 个评委打分 vector<int>，
// remove 最高分最低分（sort 排序后 pop_front 思路或 erase），求平均分并打印。
```

## 3.4 deque 容器

双端数组，可以对头端进行插入删除操作。**迭代器支持随机访问**（内部有中控器维护多段连续空间）。

- 头部操作：`push_back` / `push_front`、`pop_back` / `pop_front`；
- 与 vector 区别：vector 对头部插入删除效率低，数据量越大效率越低；deque 相对而言对头部的插入删除速度会比 vector 快；deque 访问元素时的速度会比 vector 慢。

```cpp
deque<int> d1;                        // 默认构造
deque<int> d2(d1.begin(), d1.end());
deque<int> d3(10, 100);
deque<int> d4(d3);

d = d1; d.assign(begin, end); d.assign(n, elem);  // 赋值
d.size(); d.resize(n); d.empty();                 // 大小操作（没有 capacity）
d.at(i); d[i]; d.front(); d.back();               // 存取
d.insert(pos, elem); ...; d.erase(pos); d.clear();// 插入删除
sort(d.begin(), d.end());      // deque 没有内置 sort，用全局算法（支持随机访问迭代器）
```

案例：评委打分（5 名选手 10 个评委，deque 存分数，sort 后去掉最高最低求平均）。

## 3.5 stack 与 queue

### stack 栈容器

先进后出（FILO），不允许遍历（栈中只有栈顶的元素可以被外界使用）。

```cpp
stack<int> s;                  // 默认构造 / 拷贝构造
s = st;                        // 赋值
s.push(elem); s.pop();         // 入栈（向栈顶添加）、出栈（从栈顶移除）
s.top();                       // 返回栈顶元素
s.empty(); s.size();           // 判空、大小
```

### queue 队列容器

先进先出（FIFO），只有队头和队尾可以被外界使用，不允许遍历。

```cpp
queue<int> q;
q.push(elem); q.pop();   // 入队（队尾）、出队（队头）
q.back(); q.front();     // 返回队尾、队头元素
q.empty(); q.size();
```

## 3.6 list 容器

功能：将数据进行链式存储，**双向循环链表**（STL 中的链表是一个双向循环链表）。

- 采用动态存储分配，不会造成内存浪费和溢出；
- 链表执行插入和删除操作十分方便，修改指针即可，不需要移动大量元素；
- 链表灵活，但空间（指针域）和时间（遍历）额外耗费较大；
- **不支持随机访问**（迭代器是双向迭代器），不支持 `at` 和 `[]`。

```cpp
list<int> L1;                        // 构造：默认 / 区间 / n 个 elem / 拷贝
L.push_back(elem); L.pop_back();     // 尾插尾删
L.push_front(elem); L.pop_front();   // 头插头删
L.insert(pos, elem);                 // 迭代器位置插入
L.erase(pos); L.remove(elem);        // 删除迭代器位置 / 删除所有与 elem 匹配的元素
L.clear();
L.front(); L.back();                 // 数据存取（首尾）
L.reverse();                         // 反转
L.sort();                            // 排序（成员函数！list 不支持随机访问迭代器，
                                     //  全局 sort 用不了；自定义排序 L.sort(myCompare)）
L = L1; L.assign(...); L.swap(L2); L.resize(n);
```

案例：自定义数据类型排序（按年龄升序，年龄相同按身高降序）：

```cpp
bool myCompare(Person &p1, Person &p2) {
    if (p1.m_Age == p2.m_Age) return p1.m_Height > p2.m_Height;
    return p1.m_Age < p2.m_Age;
}
L.sort(myCompare);
```

## 3.7 set / multiset

所有元素都会在插入时自动被排序（关联式容器，底层红黑树）。`set` 不允许容器中有重复元素，`multiset` 允许。

```cpp
set<int> s1;                    // 默认构造 / 拷贝构造（赋值 s2 = s1）
s1.insert(elem);                // 插入（set 插入相同值：插入失败，返回 pair<iterator,bool>）
s1.erase(elem); s1.clear();
s1.find(key);                   // 查找，返回迭代器，不存在返回 end()
s1.count(key);                  // 统计（set 只能 0 或 1）
s1.size(); s1.empty(); s1.swap(s2);

// 大小：
pair<set<int>::iterator, bool> ret = s.insert(10);
if (ret.second) cout << "第一次插入成功" << endl; else cout << "插入失败" << endl;
// multiset 的 insert 会返回迭代器，不需要检测

// 排序：从大到小，利用仿函数改变排序规则
class MyCompare {
public:
    bool operator()(int v1, int v2) const { return v1 > v2; }
};
set<int, MyCompare> s2;
// 存自定义数据类型必须指定排序规则（否则插入失败）：
class Person; 
set<Person, comparePerson> s;   // comparePerson::operator()(const Person&, const Person&) 按年龄比较
```

## 3.8 map / multimap

map 中所有元素都是 **pair**（对组），第一个元素为 key（索引），第二个元素为 value。所有元素根据键自动排序。本质：关联式容器，底层红黑树。`map` 不允许重复 key，`multimap` 允许。

```cpp
map<int, int> m;                        // 构造：默认 / 拷贝（赋值 m = m1）
m.insert(pair<int, int>(1, 10));        // 插入方式 1
m.insert(make_pair(2, 20));             // 插入方式 2（推荐）
m.insert(map<int,int>::value_type(3, 30));
m[4] = 40;                              // 插入方式 4（不建议用 [] 插入，但可利用 [] 访问）
m.erase(pos); m.erase(key); m.clear();
m.find(key); m.count(key);
m.size(); m.empty(); m.swap(m2);

// pair 对组
pair<string, int> p("Tom", 18);
cout << p.first << p.second << endl;    // 访问两个数据
make_pair(...);

// map 大小/排序同 set：利用仿函数
class MyCompare { public:
    bool operator()(int v1, int v2) const { return v1 > v2; }
};
map<int, int, MyCompare> m2;
```

> 使用 [] 访问一个不存在的 key 会插入 value=0 的元素——注意副作用。

## 3.9 函数对象与谓词

### 函数对象（仿函数）

重载函数调用操作符的类，其对象常称为函数对象；函数对象使用重载的 `()` 时行为类似函数调用，也叫**仿函数**。本质：函数对象是一个**类**，不是一个函数。

特点：

- 函数对象在使用时，可以像普通函数那样调用，可以有参数、返回值；
- 函数对象超出普通函数的概念，可以有自己的状态（记录内部成员）；
- 函数对象可以作为参数传递。

```cpp
class MyAdd {
public:
    int operator()(int v1, int v2) { return v1 + v2; }
};
class MyPrint {
public:
    void operator()(string test) { count++; cout << test << endl; }
    int count = 0;   // 内部状态
};
```

### 谓词

- 返回 `bool` 类型的仿函数称为**谓词**；
- 如果 `operator()` 接受**一个**参数，叫做一元谓词；接受**两个**参数叫做二元谓词。

```cpp
class GreaterFive {   // 一元谓词
public:
    bool operator()(int val) { return val > 5; }
};
vector<int>::iterator it = find_if(v.begin(), v.end(), GreaterFive());

class MyCompare {     // 二元谓词
public:
    bool operator()(int v1, int v2) { return v1 > v2; }
};
sort(v.begin(), v.end(), MyCompare());   // 改变排序策略为从大到小
```

### 内建函数对象

STL 内建了一些函数对象，需要引入头文件 `<functional>`。分为三类：算术仿函数、关系仿函数、逻辑仿函数。

```cpp
// 算术：plus / minus / multiplies / divides / modulus / negate（一元取反）
negate<int> n; cout << n(50) << endl;        // -50
plus<int> p; cout << p(10, 10) << endl;      // 20

// 关系：equal_to / not_equal_to / greater / greater_equal / less / less_equal
// 用 greater<int>() 实现降序：
sort(v.begin(), v.end(), greater<int>());

// 逻辑：logical_and / logical_or / logical_not
vector<bool> v2;
transform(v.begin(), v.end(), v2.begin(), logical_not<bool>());  // 取反搬运
```

## 3.10 常用算法

需要引入头文件：算法主要在 `<algorithm>`（是所有 STL 头文件中最大的一个），`<functional>`（模板类与函数模板），`<numeric>`（体积小，只包括几个在序列上面进行简单数学运算的模板函数）。

### 常用遍历算法

```cpp
for_each(begin, end, func);   // 遍历（func 可为普通函数、仿函数；仿函数可返回记录状态）
transform(b1, e1, destBegin, func);              // 搬运到另一容器（目标容器需提前开辟空间）
transform(b1, e1, b2, destBegin, func);          // 两容器运算后搬运
```

### 常用查找算法

```cpp
find(b, e, value);        // 查找元素，返回迭代器，找不到返回 end()
find_if(b, e, pred);      // 按条件查找（谓词）
adjacent_find(b, e);      // 查找相邻重复元素，返回第一个位置
binary_search(b, e, val); // 二分查找（必须有序！返回 bool）
count(b, e, val);         // 统计元素个数
count_if(b, e, pred);     // 按条件统计
```

### 常用排序算法

```cpp
sort(b, e, pred);   // 排序（默认升序；可传仿函数改变规则）
random_shuffle(b, e); // 洗牌（指定范围随机调整次序；用前需加随机数种子 srand(time(NULL))）
merge(b1, e1, b2, e2, dest);  // 合并两个有序序列到目标容器（目标容器提前开空间）
reverse(b, e);      // 反转
```

### 常用拷贝和替换算法

```cpp
copy(b, e, dest);            // 拷贝
replace(b, e, old, new);     // 将区间内旧元素替换为新元素
replace_if(b, e, pred, new); // 按条件替换
swap(a, b);                  // 互换两个同类型容器
```

### 常用算术生成算法（头文件 numeric）

```cpp
accumulate(b, e, val);       // 计算区间元素累计总和（val 是起始累加值）
fill(b, e, val);             // 填充
```

### 常用集合算法（求交集并集差集，容器必须有序）

```cpp
set_intersection(b1, e1, b2, e2, dest);   // 交集（目标空间取两个容器的较小值）
set_union(b1, e1, b2, e2, dest);          // 并集（目标空间 = 两个容器大小之和）
set_difference(b1, e1, b2, e2, dest);     // 差集（在 v1 中 v2 没有的）
// 返回值都是目标容器最后一个元素的迭代器
```

## 3.11 案例：机房预约系统

阶段三综合案例，运用面向对象（封装、继承、多态）与 STL 容器/文件操作：

**三种身份**：学生代表（申请预约）、教师（审核预约）、管理员（添加账号、清空预约）。

**核心设计**：

```cpp
// 身份抽象基类
class Identity {
public:
    virtual void operMenu() = 0;   // 操作菜单（纯虚函数）
    string m_Name;
    string m_Pwd;
};
// Student、Teacher、Manager 继承 Identity 并重写 operMenu

// 订单类 OrderFile：用 map<int, map<int, string>> 存储预约记录
// m_Size 记录条数，读取预约文件初始化，更新预约文件重写
class OrderFile {
public:
    OrderFile();
    void updateOrder();
    map<int, map<string, string>> m_orderData;  // 记录容器
    int m_Size;
};

// 主要功能：
// - Manager：addAccount（添加学生/教师账号）、showComputer（显示机房信息）、clearFile（清空预约）
// - Student：applyOrder（申请预约：选机房容量与日期时段）、showMyOrder、showAllOrder、cancelOrder
// - Teacher：showAllOrder、validOrder（审核预约，更新订单状态并写回文件）
// - 全局函数 loginMenu / Login（多态登录：根据角色 new 对应身份返回 Identity*）
// - 预约信息去重判断：checkRepeat（日期 + 时段 + 教室号 对比已有记录）
```

---

# 附：课程其他要点速查

| 知识点     | 关键结论                                  |
| ------- | ------------------------------------- |
| 封装      | `class` 默认 private，`struct` 默认 public |
| 拷贝构造    | `const ClassName &` 参数；浅拷贝需自己实现深拷贝    |
| 静态成员    | 类内声明类外初始化；静态成员函数只能访问静态成员              |
| 多态      | 父类指针/引用 + 虚函数；析构记得 virtual            |
| 抽象类     | 有纯虚函数的类，不能实例化                         |
| 菱形继承    | `virtual` 虚继承解决二义性与冗余                 |
| 迭代器     | `begin()` 首元素，`end()` 尾后；`*it` 解引用    |
| list 排序 | 用成员函数 `L.sort()`，全局 sort 不适用          |
| set/map | 插入自动排序（红黑树）；自定义类型必须指定仿函数排序规则          |
| 二分查找    | `binary_search` 要求容器必须有序              |
| 类模板分文件  | 写成 `.hpp` 或直接 include cpp             |

> 建议学习节奏：先完成阶段一三大基础（数组、函数、指针），再啃核心编程的对象模型，最后以三个综合项目（通讯录 → 职工管理 → 机房预约）串联检验。配套练习：黑马每个阶段的项目实战代码建议独立重写一遍。

---

# 附录一：常用函数 / 语法速查表

## 输入输出

| 写法                                       | 说明                      |
| ---------------------------------------- | ----------------------- |
| `cout << x << endl;`                     | 输出 + 换行                 |
| `cout << fixed << setprecision(2) << f;` | 保留 2 位小数（需 `<iomanip>`） |
| `cin >> a;`                              | 输入（遇空格/回车分隔）            |
| `getline(cin, s);`                       | 读一整行字符串（含空格）            |
| `cin.ignore(); cin.get();`               | 清除缓冲区残留字符               |

## 数据类型

| 类型                   | 大小         | 说明                     |
| -------------------- | ---------- | ---------------------- |
| `short`              | 2 字节       | 短整型                    |
| `int`                | 4 字节       | 整型                     |
| `long` / `long long` | 4/8 / 8 字节 | 长整型                    |
| `float` / `double`   | 4 / 8 字节   | 有效数字 7 / 15~16 位       |
| `char`               | 1 字节       | `'a'=97，'A'=65，'0'=48` |
| `bool`               | 1 字节       | true=1 / false=0       |

## string 常用操作

| 写法                             | 说明                           |
| ------------------------------ | ---------------------------- |
| `s.length()` / `s.size()`      | 求长度                          |
| `s.substr(pos, len)`           | 截取子串                         |
| `s.find("abc")`                | 查找，返回下标，找不到返回 `string::npos` |
| `s += "xyz"` / `s.append(...)` | 拼接                           |
| `s1.compare(s2)` / `s1 == s2`  | 比较                           |
| `s[i]` / `s.at(i)`             | 取字符                          |
| `stoi(s)`, `to_string(n)`      | 字符串↔数字（C++11）                |
| `s.replace(pos, len, str)`     | 替换                           |

## vector 常用操作速查

| 写法                                            | 说明                              |
| --------------------------------------------- | ------------------------------- |
| `v.push_back(x)`                              | 尾插                              |
| `v.pop_back()`                                | 尾删                              |
| `v.insert(v.begin()+i, x)`                    | 位置插入                            |
| `v.erase(v.begin()+i)`                        | 删除指定位置                          |
| `v.size()` / `v.capacity()` / `v.empty()`     | 大小 / 容量 / 判空                    |
| `v.front()` / `v.back()`                      | 首元素 / 尾元素                       |
| `v.at(i)` / `v[i]`                            | 访问（at 会检查越界）                    |
| `v.clear()` / `v.resize(n)` / `v.assign(...)` | 清空 / 重设长度 / 赋值                  |
| `v1.swap(v2)`                                 | 交换（`vector<T>(v).swap(v)` 收缩内存） |
| `vector<int> v(n, val)`                       | n 个 val 构造                      |

## 其他容器速查

| 容器      | 头文件         | 核心操作                                                           | 特点                     |
| ------- | ----------- | -------------------------------------------------------------- | ---------------------- |
| `deque` | `<deque>`   | `push_front/push_back/pop_front/pop_back`、`at/[]`、`front/back` | 双端数组，支持随机访问            |
| `stack` | `<stack>`   | `push/pop/top/empty/size`                                      | 先进后出，不可遍历              |
| `queue` | `<queue>`   | `push/pop/front/back/empty/size`                               | 先进先出，不可遍历              |
| `list`  | `<list>`    | `push_front/back、insert、erase、remove、reverse、sort`             | 双向循环链表，不可随机访问          |
| `set`   | `<set>`     | `insert/erase/find/count/size`                                 | 自动排序、不重复（multiset 可重复） |
| `map`   | `<map>`     | `insert(pair/make_pair)、m[key]、find/count/erase`               | key→value 对组、按 key 排序  |
| `pair`  | `<utility>` | `p.first / p.second`、`make_pair(a,b)`                          | 对组                     |

## 迭代器 / 遍历三件套

```cpp
for (vector<int>::iterator it = v.begin(); it != v.end(); it++) cout << *it << " ";
for (auto &elem : v) cout << elem << " ";      // 范围 for（C++11）
for_each(v.begin(), v.end(), printFunc);       // STL 算法遍历
```

## 常用算法速查（`<algorithm>` / `<numeric>`）

| 算法                                                    | 作用                             |
| ----------------------------------------------------- | ------------------------------ |
| `sort(b, e, pred)`                                    | 排序（默认升序，传 `greater<int>()` 降序） |
| `find(b, e, val)` / `find_if(b, e, pred)`             | 查找元素 / 按条件查找                   |
| `binary_search(b, e, val)`                            | 二分查找（必须有序，返回 bool）             |
| `count(b, e, val)` / `count_if(b, e, pred)`           | 统计个数                           |
| `for_each(b, e, f)` / `transform(b, e, dest, f)`      | 遍历 / 搬运变换                      |
| `copy(b, e, dest)` / `replace(b, e, old, new)`        | 拷贝 / 替换                        |
| `replace_if(b, e, pred, new)`                         | 按条件替换                          |
| `reverse(b, e)` / `random_shuffle(b, e)`              | 反转 / 洗牌                        |
| `merge(b1,e1,b2,e2,dest)`                             | 合并两个有序序列                       |
| `accumulate(b, e, init)`                              | 累加求和（`<numeric>`）              |
| `fill(b, e, val)`                                     | 填充                             |
| `max(a,b)` / `min(a,b)` / `swap(a,b)`                 | 最值 / 交换                        |
| `set_intersection/union/difference(b1,e1,b2,e2,dest)` | 交集 / 并集 / 差集（需有序）              |
| `max_element(b,e)` / `min_element(b,e)`               | 最大/最小元素迭代器                     |

## 内建函数对象速查（`<functional>`）

| 类别  | 对象                                                               |
| --- | ---------------------------------------------------------------- |
| 算术  | `plus<T> minus<T> multiplies<T> divides<T> modulus<T> negate<T>` |
| 关系  | `equal_to not_equal_to greater greater_equal less less_equal`    |
| 逻辑  | `logical_and logical_or logical_not`                             |

## 面向对象速查

| 场景      | 关键写法                                                                       |
| ------- | -------------------------------------------------------------------------- |
| 构造 / 析构 | `类名(){}` / `~类名(){}`                                                       |
| 初始化列表   | `Person(int a) : m_A(a) {}`                                                |
| 深拷贝     | `Person(const Person &p){ m_p = new int(*p.m_p); }`                        |
| 静态成员    | 类内 `static int m_A;` 类外 `int X::m_A = 0;`                                  |
| this 链式 | 返回 `*this`（函数返回类型写引用）                                                      |
| 友元      | `friend void func(...);` / `friend class B;`                               |
| 运算符重载   | `Person operator+(Person &p){}` / `ostream& operator<<(ostream&, Person&)` |
| 继承      | `class Son : public Base {}`                                               |
| 多态      | 父类 `virtual void f() = 0;`（纯虚→抽象类）                                         |
| 虚析构     | `virtual ~Base(){}`                                                        |
| 菱形继承    | `class B : virtual public A {}`                                            |
| 仿函数     | 类内重载 `operator()`                                                          |
| 函数模板    | `template<class T> void f(T a){}`，调用 `f<int>(a)`                           |
| 类模板     | `template<class T1, class T2> class P {}`，用必须显式指定类型                        |

## 文件操作速查（`<fstream>`）

| 写法                                                                                            | 说明                                     |
| --------------------------------------------------------------------------------------------- | -------------------------------------- |
| `ofstream ofs("a.txt", ios::out);`                                                            | 打开写（追加用 `ios::app`，二进制加 `ios::binary`） |
| `ofs << "文本" << endl;`                                                                        | 写文本                                    |
| `ofs.write((const char*)&p, sizeof(p));`                                                      | 写二进制                                   |
| `ifstream ifs("a.txt", ios::in);`                                                             | 打开读                                    |
| `ifs.is_open()`                                                                               | 判断是否打开成功                               |
| `while (ifs >> buf)` / `while (ifs.getline(buf, sizeof(buf)))` / `while (getline(ifs, line))` | 三种读文本方式                                |
| `ifs.read((char*)&p, sizeof(p));`                                                             | 读二进制                                   |
| `ofs.close();` / `ifs.close();`                                                               | 关闭文件                                   |

# 附录二：常见错误与坑点速查

| 错误现象                | 原因 / 解决                               |
| ------------------- | ------------------------------------- |
| 程序一闪而过              | 末尾加 `system("pause");` 或 `cin.get();` |
| 返回局部变量地址崩溃          | 栈区内存被释放；返回堆区或静态变量                     |
| 堆区内存重复释放崩溃          | 浅拷贝；自己写拷贝构造 / operator= 深拷贝           |
| 父类指针 delete 子类不析构   | 父类析构加 `virtual`                       |
| `switch` 穿透         | 每个 `case` 末尾加 `break`                 |
| `Person p1();` 没调构造 | 编译器认为是函数声明，去掉括号                       |
| 二分查找结果错误            | `binary_search` 前容器必须有序               |
| list 用全局 sort 编译报错  | list 迭代器是双向的，用成员函数 `L.sort()`         |
| set/map 插入自定义类型失败   | 提供排序仿函数：`set<T, cmp>`                 |
| 运算符重载 `<<` 编译不过     | `<<` 只能全局函数重载，且类要设 `friend`           |
| 中文乱码                | 统一编码（VS：文件→高级保存选项→UTF-8 带 BOM）        |
| 多文件变量未定义            | 头文件加 `#pragma once`，声明与定义分离           |
