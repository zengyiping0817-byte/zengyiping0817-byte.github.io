# Nav2 导航框架实操与调参指南（Vanguard 2027 哨兵/全向导航工程版）

本指南结合你当前工作空间（`pb2025_sentry_nav`、`pb_nav2_plugins`、`pb_omni_pid_pursuit_controller`、`z-localization`、`zloc_bridge`、`rmu_gazebo_simulator`）的实际架构编写。重点覆盖**文件定位、定制插件与通用 Nav2 核心参数解析、以及常见故障症状的精准调参对照表**。

---

## 一、 工程关键配置文件与入口速查

在实验室现场被要求“改参数”或“看配置”时，第一时间去以下路径找对应文件：

| 用途               | 关键文件路径                                                                                                                                                             | 说明                                |
|:---------------- |:------------------------------------------------------------------------------------------------------------------------------------------------------------------ |:--------------------------------- |
| **仿真 Nav2 核心参数** | `pb2025_sentry_nav/pb2025_nav_bringup/config/simulation/nav2_params_rmuc_2027.yaml`<br>`pb2025_sentry_nav/pb2025_nav_bringup/config/simulation/nav2_params.yaml`   | 仿真环境下的规划器、控制器、代价地图与恢复行为参数         |
| **实车 Nav2 核心参数** | `pb2025_sentry_nav/pb2025_nav_bringup/config/reality/nav2_params.yaml`                                                                                             | 实车部署时的参数配置（速度上限、传感器话题与滤波通常更保守）    |
| **定位后端参数**       | `pb2025_sentry_nav/pb2025_nav_bringup/config/simulation/zloc_backend.yaml`<br>`z-localization/config/backend.yaml` & `lio.yaml`                                    | 3D 定位与重定位配置（替代了传统 2D 导航中的 `amcl`） |
| **行为树（BT）调度逻辑**  | `pb2025_sentry_nav/pb2025_nav_bringup/behavior_trees/navigate_to_pose_w_replanning_and_recovery.xml`<br>`.../navigate_through_poses_w_replanning_and_recovery.xml` | 决定重规划频率、失败后的恢复动作顺序（如调用自定义后退插件）    |
| **启动入口（Launch）** | `pb2025_sentry_nav/pb2025_nav_bringup/launch/rm_navigation_simulation_launch.py`<br>`.../rm_navigation_reality_launch.py`<br>`rmu_gazebo_simulator/scripts/sim.sh` | 仿真与实车一键拉起脚本                       |

### 修改与验证的标准操作流

1. **确认编译方式**：工作空间编译时尽量使用 `colcon build --symlink-install`，确保修改 `src/` 下的 `.yaml` 后无需重新编译即可在下次启动时生效。

2. **重启验证**：修改 `.yaml` 后重启导航节点，并在终端确认参数已真正加载：
   
   ```bash
   # 查看控制器节点当前加载的所有参数
   ros2 param list /controller_server
   # 查询具体参数值（注意 FollowPath 命名空间）
   ros2 param get /controller_server FollowPath.max_vel_x
   ```

3. **实时监控指令输出**：
   
   ```bash
   ros2 topic echo /cmd_vel
   ```

---

## 二、 核心模块与定制插件参数深度解析

你的工程与标准 Nav2 教程有三个核心差异：**使用了全向 PID 追踪控制器（或 DWB）、引入了自定义体素/强度代价层与自由空间后退插件、使用 3D LIO + `z-localization` 提供位姿而非 `amcl`**。

### 1. 代价地图与膨胀层（`global_costmap` / `local_costmap`）

* `global_costmap`：全局静态地图层 + 障碍层 + 膨胀层（`rolling_window: false`），负责全局路径规划。
* `local_costmap`：以机器人为中心的局部滑动窗口（`rolling_window: true`），负责实时局部避障与动态障碍物响应。

