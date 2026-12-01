# Nav2 官方文档学习笔记

> **对照文档**：`dev.nav2.fishros.com` 左侧目录体系
> 
> **排版说明**：保留第 1~3 章精简框架，重点扩充第 4~12 章细节，所有代码与命令均按手机竖屏短行折行排版。

## 1. 入门（Getting Started）

* **核心目标**：在 Gazebo 仿真中用 TurtleBot3 跑通 Nav2 基础导航。

* **完整启动命令**：
  
  ```bash
  # 1. 加载 ROS 2 环境变量
  source /opt/ros/humble/setup.bash
  
  # 2. 设置机器人型号
  export TURTLEBOT3_MODEL=waffle
  
  # 3. 设置 Gazebo 模型路径
  export GAZEBO_MODEL_PATH=\
  $GAZEBO_MODEL_PATH:\
  /opt/ros/humble/share/turtlebot3_gazebo/models
  
  # 4. 启动仿真与 Nav2
  ros2 launch nav2_bringup \
    tb3_simulation_launch.py \
    headless:=False
  ```

* **RViz2 必做操作**：
  
  1. 点击 **`2D Pose Estimate`**：在地图上按住左键拖动，标定机器人初始位置和朝向（触发 AMCL 定位收敛）。
  
  2. 点击 **`2D Nav Goal`**：在目标点按住左键拖动，指定目标位姿，机器人即开始自动导航。

## 2. 编译和安装（Build and Install）

* **方式一：二进制安装（推荐常规使用）**
  
  ```bash
  sudo apt update
  
  sudo apt install -y \
    ros-$ROS_DISTRO-navigation2 \
    ros-$ROS_DISTRO-nav2-bringup \
    ros-$ROS_DISTRO-turtlebot3-gazebo
  ```

* **方式二：源码编译（需要改源码时使用）**
  
  ```bash
  # 1. 创建工作空间并拉取源码
  mkdir -p ~/nav2_ws/src
  cd ~/nav2_ws/src
  git clone \
    https://github.com/ros-planning/navigation2.git \
    --branch $ROS_DISTRO
  
  # 2. 安装依赖
  cd ~/nav2_ws
  rosdep update
  rosdep install -y \
    --from-paths src \
    --ignore-src
  
  # 3. 编译（限制并行数防内存溢出）
  colcon build \
    --symlink-install \
    --parallel-workers 2
  
  # 4. 刷新环境
  source ~/nav2_ws/install/setup.bash
  ```

## 3. 导航相关概念（Navigation Concepts）

* **核心机制**：
  
  * **Action 通信**：导航耗时较长，需实时反馈剩余距离并支持中途取消，故核心接口全用 Action。
  
  * **生命周期节点（Lifecycle）**：所有核心服务均由 `nav2_lifecycle_manager` 统一管理状态（`Unconfigured` $\rightarrow$ `Inactive` $\rightarrow$ `Active`），确保地图和 TF 就绪后才工作。

* **核心服务器分工**：
  
  * **BT Navigator**：大脑总指挥，按行为树 XML 调度全局规划、局部控制和脱困恢复。
  
  * **Planner Server**：全局规划器（如 NavFn、Smac），在静态大地图上规划全局路线。
  
  * **Controller Server**：局部控制器（如 DWB、MPPI），结合局部代价地图避障，输出 `/cmd_vel`。
  
  * **Behavior Server**：救援队，卡住时执行 `Spin`（旋转）、`BackUp`（后退）、`Wait`（等待）。
  
  * **Smoother Server**：路径平滑器，优化折线状的全局路径。

* **TF2 坐标树硬性要求**：
  
  * 必须具备完整链条：`map` $\rightarrow$ `odom` $\rightarrow$ `base_link` $\rightarrow$ `laser_frame`。
  
  * `map -> odom`：由定位节点（AMCL / SLAM）发布，修正里程计长期漂移。
  
  * `odom -> base_link`：由底盘里程计发布，保证局部运动连续平滑。
  
  * **常用 TF 检查命令**：
    
    ```bash
    # 生成当前 TF 树结构图 (frames.pdf)
    ros2 run tf2_tools view_frames
    
    # 实时查看 map 到 base_link 变换
    ros2 run tf2_ros tf2_echo map base_link
    ```

---

## 4. 首次机器人安装指南（First-Time Robot Setup）

