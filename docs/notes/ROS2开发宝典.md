# ROS2 开发宝典（参考鱼香 ROS《动手学 ROS2》系列课程）

> 本宝典按照鱼香 ROS（fishros）《动手学 ROS2》课程的完整章节组织：
> **生态认知 → 环境搭建 → ROS2 基础 → 机器人底盘 → 从零造机器人 → 仿真 → 导航 → 机械臂 → 视觉与深度学习 → MicroROS 进阶**。
> 全部代码示例以 ROS2 Humble（Ubuntu 22.04）为准，rclpy（Python）与 rclcpp（C++）双版本对照。

---

# 目录

- [第 0 章 课程与生态总览](#第-0-章-课程与生态总览)
- [第 1 章 ROS2 是什么：概念与应用](#第-1-章-ros2-是什么概念与应用)
- [第 2 章 环境搭建](#第-2-章-环境搭建)
- [第 3 章 认识 ROS2（架构、工作空间、节点、工具）](#第-3-章-认识-ros2)
- [第 4 章 ROS2 基础：节点、话题、服务、动作、参数、Launch](#第-4-章-ros2-基础)
- [第 5 章 机器人底盘控制（USB、单片机、动手造轮子）](#第-5-章-机器人底盘控制)
- [第 6 章 从零构建机器人（URDF、xacro、TF2）](#第-6-章-从零构建机器人)
- [第 7 章 Gazebo 仿真](#第-7-章-gazebo-仿真)
- [第 8 章 SLAM 与 Nav2 自主导航](#第-8-章-slam-与-nav2-自主导航)
- [第 9 章 机械臂与 MoveIt2](#第-9-章-机械臂与-moveit2)
- [第 10 章 视觉与深度学习](#第-10-章-视觉与深度学习)
- [第 11 章 MicroROS 与机器人进化之路](#第-11-章-microros-与机器人进化之路)
- [附录 A：ROS2 常用命令速查表](#附录-a-ros2-常用命令速查表)
- [附录 B：常用消息类型 / 接口速查表](#附录-b-常用消息类型--接口速查表)
- [附录 C：常见报错与坑点速查表](#附录-c-常见报错与坑点速查表)

---

# 第 0 章 课程与生态总览

- 课程主线：一台小车（Probot / 小鱼打造的机器人）从 0 到 1 实现**建图、导航、遥控、机械臂、视觉**的完整过程。
- 学习路径建议：
  1. Linux 基础（Ubuntu 常用命令）；
  2. C++/Python 任选其一作为主语言（建议 Python 快速上手，C++ 深入工程）；
  3. ROS2 基础概念与编程；
  4. 机器人建模（URDF/xacro）+ TF2 坐标变换；
  5. Gazebo 仿真；
  6. SLAM 与 Nav2 导航；
  7. MoveIt2 机械臂；
  8. 视觉与深度学习；
  9. MicroROS 嵌入式。
- 一句话理解 ROS2：**ROS2 不是操作系统，而是"机器人中间件"**——它提供节点通信、消息定义、仿真、导航等标准化框架，让开发者不必重复造轮子。

# 第 1 章 ROS2 是什么：概念与应用

## 1.1 机器人发展史与 ROS 的由来

- 机器人发展阶段：程序控制 → 工业机器人 → 智能机器人；典型事件：Unimation、斯坦福 Cart、ASIMO、波士顿动力、扫地机器人等。
- ROS（Robot Operating System）诞生背景：2007 年 Willow Garage 与斯坦福，为解决机器人软件**复用**问题（每种机器人、每个实验室都在重复写驱动、通信代码）。
- ROS 不是传统意义的操作系统，而是运行在 Ubuntu 之上的**软件框架/中间件**。

## 1.2 ROS1 与 ROS2 的对比（必考重点）

| 维度        | ROS1                   | ROS2                                              |
| --------- | ---------------------- | ------------------------------------------------- |
| 平台        | 仅 Linux                | Linux / Windows / macOS / RTOS                    |
| 语言        | C++03 / Python2        | C++11+ / Python3                                  |
| 通信机制      | Master（主节点中心化）         | DDS（去中心化，自动发现）                                    |
| 实时性       | 弱                      | 强（支持实时嵌入式 MicroROS）                               |
| 稳定性       | Master 挂掉全系统崩溃         | 无单点故障                                             |
| 版本        | 最后版本 Noetic（2025 停止维护） | Foxy → Humble → Iron → Jazzy（Humble 为 LTS）        |
| 构建工具      | catkin                 | colcon（ament）                                     |
| ROS 版本号规则 |                        | 发行版按字母顺序命名， turtle → boxturtle ... → humble（H 开头） |

## 1.3 ROS2 生态与应用

- 发行版时间线：Ardent → Bouncy → Crystal → Dashing → Eloquent → Foxy → Galactic → Humble → Iron → Jazzy。
- 应用场景：自动驾驶（Autoware）、扫地机器人、无人机（PX4）、机械臂（MoveIt2）、四足机器人（宇树）、农业/巡检机器人等。
- 学习生态的关键：**功能包（package）是 ROS2 软件的基本单元**，社区生态 = 一堆可复用的功能包。

# 第 2 章 环境搭建

## 2.1 Ubuntu 系统安装与配置

- 推荐环境：Ubuntu 22.04（对应 ROS2 Humble LTS）；虚拟机 / 双系统 / WSL2 均可（仿真建议双系统或性能较好虚拟机）。
- 必装工具：`vim`、`git`、`terminator`（多终端分屏）、`rosdep`。

```bash
sudo apt update && sudo apt upgrade
sudo apt install vim git terminator
```

## 2.2 一键安装 ROS2（fishros 工具）

鱼香 ROS 提供一键安装脚本（最推荐的方式）：

```bash
wget http://fishros.com/install -O fishros && . fishros
```

菜单选择：`1. 一键安装:ROS` → 选择系统版本 → 选择换源（清华源）→ 选择 `ROS2 Humble(推荐)` → 选择安装**完整版**（desktop）。

手动安装（备用）：

```bash
sudo apt install software-properties-common
sudo add-apt-repository universe
sudo apt update && sudo apt install curl -y
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key \
  -o /usr/share/keyrings/ros-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] \
http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | \
  sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null
sudo apt update
sudo apt install ros-humble-desktop ros-dev-tools
```

## 2.3 环境验证

```bash
source /opt/ros/humble/setup.bash    # 每次新终端或写入 ~/.bashrc
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
ros2 run turtlesim turtlesim_node    # 打开小乌龟窗口
ros2 run turtlesim turtle_teleop_key # 方向键控制小乌龟
```

## 2.4 开发工具：VSCode + 插件

- VSCode 插件：**ROS**（ms-iot.vscode-ros）、**C/C++**、**Python**、**Chinese**、**ROS2 助手**。
- 终端推荐 `terminator`：`Ctrl+Shift+E` 垂直分屏、`Ctrl+Shift+O` 水平分屏、`Ctrl+Shift+W` 关闭当前窗格。
- 编译器：C++ 使用 g++/clang（随 ros-dev-tools 安装），Python 自带。

## 2.5 小乌龟实验（体会通信）

```bash
ros2 run turtlesim turtlesim_node                 # 节点 1：小乌龟
ros2 run turtlesim turtle_teleop_key              # 节点 2：键盘遥控
ros2 topic echo /turtle1/cmd_vel                  # 节点 3：观察速度话题
rqt_graph                                         # 可视化节点关系图
```

结论：**小乌龟窗口和键盘遥控器是两个节点，通过话题 /turtle1/cmd_vel 通信**。

# 第 3 章 认识 ROS2

## 3.1 ROS2 架构与 DDS

```
应用层（节点程序 rclcpp / rclpy）
   ↓
ROS2 客户端库抽象层 rcl（C 语言统一接口）
   ↓
rmw（中间件抽象层，可替换实现）
   ↓
DDS（Data Distribution Service，去中心化通信，基于 RTPS 协议）
   ↓
操作系统 / 网络（UDP / 共享内存）
```

- DDS 的厂商实现：Fast DDS（默认）、Cyclone DDS 等，可通过 `rmw` 切换：
  `export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp`
- ROS2 全局架构：中间层（DDS）、应用层（客户端库）、生态层（工具+社区包）。
- 面向对象 vs 面向过程：ROS2 的通信抽象为"节点"对象，节点之间通过"接口"交互。

## 3.2 ROS2 组成结构

- **工作空间（workspace / overlay）**：开发项目的文件夹，可多级叠加（underlay/opt 底层安装目录，overlay 工作空间覆盖）。
- **功能包（package）**：ROS2 软件的基本单元，`package.xml` 描述信息、`CMakeLists.txt` 或 `setup.py` 描述编译规则。
- 包类型：ament_python（纯 Python）、ament_cmake（C++）、cmake（兼容 ROS1 遗留）。
- **节点（Node）**：执行单元；**参数、话题、服务、动作**是节点间通信的四种主要方式。
- **rosdep**：自动安装功能包依赖；**colcon**：编译工具。

## 3.3 节点与客户端库

- 客户端库：`rclcpp`（C++）、`rclpy`（Python）、`rcl`（C 核心）、`ros2lifecycle` 等。
- 一个可执行程序里可以有多个节点（Component / 组合式节点）。

```python
# 最小 Python 节点
import rclpy
from rclpy.node import Node

def main(args=None):
    rclpy.init(args=args)          # 初始化 rclpy
    node = Node("node_name")       # 新建一个节点
    node.get_logger().info("大家好，我是 node_name!")   # 日志输出
    rclpy.spin(node)               # 让节点保持运行（转圈圈）
    rclpy.shutdown()               # 关闭
```

```cpp
// 最小 C++ 节点
#include "rclcpp/rclcpp.hpp"
int main(int argc, char **argv) {
    rclcpp::init(argc, argv);                            // 初始化
    auto node = rclcpp::Node::make_shared("node_name");  // 新建节点
    RCLCPP_INFO(node->get_logger(), "大家好，我是 node_name!");
    rclcpp::spin(node);                                  // 保持运行
    rclcpp::shutdown();
    return 0;
}
```

## 3.4 坐标变换 TF2 初识

机器人上每个传感器/部件都有自己的坐标系，TF2 负责**任意两个坐标系之间随时随地的坐标变换**：

- `tf2` 库 + `tf2_ros`（ROS2 封装）、`tf2_geometry_msgs`、`tf2_eigen` 等；
- 核心概念：**TF 广播器**（发布坐标变换）与 **TF 监听器**（查询坐标变换）；
- 可视化：RViz2 中添加 `TF` 显示；命令行 `ros2 run tf2_ros tf2_echo`。

## 3.5 常用命令行工具（CLI 之节点相关）

```bash
ros2 node list                 # 查看所有节点
ros2 node info /node_name      # 查看节点详情（订阅/发布的话题、服务）
ros2 interface list            # 查看所有接口（消息/服务/动作）
ros2 interface show std_msgs/msg/String   # 查看某个接口的定义
```

# 第 4 章 ROS2 基础

## 4.1 工作空间与功能包的创建

```bash
mkdir -p ros2_ws/src && cd ros2_ws
# 创建 Python 功能包（ament_python）
ros2 pkg create --build-type ament_python hello_fishros --dependencies rclpy
# 创建 C++ 功能包（ament_cmake）
ros2 pkg create --build-type ament_cmake hello_fishros --dependencies rclcpp
# 编译
colcon build
# source 工作空间（写入 bashrc 可自动）
source install/setup.bash
```

功能包标准目录（ament_python）：

```
hello_fishros/
├── package.xml        # 功能包元信息（名称、版本、依赖、维护者）
├── setup.py           # 编译配置（入口点 entry_points 指定可执行文件）
├── setup.cfg
├── resource/
└── hello_fishros/     # 源码目录（与包同名）
    └── __init__.py
```

## 4.2 Hello ROS2：话题订阅与发布

**发布者（Publisher）**：

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class WriterNode(Node):
    def __init__(self, name):
        super().__init__(name)
        self.pub_ = self.create_publisher(String, "chatter", 10)  # 话题、队列长度
        self.count_ = 0
        self.timer_ = self.create_timer(0.5, self.timer_callback) # 500ms 定时器

    def timer_callback(self):
        msg = String()
        msg.data = f"第{self.count_}回:李四喝了酒,开始吹牛b"
        self.pub_.publish(msg)
        self.count_ += 1
        self.get_logger().info(f"我说了:{msg.data}")

def main(args=None):
    rclpy.init(args=args)
    node = WriterNode("writer_node")
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()
```

```cpp
// rclcpp 发布者（hello_fishros/src/node_01.cpp）
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"
using namespace std::chrono_literals;

class WriterNode : public rclcpp::Node {
public:
    WriterNode() : Node("writer_node"), count_(0) {
        pub_ = create_publisher<std_msgs::msg::String>("chatter", 10);
        timer_ = create_wall_timer(500ms, std::bind(&WriterNode::timer_callback, this));
    }
private:
    void timer_callback() {
        std_msgs::msg::String msg;
        msg.data = "第" + std::to_string(count_++) + "回:李四喝了酒,开始吹牛b";
        RCLCPP_INFO(get_logger(), "我说了: %s", msg.data.c_str());
        pub_->publish(msg);
    }
    rclcpp::Publisher<std_msgs::msg::String>::SharedPtr pub_;
    rclcpp::TimerBase::SharedPtr timer_;
    size_t count_;
};

int main(int argc, char **argv) {
    rclcpp::init(argc, argv);
    rclcpp::spin(std::make_shared<WriterNode>());
    rclcpp::shutdown();
    return 0;
}
```

**订阅者（Subscription）**：

```python
class ReaderNode(Node):
    def __init__(self, name):
        super().__init__(name)
        self.sub_ = self.create_subscription(String, "chatter", self.sub_callback, 10)

    def sub_callback(self, msg):
        self.get_logger().info(f"听到:{msg.data}")
```

```cpp
class ReaderNode : public rclcpp::Node {
public:
    ReaderNode() : Node("reader_node") {
        sub_ = create_subscription<std_msgs::msg::String>("chatter", 10,
            std::bind(&ReaderNode::sub_callback, this, std::placeholders::_1));
    }
private:
    void sub_callback(const std_msgs::msg::String::SharedPtr msg) {
        RCLCPP_INFO(get_logger(), "听到: %s", msg->data.c_str());
    }
    rclcpp::Subscription<std_msgs::msg::String>::SharedPtr sub_;
};
```

C++ 的 `CMakeLists.txt` 关键三行：

```cmake
find_package(rclcpp REQUIRED)
find_package(std_msgs REQUIRED)
add_executable(node_01 src/node_01.cpp)
ament_target_dependencies(node_01 rclcpp std_msgs)
install(TARGETS node_01 DESTINATION lib/${PROJECT_NAME})
```

Python 的 `setup.py` 入口点：

```python
entry_points={'console_scripts': [
    'node_02 = hello_fishros.node_02:main',
]},
```

## 4.3 话题通信深入

- 话题特点：**异步、单向、多对多**（发布者只管发，不关心谁收）。
- 队列长度（QoS depth）：订阅/发布缓存的消息条数，防止来不及处理丢失。
- 自定义话题消息：在功能包下建 `msg/HelloWorld.msg`（每行一个成员）：

```
int32 num
string content
```

`package.xml` 添加 `rosidl_default_generators` 依赖，`CMakeLists.txt` 添加：

```cmake
find_package(rosidl_default_generators REQUIRED)
rosidl_generate_interfaces(${PROJECT_NAME} "msg/HelloWorld.msg")
```

- 常用查看命令：

```bash
ros2 topic list / ros2 topic info /turtle1/cmd_vel
ros2 topic echo /chatter            # 打印话题数据
ros2 topic pub /chatter std_msgs/msg/String "{data: hello}"   # 命令行发话题
ros2 topic hz /chatter              # 查看发布频率
ros2 topic bw /chatter              # 查看带宽
```

## 4.4 服务通信（Service）

服务特点：**同步、双向、一问一答**（客户端请求 → 服务端响应），适合短时任务。

```python
# 服务端
from example_interfaces.srv import AddTwoInts

class ServiceNode(Node):
    def __init__(self, name):
        super().__init__(name)
        self.srv_ = self.create_service(AddTwoInts, "add_two_ints", self.add_callback)
    def add_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f"{request.a}+{request.b}={response.sum}")
        return response
```

```python
# 客户端（同步等待结果）
from example_interfaces.srv import AddTwoInts
client = node.create_client(AddTwoInts, "add_two_ints")
while not client.wait_for_service(1.0):
    node.get_logger().info("等待服务上线...")
request = AddTwoInts.Request()
request.a = 10; request.b = 20
future = client.call_async(request)
rclpy.spin_until_future_complete(node, future)
response = future.result()
```

命令行：

```bash
ros2 service list
ros2 service type /add_two_ints
ros2 service call /add_two_ints example_interfaces/srv/AddTwoInts "{a: 5, b: 10}"
```

自定义服务接口：`srv/AddTwoInts.srv`（上半部分请求，`---` 分隔，下半部分响应）。

## 4.5 动作通信（Action）

动作特点：**长时间任务的"进度反馈"通信**，由目标（Goal）、反馈（Feedback）、结果（Result）组成，可中途取消。适合导航、机械臂运动等长任务。

```python
# 动作服务端（ robot_news / 学习目标累计计数示例 ）
from example_interfaces.action import MoveCircle  # 示例接口

class ActionServerNode(Node):
    def __init__(self, name):
        super().__init__(name)
        self.action_server_ = rclpy.action.ActionServer(
            self, MoveCircle, "move_circle", self.execute_callback)

    def execute_callback(self, goal_handle):
        self.get_logger().info("开始执行动作")
        feedback_msg = MoveCircle.Feedback()
        for i in range(10):
            feedback_msg.state = i
            goal_handle.publish_feedback(feedback_msg)
        goal_handle.succeed()
        result = MoveCircle.Result()
        result.success = True
        return result
```

```python
# 动作客户端
from rclpy.action import ActionClient
client = ActionClient(node, MoveCircle, "move_circle")
goal = MoveCircle.Goal()
future = client.send_goal_async(goal, feedback_callback=self.feedback_callback)
```

命令行：

```bash
ros2 action list / ros2 action info /move_circle
ros2 action send_goal /move_circle example_interfaces/action/MoveCircle "{}" --feedback
```

> **四大通信方式对比表（背诵重点）**

| 方式         | 方向   | 模型             | 适用场景        | 关键词      |
| ---------- | ---- | -------------- | ----------- | -------- |
| 话题 Topic   | 双向可选 | 发布/订阅（异步，多对多）  | 传感器数据流、持续消息 | 不关心接收方   |
| 服务 Service | 双向   | 请求/响应（同步，一问一答） | 短时查询、触发一次任务 | 等待回复     |
| 动作 Action  | 双向   | 目标/反馈/结果（长任务）  | 导航、机械臂控制    | 进度反馈、可取消 |
| 参数 Param   | 单向   | 参数读写           | 节点配置        | 全局/节点级配置 |

## 4.6 参数（Parameter）

```python
from rcl_interfaces.msg import ParameterDescriptor

# 声明参数（带默认值与描述）
self.declare_parameter("robot_name", value="小鱼")
# 读取
name = self.get_parameter("robot_name").get_parameter_value().string_value
# 修改
self.set_parameter(rclpy.parameter.Parameter("robot_name", rclpy.parameter.Parameter.Type.STRING, "大鱼"))
# 定时器中周期读取，可被 ros2 param set 动态修改
```

命令行：

```bash
ros2 param list
ros2 param get /node_name param_name
ros2 param set /node_name param_name value
ros2 param dump /node_name > params.yaml   # 导出参数
ros2 param load /node_name params.yaml
```

## 4.7 Launch 启动文件

作用：一条命令启动多个节点、设置参数、加载配置文件。格式：Python（推荐）、XML、YAML。

```python
from launch import LaunchDescription
from launch_ros.actions import Node
from launch.actions import ExecuteProcess, IncludeLaunchDescription, RegisterEventHandler
import os
from ament_index_python.packages import get_package_share_directory

def generate_launch_description():
    # 获取参数文件路径
    param_file = os.path.join(get_package_share_directory("hello_fishros"), "config", "params.yaml")
    node = Node(
        package="hello_fishros",
        executable="node_01",
        name="writer_node",
        output="screen",          # 日志打印到屏幕
        parameters=[param_file],  # 加载参数
        remappings=[("/turtle1/cmd_vel", "/cmd_vel")],  # 话题重映射
    )
    # 同时启动小乌龟
    turtlesim = Node(package="turtlesim", executable="turtlesim_node", output="screen")
    return LaunchDescription([turtlesim, node])
```

```bash
ros2 launch hello_fishros hello.launch.py
# 写入 setup.py 的 data_files 才能被 install 找到：
# (os.path.join('share', package_name), ['launch/hello.launch.py'])
```

常用 launch 元素：`Node`、`ExecuteProcess`、`IncludeLaunchDescription`（嵌套 launch）、事件 `RegisterEventHandler`（在进程退出时执行动作）、`DeclareLaunchArgument`（launch 参数）。

## 4.8 日志（Logging）

```python
self.get_logger().debug("调试")     # 级别：DEBUG < INFO < WARN < ERROR < FATAL
self.get_logger().info("信息")
self.get_logger().warn("警告")
self.get_logger().error("错误")
rclpy.logging.set_logger_level("node_name", 20)  # 动态设置级别
ros2 run <pkg> <exe> --ros-args --log-level debug
```

日志文件位置：`~/.ros/log/`（每次运行生成一个带时间戳目录，含 launch 相关日志）。

## 4.9 DDS 参数与域（Domain）

- `ROS_DOMAIN_ID`：同一网络下，不同域的节点互相不可见（默认 0），用于隔离：
  `export ROS_DOMAIN_ID=10`
- 多机通信：同一局域网内设置相同 `ROS_DOMAIN_ID` 即可互通（DDS 自动发现）。
- 性能调优：`/opt/ros/humble/etc/ros/dds/` 中可查看 Fast DDS 默认配置；大数据传输建议开启共享内存或 CycloneDDS。

# 第 5 章 机器人底盘控制

> 本章从"轮子"开始，打通 ROS2 与真实硬件：PC ↔ USB ↔ 单片机 ↔ 电机。

## 5.1 USB 接口与通信基础

- 常用接口：USB（虚拟串口 `/dev/ttyUSB0`）、串口（TTL 电平，TX/RX/GND 三根线）。
- Linux 下串口设备：

```bash
ls /dev/ttyUSB* /dev/ttyACM*
sudo chmod 666 /dev/ttyUSB0     # 修改权限
sudo usermod -aG dialout $USER  # 把用户加入 dialout 组（永久解决权限）
```

- 通信协议设计（自定义）：约定起始字节、数据长度、校验，例如：

```
帧头(0xA5) | 转速L | 转速R | 方向 | 校验
```

## 5.2 单片机与电机驱动

- 开发板：Arduino / ESP32 / STM32；电机：有刷直流电机 + 编码器（测速）；
- 驱动芯片：L298N / TB6612，PWM 调速、H 桥换向；
- 单片机端接收串口指令 → 设置 PWM → 电机转动；编码器反馈 → 里程计。

## 5.3 ROS2 端控制轮子（rclcpp 串口编程）

```cpp
// 安装串口库：sudo apt install ros-humble-serial-driver 或使用第三方 libserial
#include <serial/serial.h>
serial::Serial ser;
ser.setPort("/dev/ttyUSB0");
ser.setBaudrate(115200);
ser.open();
// 订阅 /cmd_vel 话题，将线速度、角速度转换为左右轮转速写入串口
void cmdVelCallback(const geometry_msgs::msg::Twist::SharedPtr msg) {
    uint8_t buf[8];
    buf[0] = 0xA5;
    int16_t left = msg->linear.x - msg->angular.z;
    int16_t right = msg->linear.x + msg->angular.z;
    memcpy(&buf[1], &left, 2); memcpy(&buf[3], &right, 2);
    ser.write(buf, 8);
}
```

- 里程计发布：读取编码器 → 积分得到 x、y、theta → 发布 `nav_msgs/Odometry` 与 TF（`odom → base_footprint`）。

## 5.4 传感器接入

| 传感器       | 接口     | ROS2 功能包                                                |
| --------- | ------ | ------------------------------------------------------- |
| 激光雷达（L 级） | 串口/网口  | `lds01_driver`、`sllidar_ros2`（思岚）、`ydlidar_ros2_driver` |
| IMU       | 串口/I2C | `imu_filter_madgwick`、厂商驱动                              |
| 相机        | USB    | `usb_cam`、`image_transport`                             |
| RGBD 相机   | USB    | `realsense2_camera`、`astra_camera`                      |
| GPS       | 串口     | `nmea_navsat_driver`                                    |

雷达测试：

```bash
ros2 run sllidar_ros2 sllidar_node
ros2 topic echo /scan        # LaserScan 消息：angle_min, ranges[], intensities[]
rviz2                         # Fixed Frame= laser，添加 LaserScan 显示
```

# 第 6 章 从零构建机器人

## 6.1 机器人学概述与机器人组成

机器人四大组成：**机械（结构/底盘/轮子）、感知（传感器）、决策（算法/规划）、控制（电机/执行器）**。
动手造一辆小车：底盘 + 两个驱动轮 + 一个万向轮 + 电机 + 控制板。

## 6.2 URDF 机器人建模

URDF（Unified Robot Description Format，统一机器人描述格式）是 XML 格式的机器人模型描述文件。

机器人模型三要素：**连杆（link）、关节（joint）、运动学参数**。

```xml
<?xml version="1.0"?>
<robot name="fishbot">
    <!-- base link：机器人主体 -->
    <link name="base_link">
        <visual>
            <origin xyz="0 0 0.0" rpy="0 0 0"/>
            <geometry>
                <box size="0.20 0.10 0.05"/>
            </geometry>
        </visual>
    </link>

    <!-- laser link：雷达 -->
    <link name="laser_link">
        <visual>
            <origin xyz="0 0 0" rpy="0 0 0"/>
            <geometry>
                <cylinder radius="0.02" length="0.02"/>
            </geometry>
        </visual>
    </link>

    <!-- joint：关节，连接 base_link 与 laser_link -->
    <joint name="laser_joint" type="fixed">
        <parent link="base_link"/>
        <child  link="laser_link"/>
        <origin xyz="0.075 0 0.11" rpy="0 0 0"/>
    </joint>
</robot>
```

- link 常用几何体：`box`（size）、`cylinder`（radius/length）、`sphere`（radius）、`mesh`（filename，支持 STL/DAE）。
- joint 常用类型：`fixed` 固定、`revolute` 旋转（带上下限）、`continuous` 连续旋转、`prismatic` 滑动、`floating` 浮动、`planar` 平面。
- **注意**：URDF 里还应有 `inertial`（惯性）与 `collision`（碰撞）描述，Gazebo 仿真必需；惯性矩阵可用网上工具计算（如 inertial 计算器，输入形状和质量自动生成）。

## 6.3 URDF 检查与 RViz 可视化

```bash
sudo apt install ros-humble-urdf-tutorial liburdfdom-tools
check_urdf fishbot.urdf        # 检查语法
urdf_to_graphiz fishbot.urdf   # 生成关系图

# 可视化：RViz2 + RobotStatePublisher
ros2 run robot_state_publisher robot_state_publisher fishbot.urdf
# 或在 launch 中：robot_state_publisher + joint_state_publisher
rviz2   # Fixed Frame = base_link，添加 RobotModel 显示
```

## 6.4 xacro：URDF 的超集

问题：URDF 冗长、不灵活。xacro 支持变量、宏、数学计算，最终仍解析为 URDF。

```xml
<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="fishbot">
    <!-- 属性定义 -->
    <xacro:property name="laser_radius" value="0.02"/>
    <xacro:property name="wheel_radius" value="0.03"/>

    <!-- 宏定义：一个轮子 -->
    <xacro:macro name="wheel" params="prefix -y">
        <link name="${prefix}_wheel_link">...</link>
        <joint name="${prefix}_wheel_joint" type="continuous">
            <origin xyz="0 ${-y} -0.03" rpy="0 0 0"/>
            <parent link="base_link"/><child link="${prefix}_wheel_link"/>
        </joint>
    </xacro:macro>
    <xacro:wheel prefix="left"  y="0.05"/>
    <xacro:wheel prefix="right" y="-0.05"/>

    <!-- mesh 材质 / inertial 宏 / 运行时解析 -->
</robot>
```

```bash
# 解析 xacro → urdf
ros2 run xacro xacro fishbot.xacro > fishbot.urdf
# robot_state_publisher 可直接加载 xacro 文件
```

## 6.5 TF2 坐标变换深入

### 广播（静态与动态）

```bash
# 静态 TF：一行命令发布坐标变换
ros2 run tf2_ros static_transform_publisher 0.075 0 0.11 0 0 0 base_link laser_link
```

```python
# 动态 TF 广播器
import tf_transformations
from tf2_ros import TransformBroadcaster
from geometry_msgs.msg import TransformStamped

self.tf_broadcaster_ = TransformBroadcaster(self)
t = TransformStamped()
t.header.stamp = self.get_clock().now().to_msg()
t.header.frame_id = "odom"       # 父坐标系
t.child_frame_id  = "base_footprint"   # 子坐标系
t.transform.translation.x = x; ... y; z
q = tf_transformations.quaternion_from_euler(0, 0, theta)
t.transform.rotation.x = q[0]; ... w = q[3]
self.tf_broadcaster_.sendTransform(t)
```

```python
# TF 监听器
from tf2_ros import Buffer, TransformListener
self.tf_buffer_ = Buffer()
self.tf_listener_ = TransformListener(self.tf_buffer_, self)
# 查询：两个坐标系之间的变换
result = self.tf_buffer_.lookup_transform("target_frame", "source_frame",
                                          rclpy.time.Time(seconds=0))
# 也可 tf_buffer_.can_transform(...) 判断能否变换
```

### 坐标系命名规范（REP-105）

```
map → odom → base_footprint → base_link → laser_link / imu_link / camera_link ...
```

- `map`：地图坐标系（SLAM/导航）；`odom`：里程计坐标系（连续、无跳变、会漂移）；
- `base_footprint`：机器人脚底（z=0）；`base_link`：机器人本体中心；
- ROS2 中 TF 时间是乱序的，`lookup_transform` 用 `Time(0)` 取最新可用变换。

### TF 调试工具

```bash
ros2 run tf2_tools view_frames         # 生成 frames.pdf 坐标树
ros2 run tf2_ros tf2_echo odom base_link
ros2 run tf2_ros static_transform_publisher --help
```

> 阶段检验实验：小乌龟跟随（turtle_follower）——监听两只乌龟的 TF，计算相对位姿，发布 cmd_vel 让乌龟 2 跟随乌龟 1。

## 6.6 给机器人装传感器（模型层面）

- 雷达：xacro 中添加 laser_link + 固定关节 + mesh 外观 + inertial；
- IMU：`imu_link`；相机：`camera_link`（加 `camera_optical_link` 光学坐标系，z 轴朝前）；
- 轮子与惯性：每个 link 必须有 `inertial`，`mass` 与 `inertia` 不能为 0（否则 Gazebo 报错）。

# 第 7 章 Gazebo 仿真

## 7.1 Gazebo 介绍与安装

```bash
sudo apt install ros-humble-gazebo-ros-pkgs ros-humble-gazebo-ros2-control
gazebo          # 启动（或 ign gazebo / ros2 launch gazebo_ros gazebo.launch.py）
```

- Gazebo 架构：服务端 gzserver（物理引擎）+ 客户端 gzclient（GUI），可分离运行；
- 与 RViz 区别：**RViz 是可视化器（不做物理仿真），Gazebo 是仿真器（有物理引擎，可模拟传感器数据）**；
- 常用面板：插入模型（Insert）、模型列表、物理属性设置。

## 7.2 在 Gazebo 中加载机器人模型

```xml
<!-- 在 xacro 中添加 gazebo 插件（让模型收到 cmd_vel） -->
<gazebo>
    <plugin name="diff_drive" filename="libgazebo_ros_diff_drive.so">
        <ros><namespace>/</namespace></ros>
        <left_joint>left_wheel_joint</left_joint>
        <right_joint>right_wheel_joint</right_joint>
        <publish_odom>true</publish_odom>
        <publish_wheel_tf>true</publish_wheel_tf>
    </plugin>
</gazebo>
```

```bash
# launch：gazebo + robot_state_publisher + spawn_entity 把模型生成到世界中
ros2 launch fishbot_description gazebo.launch.py
```

## 7.3 在 Gazebo 中添加传感器（插件机制）

| 传感器       | 插件                               | 发布话题                         |
| --------- | -------------------------------- | ---------------------------- |
| 激光雷达      | `libgazebo_ros_ray_sensor.so`    | `/scan`                      |
| IMU       | `libgazebo_ros_imu_sensor.so`    | `/imu/data`                  |
| RGB 相机    | `libgazebo_ros_camera.so`        | `/image_raw`                 |
| RGBD 深度相机 | `libgazebo_ros_camera.so`（depth） | `/depth/image_raw`、`/points` |
| GPS       | `libgazebo_ros_gps_sensor.so`    | `/gps/fix`                   |

传感器 xacro 示例（雷达）：

```xml
<gazebo reference="laser_link">
    <sensor name="laser_sensor" type="ray">
        <pose>0 0 0 0 0 0</pose>
        <update_rate>5</update_rate>
        <ray>
            <scan><horizontal><samples>360</samples><min_angle>-3.14</min_angle>
            <max_angle>3.14</max_angle></horizontal></scan>
            <range><min>0.12</min><max>12</max><resolution>0.015</resolution></range>
        </ray>
        <plugin name="laser" filename="libgazebo_ros_ray_sensor.so">
            <ros><remapping>~/out:=/scan</remapping></ros>
            <output_type>scan</output_type>
        </plugin>
    </sensor>
</gazebo>
```

- 雷达数据可视化：RViz 添加 LaserScan（话题 /scan，Fixed Frame=laser_link）。
- IMU 数据：`ros2 topic echo /imu/data`（orientation 四元数、angular_velocity、linear_acceleration）。

## 7.4 遥控与建图准备

```bash
# 键盘遥控
ros2 run teleop_twist_keyboard teleop_twist_keyboard
# 手柄遥控
ros2 run teleop_twist_joy teleop_node --ros-args -r cmd_vel:=cmd_vel_joy
# 双轮平衡车、四足等扩展模型：fishbot 或开源 urdf 可直接复用
```

# 第 8 章 SLAM 与 Nav2 自主导航

## 8.1 导航总体框架

导航 = **定位（我在哪）+ 建图（世界长什么样）+ 规划（怎么走）+ 控制（怎么走稳）**。

```
传感器（雷达/IMU/里程计/相机）
   → SLAM 建图（地图）/ 定位（AMCL）
   → 全局规划（Nav2 Global Planner）
   → 局部规划（DWB/TEB 控制器）
   → cmd_vel → 底盘
```

## 8.2 SLAM 建图

```bash
sudo apt install ros-humble-slam-toolbox ros-humble-cartographer ros-humble-cartographer-ros
# 启动仿真 + 键盘遥控 + RViz 后：
ros2 launch slam_toolbox online_async_launch.py
ros2 launch nav2_bringup navigation_launch.py   # （导航阶段）
# RViz：Fixed Frame=map，添加 Map（/map，可靠性选 Transient Local）、LaserScan、TF
```

- SLAM 原理（简化）：**扫描匹配（scan matching）+ 图优化**。激光雷达两帧数据通过旋转平移对齐 → 得到位姿 → 累计成地图（栅格地图，占据/空闲/未知三值）。
- slam_toolbox 用法：拖动机器人或用 teleop 遍历环境 → 地图完整后 `S` 保存序列化 → 保存 PGM 地图：

```bash
ros2 run nav2_map_server map_saver_cli -f fishbot_map   # 生成 fishbot_map.pgm + .yaml
```

- Cartographer：谷歌出品，2D/3D，参数多；slam_toolbox：ROS2 首选，2D，简单好用。

## 8.3 里程计与定位

- 里程计来源：轮式编码器（漂移）、IMU、视觉里程计、Gazebo 仿真自带；
- AMCL（自适应蒙特卡洛定位）：粒子滤波，用已知地图 + 雷达数据估计位姿；`/initialpose` 话题设置初始位姿（RViz 中 2D Pose Estimate 按钮）；
- robot_localization：扩展卡尔曼滤波，融合 IMU 与里程计（发布 `odom → base` TF）。

## 8.4 Nav2 导航框架

Nav2（Navigation2）= 规划器（Planner）+ 控制器（Controller）+ 恢复行为（Recovery/Behavior）+ 定位。

```bash
sudo apt install ros-humble-nav2-bringup ros-humble-nav2-rviz-plugins

# 1. 把地图加载进 map_server（改 nav2 参数文件中的 yaml 名）
# 2. 启动 nav2（包含 map_server、amcl、planner、controller、bt_navigator 等）
ros2 launch nav2_bringup bringup_launch.py use_sim_time:=true \
    map:=fishbot_map.yaml params_file:=nav2_params.yaml
# RViz：添加 Nav2 RViz 插件面板
# 3. 用 2D Pose Estimate 设初始位姿 → Nav2 Goal 设目标点 → 机器人自主导航
```

- Nav2 主要节点：`map_server`、`amcl`、`planner_server`（全局路径，如 NavFn/A*）、`controller_server`（局部控制，DWB）、`behavior_server`（恢复行为：旋转、等待、清除代价地图）、`bt_navigator`（行为树导航器）、`waypoint_follower`（多点巡航）、`lifecycle_manager`（生命周期管理）。
- 代价地图（Costmap）：`global_costmap` 与 `local_costmap`，参数：`inflation_radius`（膨胀半径）、`update_frequency`、`resolution`。
- Nav2 参数调优要点（nav2_params.yaml）：
  - `max_vel_x / max_vel_theta`：最大速度；
  - `xy_goal_tolerance / yaw_goal_tolerance`：到达精度；
  - `controller_plugin`：DWB 参数（`min_speed_x`、`acc_lim_x` 等）；
  - `planner_plugin`：`nav2_navfn_planner/NavFnPlanner`（A*/Dijkstra）；
  - 仿真必须 `use_sim_time:=true`。

## 8.5 用代码进行导航（API）

```python
# 使用 Nav2 的 API 发送导航目标（Action: NavigateToPose）
from nav2_msgs.action import NavigateToPose
from rclpy.action import ActionClient

self.nav_client_ = ActionClient(self, NavigateToPose, "navigate_to_pose")
goal = NavigateToPose.Goal()
goal.pose.header.frame_id = "map"
goal.pose.header.stamp = self.get_clock().now().to_msg()
goal.pose.pose.position.x = 1.0; goal.pose.pose.position.y = 1.0
goal.pose.pose.orientation.w = 1.0
self.nav_client_.send_goal_async(goal)   # 异步发送，可监听反馈与结果
```

# 第 9 章 机械臂与 MoveIt2

## 9.1 机械臂基础

- 六大关键组成：**底座、臂（连杆）、关节（电机+减速器）、末端执行器（夹爪/吸盘）、控制器、传感器**；
- 关键概念：自由度（DOF）、正/逆运动学、轨迹规划、工作空间；
- 课程模型：OpenMANIPULATOR-X（Dynamixel 舵机机械臂，开源、便宜、资料全）。

## 9.2 MoveIt2 环境搭建与仿真

```bash
sudo apt install ros-humble-moveit ros-humble-ros2-control ros-humble-gazebo-ros2-control
# Setup Assistant（图形化配置向导）
ros2 launch moveit_setup_assistant moveit_setup_assistant.launch.py
```

Setup Assistant 步骤：

1. 加载 URDF/xacro → 2. 生成 Self-Collision Matrix → 3. 添加 Virtual Joint（odom 到 base）→ 4. 添加 Planning Group（如 arm、gripper，选择运动学求解器 KDL）→ 5. 定义机器人位姿（如 home）→ 6. 生成配置文件包。

```bash
# 仿真运行：demo.launch（rviz + move_group + fake 控制器）
ros2 launch moveit_config_pkg demo.launch.py
# RViz 中：MotionPlanning 面板 → 拖动末端球 → Plan & Execute
```

- SRDF：Semantic Robot Description，记录规划组、位姿、碰撞对；
- 运动学：正运动学（关节角→末端位姿）易；逆运动学（末端位姿→关节角）用 IK 求解器（KDL/TRAC-IK）；
- 规划库：OMPL（采样式，默认）、Pilz（工业序列）、STOMP/CHOMP（优化式）。

## 9.3 用代码控制机械臂

```python
# rclpy + moveit（pymoveit2 或 moveit_py）
import pymoveit2
move_group = pymoveit2.MoveGroup2(
    base_url=..., arm_prefix=..., planning_group="arm",
    end_effector_link="link_6")
move_group.move_to_pose(position=[0.2, 0.0, 0.4], quat_xyzw=[0,0,0,1])
# 关节空间运动
move_group.move_to_configuration([0.0, -1.0, 0.5, 0.0, 0.0])
# 夹爪控制：MoveGroup2 对 gripper 组或直接发布 JointTrajectory
```

## 9.4 机械臂 + 相机（视觉抓取入门）

流程：相机标定（手眼标定 eye-in-hand/eye-to-hand）→ 目标检测获取 3D 位置 → 坐标变换到机械臂基座 → 逆解 → 抓取。工具：`easy_handeye`、`aruco_ros`。

# 第 10 章 视觉与深度学习

## 10.1 OpenCV 基础（cv_bridge）

```bash
sudo apt install ros-humble-cv-bridge python3-opencv
```

```python
import cv2
from cv_bridge import CvBridge
from sensor_msgs.msg import Image

self.bridge_ = CvBridge()
# ROS2 图像消息 → OpenCV
cv_img = self.bridge_.imgmsg_to_cv2(msg, "bgr8")
# OpenCV → ROS2 图像消息
ros_img = self.bridge_.cv2_to_imgmsg(cv_img, "bgr8")
```

OpenCV 常用操作：

```python
cv2.imread("a.jpg")           # 读图（BGR）
cv2.imshow("win", img); cv2.waitKey(0)
img.shape                      # (h, w, c)
cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)   # 灰度
cv2.cvtColor(img, cv2.COLOR_BGR2HSV)    # HSV（颜色识别常用）
cv2.resize(img, (640, 480))
cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)   # 二值化
cv2.Canny(img, 100, 200)       # 边缘检测
cv2.findContours(...)          # 轮廓查找
cv2.rectangle / cv2.circle / cv2.putText   # 画框、圆、文字
cv2.VideoCapture(0)            # 打开摄像头
```

## 10.2 人脸识别与目标检测

- 人脸检测：OpenCV 自带 Haar 级联分类器（`haarcascade_frontalface_default.xml`），detectMultiScale → 画框；
- 人脸识别：DLib / InsightFace / face_recognition（特征提取+比对）；
- 目标检测（深度学习）：YOLO 系列（ultralytics），ROS2 集成包：`yolov5_ros2`、`yolov8_ros`；将检测结果（`vision_msgs/Detection2DArray`）发到话题，供下游决策；
- 端到端示例：相机节点 → 检测节点（YOLO）→ 显示节点（RViz Image）。

## 10.3 OCR 与应用扩展

- PaddleOCR / Tesseract 识别文字；结合机械臂做视觉分拣；结合 Nav2 做视觉巡线。

# 第 11 章 MicroROS 与机器人进化之路

## 11.1 MicroROS 是什么

- MicroROS = ROS2 跑在**单片机（嵌入式）**上：ESP32、STM32 等直接作为 ROS2 节点，与 PC 无缝通信（底层还是 DDS/XRCE-DDS 协议，通过串口/UDP 桥接 `micro_ros_agent`）。
- 意义：传统方案需要 PC 节点做"串口转 ROS2"的桥接，MicroROS 让单片机直接参与 ROS2 生态。

## 11.2 环境与开发板

- 开发板推荐：ESP32（WiFi + 蓝牙 + 双核）、STM32F4/F7；
- 平台：PlatformIO（VSCode 插件）+ Arduino 框架 或 FreeRTOS；
- 安装 micro_ros_agent：

```bash
sudo apt install ros-humble-micro-ros-agent
ros2 run micro_ros_agent micro_ros_agent serial --dev /dev/ttyUSB0 -b 115200
```

## 11.3 ESP32 上手（PlatformIO + Arduino）

```cpp
// PlatformIO 项目结构：main.cpp + platformio.ini
// platformio.ini 关键配置
[env:esp32dev]
platform = espressif32
board = esp32dev
framework = arduino
lib_deps =
    micro-ROS/micro_ros_arduino   // MicroROS 客户端库
monitor_speed = 115200
```

```cpp
#include <micro_ros_arduino.h>
#include <rcl/rcl.h>
#include <rclc/rclc.h>
#include <std_msgs/msg/int32.h>

rcl_publisher_t publisher;
std_msgs__msg__Int32 msg;
rclc_support_t support;
rcl_node_t node;

void setup() {
    set_microros_transports();       // 设置传输（串口）
    rclc_support_init(&support, 0, NULL, &allocator);
    rclc_node_init_default(&node, "esp32_node", "", &support);
    rclc_publisher_init_default(&publisher, &node,
        ROSIDL_GET_MSG_TYPE_SUPPORT(std_msgs, msg, Int32), "count");
}
void loop() {
    msg.data++;
    rcl_publish(&publisher, &msg, NULL);
    delay(100);
}
// PC 端：ros2 topic echo /count 即可看到单片机发的数据
```

## 11.4 机器人进化路线图

```
仿真机器人（Gazebo）→ 实体小车（底盘控制）→ 建图导航（SLAM+Nav2）
→ 机械臂（MoveIt2）→ 视觉（YOLO/OpenCV）→ 多机协同 / MicroROS 嵌入式
```

- 后续进阶方向：实时性（PREEMPT_RT）、ros2_control 硬件抽象、行为树（BehaviorTree.CPP）、多机器人（多机编队）、Docker 部署（fishros 提供 ros2 docker 镜像）。

---

# 附录 A：ROS2 常用命令速查表

## A1. 环境与安装

| 命令                                                        | 说明                           |
| --------------------------------------------------------- | ---------------------------- |
| `source /opt/ros/humble/setup.bash`                       | 加载 ROS2 环境（建议写入 `~/.bashrc`） |
| `source install/setup.bash`                               | 加载当前工作空间（在 ws 根目录）           |
| `printenv ROS_VERSION`                                    | 检查环境变量                       |
| `wget http://fishros.com/install -O fishros && . fishros` | 鱼香一键安装（ROS/换源/rosdep 全家桶）    |
| `sudo apt install ros-humble-<pkg>`                       | 安装功能包                        |
| `rosdep install --from-paths src --ignore-src -r -y`      | 自动安装依赖                       |
| `export ROS_DOMAIN_ID=N`                                  | 设置通信域（多机隔离/互联）               |

## A2. 工作空间与编译

| 命令                                                                      | 说明                  |
| ----------------------------------------------------------------------- | ------------------- |
| `mkdir -p ros2_ws/src`                                                  | 创建工作空间              |
| `colcon build`                                                          | 编译（在 ws 根目录）        |
| `colcon build --packages-select <pkg>`                                  | 只编译某个包              |
| `colcon build --symlink-install`                                        | 符号链接安装（改 py 代码无需重编） |
| `ros2 pkg create --build-type ament_python <name> --dependencies rclpy` | 创建 Python 包         |
| `ros2 pkg create --build-type ament_cmake <name> --dependencies rclcpp` | 创建 C++ 包            |
| `ros2 pkg list`                                                         | 列出所有功能包             |
| `ros2 pkg prefix <pkg>`                                                 | 查看包安装路径             |
| `ros2 pkg executables <pkg>`                                            | 查看包内可执行程序           |

## A3. 节点

| 命令                                                | 说明          |
| ------------------------------------------------- | ----------- |
| `ros2 run <pkg> <executable>`                     | 运行节点        |
| `ros2 run <pkg> <exe> --ros-args -p param:=value` | 运行时设置参数     |
| `ros2 run <pkg> <exe> --ros-args -r /in:=/out`    | 话题重映射       |
| `ros2 node list` / `ros2 node info /node`         | 列出节点 / 查看详情 |
| `rqt_graph`                                       | 节点关系图可视化    |

## A4. 话题

| 命令                                              | 说明         |
| ----------------------------------------------- | ---------- |
| `ros2 topic list`                               | 列出话题       |
| `ros2 topic info /topic`                        | 查看话题类型与连接数 |
| `ros2 topic echo /topic`                        | 实时打印话题数据   |
| `ros2 topic hz /topic` / `ros2 topic bw /topic` | 频率 / 带宽    |
| `ros2 topic pub /topic type "args"`             | 命令行发布消息    |
| `ros2 topic find <type>`                        | 按类型查话题     |

## A5. 服务 / 动作 / 参数

| 命令                                                     | 说明                     |
| ------------------------------------------------------ | ---------------------- |
| `ros2 service list` / `ros2 service type /srv`         | 服务列表 / 类型              |
| `ros2 service call /srv type "args"`                   | 命令行调用服务                |
| `ros2 action list` / `ros2 action info /action`        | 动作列表 / 详情              |
| `ros2 action send_goal /action type "args" --feedback` | 发送动作目标（--feedback 看反馈） |
| `ros2 param list` / `ros2 param get /node p`           | 参数列表 / 读取              |
| `ros2 param set /node p value`                         | 设置参数                   |
| `ros2 param dump /node > p.yaml` / `ros2 param load`   | 导出 / 加载参数              |

## A6. 接口（消息/服务/动作定义）

| 命令                                        | 说明                                                        |
| ----------------------------------------- | --------------------------------------------------------- |
| `ros2 interface list`                     | 列出所有接口                                                    |
| `ros2 interface show std_msgs/msg/String` | 查看接口定义                                                    |
| `ros2 interface package <pkg>`            | 查看包内所有接口                                                  |
| 自定义接口文件位置                                 | `msg/*.msg`、`srv/*.srv`、`action/*.action`                 |
| 自定义接口 CMake 关键                            | `rosidl_generate_interfaces(${PROJECT_NAME} "msg/X.msg")` |
| 修改自定义接口后                                  | 必须 `colcon build` 重新编译                                    |

## A7. TF2 / 坐标变换

| 命令                                                                              | 说明                |
| ------------------------------------------------------------------------------- | ----------------- |
| `ros2 run tf2_ros static_transform_publisher x y z yaw pitch roll parent child` | 发布静态 TF           |
| `ros2 run tf2_ros tf2_echo parent child`                                        | 实时查看两坐标系变换        |
| `ros2 run tf2_tools view_frames`                                                | 生成坐标系树 frames.pdf |
| RViz 中查看 TF                                                                     | Add → TF 显示       |

## A8. 建模 / 仿真 / 导航

| 命令                                                                          | 说明                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------ |
| `check_urdf model.urdf`                                                     | 检查 URDF 语法                                       |
| `ros2 run xacro xacro model.xacro > model.urdf`                             | xacro 转 urdf                                     |
| `ros2 run robot_state_publisher robot_state_publisher model.urdf`           | 发布机器人状态                                          |
| `rviz2`                                                                     | 启动 RViz（可视化，不仿真）                                 |
| `gazebo` / `ros2 launch gazebo_ros gazebo.launch.py`                        | 启动 Gazebo 仿真器                                    |
| `ros2 run teleop_twist_keyboard teleop_twist_keyboard`                      | 键盘遥控                                             |
| `ros2 launch slam_toolbox online_async_launch.py use_sim_time:=true`        | 启动建图                                             |
| `ros2 run nav2_map_server map_saver_cli -f map_name`                        | 保存地图                                             |
| `ros2 launch nav2_bringup bringup_launch.py map:=x.yaml use_sim_time:=true` | 启动导航                                             |
| RViz 导航三件套                                                                  | 2D Pose Estimate（初始位姿）、2D Goal Pose（目标点）、Nav2 面板 |

## A9. 日志与调试

| 命令                             | 说明                                                  |
| ------------------------------ | --------------------------------------------------- |
| `~/.ros/log/`                  | 日志文件目录                                              |
| `--ros-args --log-level debug` | 调试级别运行                                              |
| `ros2 doctor`                  | 环境自检                                                |
| `ros2 daemon stop/start`       | 重启 ROS2 发现守护进程                                      |
| `rqt` 全家桶                      | rqt_graph / rqt_console / rqt_plot / rqt_image_view |

# 附录 B：常用消息类型 / 接口速查表

| 消息类型                                   | 用途         | 关键字段                                                   |
| -------------------------------------- | ---------- | ------------------------------------------------------ |
| `std_msgs/String`                      | 最简单文本      | `data`                                                 |
| `std_msgs/Int32` `Float64` `Bool`      | 标量         | `data`                                                 |
| `geometry_msgs/Twist`                  | 速度控制（底盘指令） | `linear.x/y/z`、`angular.x/y/z`                         |
| `geometry_msgs/Pose` `PoseStamped`     | 位姿         | `position`、`orientation`（四元数）                          |
| `geometry_msgs/TransformStamped`       | TF 变换      | `header`、`child_frame_id`、`transform`                  |
| `sensor_msgs/LaserScan`                | 2D 激光雷达    | `angle_min/max`、`range_min/max`、`ranges[]`             |
| `sensor_msgs/Imu`                      | IMU        | `orientation`、`angular_velocity`、`linear_acceleration` |
| `sensor_msgs/Image`                    | 图像         | `width/height`、`encoding`、`data[]`                     |
| `sensor_msgs/JointState`               | 关节状态       | `name[]`、`position[]`、`velocity[]`                     |
| `nav_msgs/Odometry`                    | 里程计        | `pose`、`twist`、`child_frame_id`                        |
| `nav_msgs/Path` `Map` `OccupancyGrid`  | 路径 / 栅格地图  | `poses[]`、`info`、`data[]`                              |
| `example_interfaces/srv/AddTwoInts`    | 服务示例       | 请求 `a b`，响应 `sum`                                      |
| `nav2_msgs/action/NavigateToPose`      | 导航动作       | 目标 `pose`，反馈 `current_pose`                            |
| `example_interfaces/action/MoveCircle` | 动作示例       | Goal/Feedback/Result 三段                                |
| `vision_msgs/Detection2DArray`         | 检测结果       | `detections[]`                                         |

# 附录 C：常见报错与坑点速查表

| 现象                               | 原因 / 解决                                              |
| -------------------------------- | ---------------------------------------------------- |
| `command not found: ros2`        | 没 source 环境；`source /opt/ros/humble/setup.bash`      |
| 找不到自己写的包/节点                      | 编译后忘记 `source install/setup.bash`                    |
| Python 节点改代码不生效                  | 没加 `--symlink-install` 编译；或没重新 colcon build          |
| 两个终端互相看不见节点                      | `ROS_DOMAIN_ID` 不一致；或网络隔离                            |
| 话题有名字但 echo 无数据                  | QoS 不匹配（如 Map 需要 Transient Local）；发布频率为 0            |
| `ros2 topic pub` 报参数不匹配          | YAML 格式错误，字段要与 `ros2 interface show` 一致              |
| 自定义消息找不到                         | 编译后 source；Python 包需在 package.xml 加 rosidl 依赖        |
| RViz 中模型全红                       | Fixed Frame 选错（选 base_link 或 map）；缺 TF 广播            |
| RViz TF 报错 extrapolation         | 时间戳不一致，仿真中加 `use_sim_time:=true`                     |
| Gazebo 机器人乱飞/穿透                  | inertial 惯性矩阵为 0 或碰撞体错误；检查 link 质量                   |
| Gazebo 打不开（黑屏）                   | 显卡驱动问题；虚拟机关闭加速或换双系统                                  |
| Nav2 导航不动                        | 没设初始位姿（2D Pose Estimate）；地图/TF/odom 链路断了             |
| Nav2 报 costmap 超时                | `use_sim_time` 不一致；传感器话题没数据                          |
| 建图时 TF 报多父节点                     | robot_state_publisher 和 static TF 重复发布同一变换           |
| 串口 Permission denied             | `sudo usermod -aG dialout $USER` 后重新登录               |
| colcon 报依赖缺失                     | `rosdep install --from-paths src --ignore-src -r -y` |
| 多开终端 shell 报 source 冲突           | 每个终端只 source 一次，overlay 在前 underlay 在后               |
| Humble 下 cartographer 报 cmake 错误 | 优先用 slam_toolbox，减少折腾                                |

---

> 推荐学习节奏（鱼香 ROS 课程版）：
> 第 1~2 周环境+基础（第 1~4 章，把四大通信方式全部手写一遍）；
> 第 3~4 周动手造小车（第 5~6 章，串口控制 + URDF/xacro + TF）；
> 第 5 周仿真（第 7 章，Gazebo 插件与传感器）；
> 第 6~7 周导航（第 8 章，slam_toolbox 建图 + Nav2 调参）；
> 第 8 周起按兴趣选学机械臂（第 9 章）、视觉（第 10 章）、MicroROS（第 11 章）。
> 记住鱼香 ROS 的口号：**动手学，才是真的学！**