| 参数名称                                | 所属层级              | 核心作用                         | 调大后的影响                      | 调小后的影响                         |
|:----------------------------------- |:----------------- |:---------------------------- |:--------------------------- |:------------------------------ |
| `update_frequency`                  | Costmap 顶层        | 内部传感器更新频率（Hz）                | 动态障碍物刷新极快，CPU 占用升高          | 节省算力，但对突发移动敌人/障碍反应迟钝           |
| `publish_frequency`                 | Costmap 顶层        | 向 RViz2 发布可视化的频率（Hz）         | RViz2 刷新丝滑                  | 降低通信带宽，不影响实际避障逻辑               |
| `resolution`                        | Costmap 顶层        | 栅格边长（米/格，常见 `0.05`）          | 地图粗糙、计算快，窄通道容易被堵死           | 地图精细，算力开销呈平方级上升                |
| `robot_radius` / `footprint`        | Costmap 顶层        | 机器人外接圆半径或多边形顶点坐标             | 碰撞判定更保守，安全余量大               | 容易贴边，存在装甲板或车体边角刮蹭风险            |
| `inflation_radius`                  | `inflation_layer` | 障碍物向外膨胀的安全缓冲总半径（米）           | 远离墙壁与地形边缘，窄门/窄桥难通过          | 允许紧贴障碍物通行，易过窄道但擦碰风险高           |
| `cost_scaling_factor`               | `inflation_layer` | 膨胀区内代价值随距离衰减的陡峭程度            | 代价衰减**极快**，高代价区紧贴障碍物，路径敢往里靠 | 代价衰减**很慢**，整片膨胀区都很“危险”，机器人远远绕行 |
| `obstacle_range` / `raytrace_range` | 障碍层 / 体素层         | 障碍物标记最大距离 / 射线清除动态障碍的最大距离（米） | 视野远，但远处噪点易误标记为障碍；清除范围大      | 只关心近处障碍，视野外残留的动态障碍可能清除不掉       |

> **膨胀层公式与避坑要点**：
> $$\text{Cost}(d) = \exp\left(-1.0 \times \text{cost\_scaling\_factor} \times (d - \text{inscribed\_radius})\right) \times (\text{LETHAL\_COST} - 1)$$
> 
> * **常见误区**：调大 `cost_scaling_factor` 会让代价值下降得更快，从而让机器人**更敢贴近障碍物**；调小该值才会让机器人离障碍物更远。
> * **定制插件提示（`pb_nav2_plugins::IntensityVoxelLayer`）**：若配置文件中启用了 `intensity_voxel_layer`，需重点关注点云高度过滤（`min_obstacle_height`、`max_obstacle_height`）及强度/地面分割阈值，防止把斜坡（如 RM 赛场中心高地/公路斜坡）误判为不可通行的墙壁。

### 2. 全局路径规划器（`planner_server` - `NavfnPlanner` / `SmacPlanner`）

| 参数名称            | 核心作用                                 | 调试建议与典型现象                                |
|:--------------- |:------------------------------------ |:---------------------------------------- |
| `tolerance`     | 终点容差半径（米）。当目标点落在障碍物边缘时，允许规划到附近可行点    | 设为 `0.0` 时，点在墙边会直接规划失败；建议设 `0.2 ~ 0.5`   |
| `use_astar`     | `true` 使用 A\* 算法，`false` 使用 Dijkstra | 赛场地图建议 `true`（搜索更快）；若出现奇怪绕路可对比测试 `false` |
| `allow_unknown` | 是否允许全局路径穿过未知（灰色）区域                   | 已知赛场地图导航必须设为 `false`，防止规划进未扫描的死胡同        |

### 3. 局部控制器（`controller_server`）

你的工程中同时具备自定义全向追踪控制器（`pb_omni_pid_pursuit_controller`）及标准 Nav2 控制器配置，调试时请根据 `.yaml` 中 `FollowPath.plugin` 实际挂载的插件对号入座：

#### 情况 A：全向 PID 追踪控制器（`pb_omni_pid_pursuit_controller`）

专为全向轮/麦轮底盘设计，支持底盘全向平移与云台/小陀螺解耦控制（配合 `fake_vel_transform` 或 `chassis_cmd_world`）：

| 参数类别                | 典型参数关注点                                                        | 调参逻辑与现场表现                                   |
|:------------------- |:-------------------------------------------------------------- |:------------------------------------------- |
| **前瞻距离（Lookahead）** | `lookahead_dist` / `min_lookahead_dist` / `max_lookahead_dist` | 过小会导致路径跟踪剧烈震荡（画龙）；过大会导致转弯“切内角”直接撞上墙角        |
| **PID 增益**          | 线速度 / 角速度 / 横向误差的 `kp`、`ki`、`kd`                               | `kp` 过大会过冲震荡，`kp` 过小响应肉、跟不上路径；`kd` 用于抑制超调   |
| **速度与加速度限幅**        | `max_linear_vel` / `max_angular_vel` / 加速度限制                   | 需与底盘功率限制、定位系统（LIO）能承受的最大角速度匹配               |
| **小陀螺/速度变换兼容**      | 关注 `fake_vel_transform` 中的坐标系与 `odom` 对齐                       | 若开启小陀螺或云台跟随，需确认 `cmd_vel` 是在底盘系还是世界系/云台系下解算 |