要把一台全新仿真车或实物机器人接入 Nav2，必须按顺序打通以下 **5 个核心环节**：

### 4.1 坐标变换（TF2）与 URDF 模型搭建

* **标准坐标系规范（REP-105）**：
  
  * `base_footprint`：机器人中心在地面的投影点（Z = 0），通常作为导航计算基准。
  * `base_link`：机器人底盘几何中心（或旋转中心），与 `base_footprint` 固定连接。
  * `laser_frame` / `camera_link`：各传感器安装坐标系，必须准确测量其相对于 `base_link` 的平移 `(x, y, z)` 和旋转 `(roll, pitch, yaw)`，否则雷达障碍物会偏移。

* **静态 TF 发布方式**：
  
  * **推荐**：编写标准 URDF/Xacro 文件，用 `robot_state_publisher` 统一解析发布：
    
    ```bash
    ros2 run robot_state_publisher \
      robot_state_publisher \
      --ros-args -p robot_description:="$(xacro your_robot.urdf.xacro)"
    ```
  
  * **临时测试**：用命令行直接发静态变换（参数依次为 `x y z yaw pitch roll 父坐标系 子坐标系`）：
    
    ```bash
    ros2 run tf2_ros \
      static_transform_publisher \
      0.1 0 0.2 0 0 0 \
      base_link laser_frame
    ```

### 4.2 里程计（Odometry）接入与校验

* **数据要求**：底盘驱动节点（或 EKF 融合节点 `robot_localization`）需持续发布 `/odom`（`nav_msgs/msg/Odometry`）并广播动态 TF `odom -> base_footprint`。
* **现场校准方法**：
  1. 控制机器人直线前进 $1\text{ m}$，看 RViz2 里模型是否也走 $1\text{ m}$（校准轮径误差）。
  2. 控制机器人原地旋转 $360^\circ$，看 RViz2 里激光扫描线是否与墙体保持重合（校准轮距误差）。
* **传感器融合建议**：若只有轮式里程计容易打滑，文档推荐使用 `robot_localization` 包的 **EKF（扩展卡尔曼滤波）** 融合轮速计 + IMU 数据输出更稳的 `/odom`。

### 4.3 传感器数据源配置

* **2D 激光雷达**：发布 `/scan`（`sensor_msgs/msg/LaserScan`），需确保 `header.frame_id` 与 URDF 里的雷达坐标系一致，且扫描频率建议 $\ge 10\text{ Hz}$。
* **深度相机 / 3D 雷达**：若使用深度相机（如 RealSense），可输出点云 `/points`（`PointCloud2`）接入体素层（Voxel Layer），或用 `depthimage_to_laserscan` 转为 2D 激光供 AMCL 使用。

### 4.4 机器人轮廓（Footprint vs Radius）设置

* **圆形机器人**：直接在代价地图里设 `robot_radius: 0.22`（单位：米，含安全余量）。

* **矩形或多边形机器人**：必须改用 `footprint` 列出底盘四个角点相对于 `base_link` 的二维坐标（单位：米），避免转弯扫尾撞墙：
  
  ```yaml
  footprint: "[ [0.25, 0.18], [0.25, -0.18], [-0.25, -0.18], [-0.25, 0.18] ]"
  ```

### 4.5 运动指令接口（`/cmd_vel`）

* Controller Server 最终输出 `/cmd_vel`（`geometry_msgs/msg/Twist`）：
  * `linear.x`：前进/后退线速度（$\text{m/s}$）。
  * `linear.y`：横向平移速度（仅全向轮/麦克纳姆轮非零，差分轮恒为 `0`）。
  * `angular.z`：绕 Z 轴旋转角速度（$\text{rad/s}$，右手定则左转为正）。

---

## 5. 普通教程（General Tutorials）

这一章是文档里的**实战应用大全**，实验室检查最容易从中抽题让你演示或解释原理：

### 5.1 边建图边导航（Nav2 + SLAM Toolbox）

* **核心原理**：建图时没有先验静态地图，不能启动 `map_server` 和 `amcl`（否则会争夺 `map -> odom` 的 TF 发布权），改由 `slam_toolbox` 一边建图一边提供定位。