#### 情况 B：DWB 局部规划器（`dwb_core::DWBLocalPlanner`）

| 参数名称                                        | 核心作用                                       | 调参逻辑与现场表现                                             |
|:------------------------------------------- |:------------------------------------------ |:----------------------------------------------------- |
| `max_vel_x` / `max_vel_y` / `min_vel_x`     | $X/Y$ 轴最大/最小线速度（m/s）                       | 全向底盘可设置 `max_vel_y` 实现横移避障；差速底盘 `max_vel_y` 必须为 `0.0` |
| `max_vel_theta`                             | 最大旋转角速度（rad/s）                             | 过大易导致 Mid-360 点云运动畸变或 LIO 退化，建议 `1.5 ~ 3.0` 之间测试      |
| `acc_lim_x` / `acc_lim_y` / `acc_lim_theta` | 各轴最大加速度（$\text{m/s}^2$ 或 $\text{rad/s}^2$） | 起步打滑或急停晃动严重时调小                                        |
| `xy_goal_tolerance` / `yaw_goal_tolerance`  | 到达终点的位置（米）与偏航角（弧度）误差阈值                     | 过小会导致终点原地反复微调转圈；建议位置 `0.15 ~ 0.25`，角度 `0.15 ~ 0.3`    |
| `PathAlign.scale` / `PathDist.scale`        | 轨迹贴合全局路径的权重                                | 调大后机器人严格贴线走，但绕障灵活性下降                                  |
| `GoalDist.scale`                            | 驱使机器人向目标点前进的权重                             | 权重太小机器人会“犹豫不前”；太大会忽略局部绕障直接顶向障碍物                       |
| `BaseObstacle.scale`                        | 惩罚靠近代价地图高代价区的权重                            | 调大后避障极其谨慎，宁可大绕弯也不擦边                                   |

### 4. 行为树与恢复行为（`behavior_server` & `pb_nav2_plugins`）

* **自定义后退插件（`pb_nav2_plugins::BackUpFreeSpace`）**：当机器人被卡在障碍物边缘或前方无可行路径时，传统 `BackUp` 只是盲目直线后退（容易退进身后墙体），而 `BackUpFreeSpace` 会结合代价地图向**自由空间方向**安全后退脱离卡死。
* **核心参数**：`backup_dist`（后退距离）、`backup_speed`（后退速度）、`time_allowance`（超时时间）。如果发现机器人一卡住就退太远，直接调小 `backup_dist`。

---

## 三、 机器人调试“症状 -> 根因 -> 调参对策”全对照表

现场调试或被老师/学长出题排错时，直接按机器人表现出来的现象查下表：

| 现象编号     | 机器人现场异常现象                                                                    | 最可能的根因分析                                       | 具体要修改的参数 / 排查动作                                                                                                                                                                                                     |
|:-------- |:---------------------------------------------------------------------------- |:---------------------------------------------- |:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **现象 1** | **宽敞通道正常，但卡在窄门、桥洞或狭窄走廊口不敢进**                                                 | 膨胀半径过大，两侧门框的膨胀区在中间连成了高代价/致命代价区，规划器认为“路被堵死”     | 1. 适当**减小** `global_costmap` 和 `local_costmap` 中的 `inflation_radius`（如从 `0.55` 降至 `0.35`）<br>2. 适当**增大** `cost_scaling_factor`（如从 `3.0` 调至 `5.0`），压缩高代价区宽度<br>3. 核对 `robot_radius` / `footprint` 是否设得比实际车体大太多       |
| **现象 2** | **过弯或绕障时频繁擦碰墙角、装甲板刮到障碍物**                                                    | 膨胀半径过小、衰减过快，或前瞻距离过大导致“切内角”                     | 1. **增大** `inflation_radius`，或**减小** `cost_scaling_factor` 让机器人提前远离墙面<br>2. 核实 `footprint` 多边形尺寸是否真实包住了车体最外缘<br>3. 若用追踪控制器，适当**减小** `lookahead_dist`；若用 DWB，**增大** `BaseObstacle.scale`                             |
| **现象 3** | **走直线或跟踪路径时左右扭动、一顿一顿（“画龙”）**                                                 | 追踪前瞻距离过短、PID 比例增益过高，或速度/加速度限制不匹配               | 1. 若用追踪控制器：**增大** `lookahead_dist`（或 `min_lookahead_dist`），**减小**横向/角速度 `kp`<br>2. 若用 DWB：**减小** `acc_lim_theta` 和 `max_vel_theta`，平衡 `PathAlign.scale` 与 `PathDist.scale`<br>3. 检查控制频率 `controller_frequency` 是否稳定 |
| **现象 4** | **快到目标点时在终点附近原地打转、反复前后微调停不下来**                                               | 到达判定阈值（Tolerance）严于底盘实际控制精度，导致无限震荡修正           | 1. **增大** `xy_goal_tolerance`（如从 `0.05` 放宽至 `0.15 ~ 0.25`）<br>2. **增大** `yaw_goal_tolerance`（如从 `0.05` 放宽至 `0.2 ~ 0.3` rad）<br>3. 若终点朝向不重要（如哨兵巡逻点），可适当降低 `RotateToGoal.scale` 或关闭精确朝向对齐                             |
| **现象 5** | **遇到斜坡（如赛场高地坡道）被当成一堵墙，死活不肯上坡**                                               | 3D 点云转 2D 激光或体素层把斜坡点云投影成了障碍物                   | 1. 检查 `pointcloud_to_laserscan` 的 `min_height` / `max_height`（抬高最小高度阈值，滤除坡面点）<br>2. 检查 `intensity_voxel_layer` 的 `min_obstacle_height` 与坡度/地形分析（`terrain_analysis`）阈值<br>3. 确认静态 `.pgm` 地图中坡道区域没有被涂成黑色障碍物           |
| **现象 6** | **动态障碍物（如移动的敌方机器人）走开后，地图上还留着一串“鬼影”，导致机器人绕着空气走**                              | 障碍层只标记了障碍，但射线清除（Raytrace）未生效或更新频率过低            | 1. 确认 `local_costmap` 中障碍层开启了 `clearing: true` 且 `raytrace_range` 大于 `obstacle_range`<br>2. 检查 `inf_is_valid: true`（激光雷达无回波的无穷远方向才能用于清除中间的旧障碍）<br>3. 适当提高 `local_costmap` 的 `update_frequency`                      |
| **现象 7** | **发出 Nav2 Goal 后机器人纹丝不动，终端报 `No valid control` 或 `Failed to make progress`** | 机器人自身被判定处在“致命代价区”内（常见于雷达扫到自己车体支架），或 TF 断连      | 1. 在 RViz2 中查看 `Local Costmap`，确认车体中心周围没有被红色/紫色致命栅格包围<br>2. 检查自滤波节点（如 `zloc_bridge/scripts/cloud_self_filter.py`）或激光 `min_range` 是否正常过滤了自身车体<br>3. 检查 `map -> odom -> base_link` 的 TF 变换是否超时断开                      |
| **现象 8** | **导航过程中机器人突然瞬移、路径瞬间乱跳或直接撞墙**                                                 | 定位模块（`point_lio` / `z-localization`）发生退化或重定位跳变 | 1. 检查 `max_vel_theta` 是否过大导致激光扫描畸变<br>2. 运行 `zloc_pose_check.py` / `check_map_alignment.py` 检查点云地图与 2D 栅格地图是否对齐<br>3. 检查 `zloc_backend.yaml` 中的配准质量阈值与重定位触发条件                                                       |

---

## 四、 现场快速诊断命令清单（直接复制使用）

当现场出现异常、需要迅速定位是哪一环出问题时，按顺序执行以下命令：

```bash
# 1. 检查 Nav2 核心生命周期节点是否全部处于 active 状态
ros2 lifecycle get /planner_server
ros2 lifecycle get /controller_server
ros2 lifecycle get /behavior_server
ros2 lifecycle get /bt_navigator

# 2. 检查 TF 树是否完整（确认 map -> odom -> base_link 无断连）
ros2 run tf2_ros tf2_echo map base_link

# 3. 检查定位与底层控制数据流是否正常
ros2 topic hz /odom
ros2 topic echo /cmd_vel --once

# 4. 利用本工程自带脚本快速检查定位与地图对齐状态
# （位于 zloc_bridge/scripts/ 目录下）
ros2 run zloc_bridge zloc_pose_check.py
ros2 run zloc_bridge check_map_alignment.py
```