* **4 终端完整启动流程**：
  
  ```bash
  # 【终端 1】启动 Gazebo 仿真环境
  export TURTLEBOT3_MODEL=waffle
  ros2 launch turtlebot3_gazebo \
    turtlebot3_world.launch.py
  
  # 【终端 2】仅启动 Nav2 核心导航栈（不含定位）
  ros2 launch nav2_bringup \
    navigation_launch.py \
    use_sim_time:=True
  
  # 【终端 3】启动 slam_toolbox 异步建图
  ros2 launch slam_toolbox \
    online_async_launch.py \
    use_sim_time:=True
  
  # 【终端 4】启动预设配置好的 RViz2
  ros2 launch nav2_bringup rviz_launch.py
  ```

* **保存地图（生成 `.yaml` 和 `.pgm` 两个文件）**：
  
  ```bash
  ros2 run nav2_map_server \
    map_saver_cli -f ~/my_map
  ```

### 5.2 代价地图滤波器（Costmap Filters）

* **核心用途**：在不修改物理地图的前提下，人为划定**禁行区（Keepout Zones）**或**限速区（Speed Restricted Zones）**。
* **实现步骤**：
  1. 用图像软件复制一份原地图 `.pgm`，把禁行区域涂黑，保存为 `keepout_mask.pgm` 并写对应 `keepout_mask.yaml`。
  2. 启动 `costmap_filter_info_server` 和另一个 `map_server` 加载掩码图。
  3. 在全局与局部代价地图的 `plugins` 中加入 `keepout_filter`（或 `speed_filter`）。

### 5.3 航点跟踪（Waypoint Following）

* **功能**：让机器人依次经过一组预设坐标点（如巡检任务），支持在每个航点停顿或执行自定义动作（拍照、触发机械臂）。
* **核心节点**：`nav2_waypoint_follower`，接收 `FollowWaypoints` Action 请求；可通过 `waypoint_task_executor_plugin` 扩展到达航点后的动作插件（默认自带 `WaitAtWaypoint` 停顿插件）。

### 5.4 其他实用教程速览

* **动态目标跟踪（Dynamic Object Following）**：修改行为树，去掉到达目标点即停止的逻辑，持续订阅动态目标位姿实现跟随。
* **与 Gazebo / Webots 集成**：重点注意所有节点必须统一设置 `use_sim_time: True`，同步使用仿真时钟 `/clock`，否则必然报 TF 时间戳不匹配错误。
* **使用旋钮/手柄遥控 + 导航共存**：通过 `twist_mux` 节点管理速度优先级（急停 > 手柄遥控 > Nav2 自动导航）。

---

## 6. 插件教程（Plugin Tutorials）

Nav2 几乎所有核心功能都通过 `pluginlib` 动态加载，不需要改 Nav2 核心源码即可替换算法。

### 6.1 支持插件化的五大接口

| 插件类型       | C++ 基类                     | 常见用途                  |
|:---------- |:-------------------------- |:--------------------- |
| **全局规划器**  | `nav2_core::GlobalPlanner` | 自定义 A\*、RRT\* 等路径搜索算法 |
| **局部控制器**  | `nav2_core::Controller`    | 自定义轨迹跟踪、避障控制律         |
| **恢复行为**   | `nav2_core::Behavior`      | 自定义脱困动作（如鸣笛、云台扫描）     |
| **代价地图图层** | `nav2_costmap_2d::Layer`   | 接入超声波、虚拟墙、语义障碍物层      |
| **路径平滑器**  | `nav2_core::Smoother`      | 自定义样条曲线平滑优化           |

### 6.2 标准插件开发 4 步曲

1. **继承基类并实现虚函数**：例如写全局规划器需实现 `configure()`、`activate()`、`deactivate()`、`cleanup()` 和核心计算函数 `createPlan(start, goal)`。

2. **导出插件宏**：在 `.cpp` 文件末尾添加：
   
   ```cpp
   #include "pluginlib/class_list_macros.hpp"
   PLUGINLIB_EXPORT_CLASS(
     my_namespace::MyPlanner,
     nav2_core::GlobalPlanner
   )
   ```

3. **编写描述文件 `global_planner_plugin.xml`**：
   
   ```xml
   <library path="my_planner_lib">
     <class type="my_namespace::MyPlanner"
            base_class_type="nav2_core::GlobalPlanner">
       <description>自定义全局规划器</description>
     </class>
   </library>
   ```

4. **注册并配置**：在 `CMakeLists.txt` 中调用 `pluginlib_export_plugin_description_file(nav2_core global_planner_plugin.xml)`，编译后在 `nav2_params.yaml` 的 `plugin:` 填入类名即可调用。

---

## 7. 配置指南（Configuration Guide）

整个导航栈的参数全集中在 `nav2_params.yaml`，检查时常问各模块关键参数的作用：

### 7.1 AMCL 定位核心参数

```yaml
amcl:
  ros__parameters:
    use_sim_time: True
    alpha1: 0.2 # 旋转引起的旋转噪声
    alpha2: 0.2 # 平移引起的旋转噪声
    alpha3: 0.2 # 平移引起的平移噪声
    alpha4: 0.2 # 旋转引起的平移噪声
    base_frame_id: "base_footprint"
    odom_frame_id: "odom"
    global_frame_id: "map"
    laser_model_type: "likelihood_field"
    max_beams: 60 # 每次更新使用的激光束数量
    min_particles: 500
    max_particles: 2000
    scan_topic: scan
    set_initial_pose: false # 设为 true 可免手动点初始位姿
```

### 7.2 控制器与规划器参数

```yaml
controller_server:
  ros__parameters:
    use_sim_time: True
    controller_frequency: 20.0 # 控制指令输出频率 (Hz)
    failure_tolerance: 0.3     # 连续失败多久判定控制异常
    progress_checker_plugin: "progress_checker"
    goal_checker_plugins: ["general_goal_checker"]
    controller_plugins: ["FollowPath"]
    progress_checker:
      plugin: "nav2_controller::SimpleProgressChecker"
      required_movement_radius: 0.5 # 规定时间内至少移动距离
      movement_time_allowance: 10.0 # 判断卡住的时间阈值 (秒)
    general_goal_checker:
      plugin: "nav2_controller::SimpleGoalChecker"
      xy_goal_tolerance: 0.25   # 到达终点的位置误差容忍 (米)
      yaw_goal_tolerance: 0.25  # 到达终点的朝向误差容忍 (弧度)
    FollowPath:
      plugin: "dwb_core::DWBLocalPlanner"
      max_vel_x: 0.26
      min_vel_x: 0.0
      max_vel_theta: 1.0
      acc_lim_x: 2.5
      acc_lim_theta: 3.2

planner_server:
  ros__parameters:
    use_sim_time: True
    expected_planner_frequency: 20.0
    planner_plugins: ["GridBased"]
    GridBased:
      plugin: "nav2_navfn_planner/NavfnPlanner"
      tolerance: 0.5   # 终点不可达时允许的最近近似距离
      use_astar: false # false=Dijkstra, true=A*
```

### 7.3 全局与局部代价地图（Costmap 2D）

* **两者核心区别**：
  * **全局代价地图（`global_costmap`）**：坐标系为 `map`，尺寸与静态地图一致，包含 `static_layer` + `obstacle_layer` + `inflation_layer`，用于全局路径规划。
  * **局部代价地图（`local_costmap`）**：坐标系为 `odom`，设置 `rolling_window: true`（跟随机器人移动的局部窗口，如 $3\text{ m} \times 3\text{ m}$），不含静态地图层，更新频率更高（$5\sim 10\text{ Hz}$），用于实时动态避障。

```yaml
local_costmap:
  local_costmap:
    ros__parameters:
      update_frequency: 5.0
      publish_frequency: 2.0
      global_frame: odom
      robot_base_frame: base_link
      rolling_window: true
      width: 3
      height: 3
      resolution: 0.05
      robot_radius: 0.22
      plugins: ["voxel_layer", "inflation_layer"]
      inflation_layer:
        plugin: "nav2_costmap_2d::InflationLayer"
        cost_scaling_factor: 3.0
        inflation_radius: 0.55
      voxel_layer:
        plugin: "nav2_costmap_2d::VoxelLayer"
        enabled: True
        observation_sources: scan
        scan:
          topic: /scan
          max_obstacle_height: 2.0
          clearing: True # 允许用激光射线清除已移走的动态障碍物
          marking: True  # 允许用激光点标记新障碍物
          data_type: "LaserScan"
          raytrace_max_range: 3.0
          obstacle_max_range: 2.5

global_costmap:
  global_costmap:
    ros__parameters:
      update_frequency: 1.0
      publish_frequency: 1.0
      global_frame: map
      robot_base_frame: base_link
      robot_radius: 0.22
      resolution: 0.05
      track_unknown_space: true
      plugins:
        - "static_layer"
        - "obstacle_layer"
        - "inflation_layer"
      static_layer:
        plugin: "nav2_costmap_2d::StaticLayer"
        map_subscribe_transient_local: True
      obstacle_layer:
        plugin: "nav2_costmap_2d::ObstacleLayer"
        enabled: True
        observation_sources: scan
        scan:
          topic: /scan
          clearing: True
          marking: True
          data_type: "LaserScan"
      inflation_layer:
        plugin: "nav2_costmap_2d::InflationLayer"
        cost_scaling_factor: 3.0
        inflation_radius: 0.55
```

---

## 8. 调整指南（Tuning Guide）

### 8.1 代价地图代价值体系（0 ~ 255）

理解代价地图的数值分级是调参基础：

* `0`（Free）：完全自由空间，无碰撞风险。
* `1 ~ 127`：低代价膨胀区，允许通行但尽量远离。
* `128 ~ 252`：高代价膨胀区（中心点落入此区但机器人外轮廓尚未碰壁）。
* `253`（Inscribed）：内切圆碰撞区（机器人中心一旦进入此栅格，外轮廓必然擦碰障碍物）。
* `254`（Lethal）：致命障碍物栅格（激光直接打到的实体障碍）。
* `255`（No Information）：未知区域。

### 8.2 高频现场问题调参指南

1. **机器人过不去窄门 / 走廊**：
   * 减小 `robot_radius`（确认实际尺寸）或调小 `                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     `（但必须保持 `inflation_radius > robot_radius`）。
   * 适当**增大** `cost_scaling_factor`（如从 `3.0` 调到 `5.0`），让高代价值迅速衰减，机器人就不会因为“怕靠近门框”而拒绝穿过。
2. **机器人原地转圈 / 震荡犹豫不前**：
   * 检查 DWB 控制器里的轨迹打分权重（Critics），适当调高 `PathAlign.scale`（贴合全局路径）和 `GoalAlign.scale`，调低 `ObstacleFootprint.scale`。
   * 检查 `xy_goal_tolerance` 和 `yaw_goal_tolerance` 是否设得过小，导致机器人反复微调对不准终点。
3. **阿克曼（类车）底盘专属调整**：
   * 阿克曼车不能原地旋转，必须：
     1. 规划器换为 `SmacPlannerHybrid`，设置 `minimum_turning_radius`（最小转弯半径）。
     2. 控制器换为 `RegulatedPurePursuitController`。
     3. 在行为树 XML 中删除 `<Spin/>` 节点，只保留 `<BackUp/>` 倒车脱困。

---

## 9. Nav2 行为树（Nav2 Behavior Trees）

### 9.1 常用控制流节点（Control Nodes）

* **`PipelineSequence`**：流水线序列。依次执行子节点，只要有一个返回 `FAILURE` 就整体失败；若前者 `SUCCESS`、后者 `RUNNING`，下一次 tick 会重新执行前面所有节点（实现了**一边按频率重规划路径，一边持续跟踪路径**）。
* **`RecoveryNode`**：恢复节点（固定 2 个子节点）。先执行第 1 个（正常导航分支）；一旦第 1 个失败，就触发第 2 个（恢复分支），恢复成功后重新重试第 1 个，最多重试 `number_of_retries` 次。
* **`RateController`**：频率限制装饰器，控制子节点按指定频率（如 `hz="1.0"` 每秒 1 次）触发，避免全局规划器高频占用 CPU。
* **`RoundRobin`**：轮询节点。每次被触发时按顺序依次尝试不同恢复动作（第 1 次清地图 $\rightarrow$ 第 2 次旋转 $\rightarrow$ 第 3 次等待 $\rightarrow$ 第 4 次后退）。

### 9.2 完整核心行为树 XML 示例

```xml
<root main_tree_to_execute="MainTree">
  <BehaviorTree ID="MainTree">
    <RecoveryNode number_of_retries="6"
                  name="NavigateRecovery">
      <!-- 主分支：1Hz重规划 + 跟随路径 -->
      <PipelineSequence name="NavigateWithReplanning">
        <RateController hz="1.0">
          <RecoveryNode number_of_retries="1"
                        name="ComputePathToPose">
            <ComputePathToPose
              goal="{goal}"
              path="{path}"
              planner_id="GridBased"/>
            <ClearEntireCostmap
              name="ClearGlobalCostmap-Context"
              service_name="global_costmap/clear_entirely_global_costmap"/>
          </RecoveryNode>
        </RateController>
        <RecoveryNode number_of_retries="1"
                      name="FollowPath">
          <FollowPath
            path="{path}"
            controller_id="FollowPath"/>
          <ClearEntireCostmap
            name="ClearLocalCostmap-Context"
            service_name="local_costmap/clear_entirely_local_costmap"/>
        </RecoveryNode>
      </PipelineSequence>

      <!-- 兜底恢复分支：清地图 -> 旋转 -> 等待 -> 后退 -->
      <ReactiveFallback name="RecoveryFallback">
        <GoalUpdated/>
        <RoundRobin name="RecoveryActions">
          <Sequence name="ClearingActions">
            <ClearEntireCostmap
              service_name="local_costmap/clear_entirely_local_costmap"/>
            <ClearEntireCostmap
              service_name="global_costmap/clear_entirely_global_costmap"/>
          </Sequence>
          <Spin spin_dist="1.57"/>
          <Wait wait_duration="5"/>
          <BackUp
            backup_dist="0.30"
            backup_speed="0.05"/>
        </RoundRobin>
      </ReactiveFallback>
    </RecoveryNode>
  </BehaviorTree>
</root>
```

---

## 10. 导航插件（Navigation Plugins）

选型对比速查（面试/检查常问“不同场景选什么规划器和控制器”）：

### 10.1 全局规划器对比

| 插件名                      | 核心算法           | 适用底盘    | 特点                  |
|:------------------------ |:-------------- |:------- |:------------------- |
| **`NavfnPlanner`**       | Dijkstra / A\* | 圆形差分轮   | 计算最快，路径贴边但可能不够平滑    |
| **`SmacPlanner2D`**      | 代价感知 2D A\*    | 圆形差分轮   | 考虑代价地图梯度，走通道中间，路径平滑 |
| **`SmacPlannerHybrid`**  | 混合 A\*（SE2）    | 阿克曼/类车  | 严格满足最小转弯半径，支持倒车规划   |
| **`SmacPlannerLattice`** | 状态晶格搜索         | 任意非完整约束 | 支持自定义运动原语，适合复杂异形车   |
| **`ThetaStarPlanner`**   | 任意角度 A\*       | 差分/全向轮  | 摆脱 8 邻域网格限制，空旷处拉直线  |

### 10.2 局部控制器对比

| 插件名                          | 核心算法     | 适用场景      | 特点                       |
|:---------------------------- |:-------- |:--------- |:------------------------ |
| **`DWBLocalPlanner`**        | 动态窗口法    | 通用差分/全向轮  | 采样速度空间并用多维 Critic 打分，最经典 |
| **`RegulatedPurePursuit`**   | 调节纯跟踪    | 阿克曼 / 高速车 | 弯道和近障自动减速，计算轻量鲁棒         |
| **`MPPIController`**         | 模型预测路径积分 | 复杂动态避障    | 采样数千条轨迹加权最优，轨迹极度丝滑       |
| **`RotationShimController`** | 旋转垫片控制器  | 差分轮原地调头   | 起步先原地转向对齐路径方向，再交给主控制器    |

---

## 11. 迁移指南（Migration Guides）

### 11.1 从 ROS 1 `move_base` 迁移到 Nav2

* **架构重构**：`move_base` 是单一巨无霸节点（全局/局部规划器作为类插件塞在一个进程里）；Nav2 拆分为多个独立进程/组件节点，统一由 `LifecycleManager` 管理启停。
* **状态机 $\rightarrow$ 行为树**：`move_base` 写死了“规划 $\rightarrow$ 控制 $\rightarrow$ 旋转恢复”的状态跳转逻辑；Nav2 用 XML 行为树自由编排逻辑，无需重新编译 C++。
* **插件基类变更**：
  * `nav_core::BaseGlobalPlanner` $\rightarrow$ `nav2_core::GlobalPlanner`
  * `nav_core::BaseLocalPlanner` $\rightarrow$ `nav2_core::Controller`
  * `nav_core::RecoveryBehavior` $\rightarrow$ `nav2_core::Behavior`

### 11.2 ROS 2 跨版本升级要点（Foxy $\rightarrow$ Galactic $\rightarrow$ Humble）

* **恢复服务器更名**：Foxy/Galactic 中的 `nav2_recoveries`（`recoveries_server`）在 Humble 中正式更名为 **`nav2_behaviors`（`behavior_server`）**，配置文件节点名需同步修改。
* **新增组件**：Humble 正式引入 `smoother_server`（路径平滑服务器）和 `MPPIController`（高性能局部控制器）。

---

## 12. 简单控制命令 API（Simple Commander API）

`nav2_simple_commander` 是官方提供的 Python 3 封装库，无需手写复杂的 Action 客户端即可用几十行代码控制机器人完成单点导航、多航点巡检和动态避障。

### 12.1 常用核心方法速查

* `nav.setInitialPose(pose)`：设置初始位姿（替代手动点 RViz2 的 `2D Pose Estimate`）。
* `nav.waitUntilNav2Active()`：阻塞等待直到 AMCL 定位就绪且所有 Nav2 生命周期节点激活。
* `nav.goToPose(pose)`：发送单点导航目标（异步非阻塞）。
* `nav.goThroughPoses([pose1, pose2, ...])`：平滑连续穿过多个中间点（不停顿）。
* `nav.followWaypoints([pose1, pose2, ...])`：依次到达每个航点（每到一个点判定到达并可触发任务）。
* `nav.isTaskComplete()` / `nav.getFeedback()` / `nav.getResult()` / `nav.cancelTask()`：任务状态查询、进度反馈与取消。

### 12.2 多航点巡检完整 Python 示例

```python
import rclpy
from geometry_msgs.msg import PoseStamped
from nav2_simple_commander.robot_navigator import (
    BasicNavigator,
    TaskResult,
)

def create_pose(nav, x, y, w=1.0):
    pose = PoseStamped()
    pose.header.frame_id = 'map'
    pose.header.stamp = (
        nav.get_clock().now().to_msg()
    )
    pose.pose.position.x = float(x)
    pose.pose.position.y = float(y)
    pose.pose.orientation.w = float(w)
    return pose

def main():
    rclpy.init()
    nav = BasicNavigator()

    # 1. 设置初始位姿并等待 Nav2 激活
    init_pose = create_pose(nav, 0.0, 0.0, 1.0)
    nav.setInitialPose(init_pose)
    nav.waitUntilNav2Active()

    # 2. 构建 3 个巡检航点列表
    waypoints = [
        create_pose(nav, 1.5, 0.0),
        create_pose(nav, 1.5, 2.0),
        create_pose(nav, 0.0, 2.0),
    ]

    # 3. 启动多航点巡检
    nav.followWaypoints(waypoints)

    # 4. 实时监控当前正在前往第几个航点
    while not nav.isTaskComplete():
        fb = nav.getFeedback()
        if fb:
            idx = fb.current_waypoint + 1
            total = len(waypoints)
            print(f'正在前往第 {idx}/{total} 个航点')

    # 5. 检查最终执行结果
    res = nav.getResult()
    if res == TaskResult.SUCCEEDED:
        print('全部航点巡检完成！')
    elif res == TaskResult.CANCELED:
        print('巡检任务被取消！')
    elif res == TaskResult.FAILED:
        print('巡检任务失败！')

    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 12.3 终端命令行直接发送导航目标

```bash
ros2 action send_goal \
  /navigate_to_pose \
  nav2_msgs/action/NavigateToPose \
  "{pose: {header: {frame_id: 'map'}, \
    pose: {position: {x: 1.5, y: 0.5}, \
    orientation: {w: 1.0}}}}"
```

---

## 附录：目录末尾其余章节 & 现场排查命令

* **Humble工作计划 / 参与其中 / 关于和联系 / 机器人使用**：分别为 Humble 版本路线图、开源贡献与文档翻译协作指南、开发团队联系方式及真实商用/科研机器人落地案例展示。

* **现场检查必备排错命令**：
  
  ```bash
  # 1. 查看活跃节点是否齐全
  ros2 node list
  
  # 2. 检查生命周期状态（正常应为 active [3]）
  ros2 lifecycle get /bt_navigator
  ros2 lifecycle get /controller_server
  ros2 lifecycle get /planner_server
  
  # 3. 检查速度指令输出与雷达数据频率
  ros2 topic echo /cmd_vel
  ros2 topic hz /scan
  ```

0你要不写成word把，不用tree了，只需要用一级二级三级等标题就行