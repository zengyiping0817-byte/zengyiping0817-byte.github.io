# Vanguard 2027 导航工作空间目录功能与调车作用详解

> **说明**：本版本使用层级缩进列表呈现目录结构与调车作用，按目录深度逐级缩进，方便快速浏览各包、子目录和关键文件在仿真与真机调车中的用途。

## 一、 调车核心速查

* **仿真联调主链路**
  * 修改 `rmu_gazebo_simulator/rmu_gazebo_simulator/config/gz_world.yaml` 选择赛场（如 `rmuc_2027`），启动 `bringup_sim.launch.py` 拉起仿真环境。
  * 启动 `pb2025_nav_bringup/launch/rm_navigation_simulation_launch.py` 跑导航，调参重点看 `config/simulation/nav2_params_rmuc_2027.yaml` 与 `zloc_backend.yaml`。
* **真机部署与标定主链路**
  * 核对 `pb2025_robot_description/params/robot_description.yaml` 传感器外参，配置 `pb2025_nav_bringup/config/reality/mid360_user_config.json` 雷达网络，用 `zloc_bridge/scripts/cloud_self_filter.py` 过滤自车遮挡点云。
  * 启动 `pb2025_nav_bringup/launch/rm_navigation_reality_launch.py`，调参看 `config/reality/nav2_params.yaml`；斜坡/地形异常时重点排查 `terrain_analysis/src/terrainAnalysis.cpp`。

## 二、 工程目录层级说明（按缩进分级）

* **`chassis_cmd_world`** — 【调车核心】世界系/底盘系速度指令转换与测试包，用于验证底盘运动学映射与速度控制链路。
  
  * **`chassis_cmd_world`** — Python 源码子目录。
    * `__init__.py` — Python 包初始化文件。
    * `test_chassis_cmd_world.py` — 【调车脚本】底盘世界系控制测试脚本，调车初期可手动下发测试速度验证运动方向与通信。
  * `package.xml` — ROS 2 功能包清单与依赖声明。
  * **`resource`** — ament 资源索引目录。
    * `chassis_cmd_world` — ament 资源标记文件。
  * `setup.cfg` — Python setuptools 配置文件。
  * `setup.py` — Python 功能包构建与可执行入口注册脚本。

* **`pb2025_robot_description`** — 【调车核心】机器人 URDF/SDF 模型与传感器外参描述包，决定车体尺寸、雷达/相机安装位姿与仿真/真机模型一致性。
  
  * `CMakeLists.txt` — CMake 构建与资源安装脚本。
  * `dependencies.repos` — 依赖仓库版本清单。
  * **`env-hooks`** — 环境变量钩子目录。
    * `gazebo.dsv.in` — 【排错必看】Gazebo 环境变量模板，模型或贴图丢失时需检查路径是否生效。
  * **`launch`** — 模型启动脚本目录。
    * `robot_description_launch.py` — 【调车核心】启动 `robot_state_publisher` 发布 TF 树与机器人描述。
  * `package.xml` — ROS 2 功能包清单。
  * **`params`** — 模型参数目录。
    * `robot_description.yaml` — 【真机必调】传感器相对车体基准坐标系（如 `base_link`）的平移与旋转外参配置。
  * `README.md` — 模块说明文档。
  * **`resource`** — 模型网格、XMacro 模板与机器人描述目录。
    * **`models`** — 传感器与硬件模块模型目录。
      * **`industrial_camera`** — 工业相机模型目录。
        * **`meshes`** — 网格目录。
          * `industrial_camera.dae` — 工业相机三维外观网格。
        * `model.config` — 模型元信息配置。
        * `model.sdf` — 相机 SDF 模型定义。
        * `model.sdf.xmacro` — 相机参数化 XMacro 模板。
      * **`mid360`** — Livox Mid-360 激光雷达模型目录。
        * **`meshes`** — 网格目录。
          * `mid360.dae` — Mid-360 三维外观网格。
        * `model.config` — 模型元信息配置。
        * `model.sdf` — Mid-360 SDF 模型定义。
        * `model.sdf.xmacro` — Mid-360 参数化 XMacro 模板。
      * **`rplidar_a2`** — RPLIDAR A2 2D 雷达模型目录。
        * **`meshes`** — 网格目录。
          * `rplidar_a2.dae` — RPLIDAR A2 三维外观网格。
        * `model.config` — 模型元信息配置。
        * `model.sdf` — RPLIDAR A2 SDF 模型定义。
        * `model.sdf.xmacro` — RPLIDAR A2 参数化 XMacro 模板。
    * **`xmacro`** — 整车级 XMacro 组装模板目录。
      * `pb2025_infantry_robot.sdf.xmacro` — 步兵机器人仿真组装模板。
      * `pb2025_sentry_robot.sdf.xmacro` — 【调车核心】哨兵机器人仿真组装模板，用于核对车体结构与雷达挂载位姿。
      * `simulation_robot.sdf.xmacro` — 通用仿真机器人组装模板。
  * **`rviz`** — 模型可视化配置目录。
    * `visualize_robot.rviz` — 【调车辅助】单独检查机器人模型与 TF 关系的 RViz 配置。

* **`pb2025_sentry_nav`** — 【调车核心】哨兵导航主工程，整合启动脚本、YAML 参数、行为树、地图/点云、自定义插件、里程计、重定位与地形分析。
  
  * `CONTRIBUTING.md` — 代码贡献与开发规范。
  * **`costmap_transformer`** — 代价地图转换功能包。
    * `CMakeLists.txt` — CMake 构建脚本。
    * **`include`** — 头文件目录。
      * **`costmap_transformer`** — 模块头文件子目录。
        * `costmap_transformer.hpp` — 代价地图转换器类声明。
    * **`launch`** — 启动脚本目录。
      * `costmap_transformer_launch.py` — 启动代价地图转换节点的 launch 脚本。
    * `package.xml` — 功能包清单。
    * **`src`** — 源码目录。
      * `costmap_transformer.cpp` — 代价地图转换逻辑实现，地图话题或坐标系适配时排查。
  * `Dockerfile` — Docker 容器环境构建文件。
  * **`docs`** — 补充文档目录。
    * `disable_small_gicp_guide.md` — 【排错必看】禁用或切换 `small_gicp` 重定位的说明指南。
  * **`fake_vel_transform`** — 速度指令转换/伪造功能包。
    * `CMakeLists.txt` — CMake 构建脚本。
    * **`include`** — 头文件目录。
      * **`fake_vel_transform`** — 头文件子目录。
        * `fake_vel_transform.hpp` — 速度变换节点类声明。
    * **`launch`** — 启动脚本目录。
      * `fake_vel_transform_launch.py` — 启动速度变换节点的 launch 脚本。
    * `package.xml` — 功能包清单。
    * `README.md` — 模块说明。
    * **`src`** — 源码目录。
      * `fake_vel_transform.cpp` — 【调车辅助】速度变换实现，无底盘闭环或调试速度映射时使用。
  * **`ign_sim_pointcloud_tool`** — 仿真点云转换工具包。
    * `CMakeLists.txt` — CMake 构建脚本。
    * **`include`** — 头文件目录。
      * **`ign_sim_pointcloud_tool`** — 头文件子目录。
        * `point_cloud_converter.hpp` — 仿真点云转换器类声明。
    * `package.xml` — 功能包清单。
    * `README.md` — 工具说明。
    * **`src`** — 源码目录。
      * `point_cloud_converter.cpp` — 【调车排错】仿真点云字段、时间戳或坐标系转换实现。
  * `LICENSE` — 开源许可证。
  * **`livox_ros_driver2`** — 【真机必看】Livox 雷达 ROS 2 驱动包，负责 Mid-360/HAP 点云与 IMU 发布。
    * **`3rdparty`** — 第三方依赖目录。
      * **`rapidjson`** — JSON 解析库目录（含 `error`、`internal`、`msinttypes` 及各 `.h` 头文件）。
    * `CHANGELOG.md` — 变更记录。
    * **`cmake`** — CMake 辅助目录。
      * `version.cmake` — 版本配置。
    * `CMakeLists.txt` — CMake 构建脚本。
    * **`config`** — 雷达配置目录。
      * `display_point_cloud.rviz` — 点云显示 RViz 配置。
      * `HAP_config.json` — HAP 雷达配置。
      * `MID360_config.json` — Mid-360 雷达配置。
      * `mixed_HAP_MID360_config.json` — 混合雷达配置。
    * **`launch`** — 启动脚本目录。
      * `msg_HAP_launch.py` — HAP 消息模式启动脚本。
      * `msg_MID360_launch.py` — Mid-360 消息模式启动脚本。
      * `rviz_HAP_launch.py` — HAP + RViz 启动脚本。
      * `rviz_MID360_launch.py` — Mid-360 + RViz 启动脚本。
      * `rviz_mixed.py` — 混合雷达启动脚本。
    * `LICENSE.txt` — 许可证文件。
    * **`Livox-SDK2`** — Livox SDK2 头文件与动态库（含 `include/*.h` 与 `lib/amd64`、`lib/arm64` 下的 `.so` 库）。
    * **`msg`** — 自定义消息目录。
      * `CustomMsg.msg` — Livox 自定义点云消息定义。
      * `CustomPoint.msg` — Livox 自定义单点消息定义。
    * `package.xml` — 功能包清单。
    * `README.md` — 驱动说明。
    * **`src`** — 驱动核心源码目录（含 `call_back`、`comm`、`include`、`parse_cfg_file` 子目录及 `driver_node.cpp`、`lddc.cpp`、`lds.cpp`、`lds_lidar.cpp`、`livox_ros_driver2.cpp` 等）。
  * **`loam_interface`** — 激光里程计/建图接口包。
    * `CMakeLists.txt` — CMake 构建脚本。
    * **`include`** — 头文件目录。
      * **`loam_interface`** — 头文件子目录。
        * `loam_interface.hpp` — 接口类声明。
    * **`launch`** — 启动脚本目录。
      * `loam_interface_launch.py` — 启动接口节点的 launch 脚本。
    * `package.xml` — 功能包清单。
    * **`src`** — 源码目录。
      * `loam_interface.cpp` — 接口实现。
  * **`pb2025_nav_bringup`** — 【调车核心】导航总启动、参数配置、行为树、地图/点云与预处理工具中心。
    * **`behavior_trees`** — 行为树 XML 目录。
      * `navigate_through_poses_w_replanning_and_recovery.xml` — 【调车核心】多点巡检导航行为树，控制重规划与恢复策略。
      * `navigate_to_pose_w_replanning_and_recovery.xml` — 【调车核心】单点导航行为树，控制卡住或规划失败时的脱困流程。
    * `CMakeLists.txt` — CMake 构建脚本。
    * **`config`** — 参数配置目录。
      * **`reality`** — 【真机必调】真机参数目录。
        * `mid360_user_config.json` — 【真机必调】真机 Mid-360 雷达 IP 与网络配置。
        * `nav2_params.yaml` — 【真机必调】真机 Nav2 核心参数（速度、PID、膨胀、恢复等）。
      * **`simulation`** — 【调车核心】仿真参数目录。
        * `nav2_params_rmuc_2027.yaml` — 【调车核心】RMUC 2027 赛场仿真 Nav2 参数。
        * `nav2_params.yaml` — 通用仿真 Nav2 默认参数。
        * `zloc_backend.yaml` — 【调车核心】定位后端参数配置。
    * **`launch`** — 启动脚本目录。
      * `bringup_launch.py` — 导航核心组合启动脚本。
      * `joy_teleop_launch.py` — 手柄遥控启动脚本，调车时用于人工接管或急停测试。
      * `localization_launch.py` — 定位模块启动脚本。
      * `navigation_launch.py` — Nav2 导航栈启动脚本。
      * **`__pycache__`** — Python 字节码缓存目录（含 `localization_launch.cpython-310.pyc`、`navigation_launch.cpython-310.pyc`、`rm_navigation_simulation_launch.cpython-310.pyc`）。
      * `rm_multi_navigation_simulation_launch.py` — 多机导航仿真启动脚本。
      * `rm_navigation_reality_launch.py` — 【真机必看】真机导航一键总启动脚本。
      * `rm_navigation_simulation_launch.py` — 【调车核心】单机仿真导航一键启动脚本。
      * `robot_state_publisher_launch.py` — 发布机器人 TF 变换的启动脚本。
      * `rviz_launch.py` — 启动 RViz2 可视化界面的脚本。
      * `slam_launch.py` — 【调车核心】建图模式启动脚本。
    * **`map`** — 2D 栅格地图目录（`.pgm` + `.yaml`）。
      * **`reality`** — 真机 2D 地图目录（含 `reserve` 预留目录及 `rmuc_2026.pgm`、`rmuc_2026.yaml`）。
      * **`simulation`** — 仿真 2D 地图目录（含 `rmuc_2024`~`rmuc_2027` 与 `rmul_2024`~`rmul_2025` 的 `.pgm` 与 `.yaml`，其中 `rmuc_2027.pgm` 和 `rmuc_2027.yaml` 为【调车核心】2027 仿真 2D 地图）。
    * `package.xml` — 功能包清单。
    * **`pcd`** — 3D 点云地图与定位数据包目录。
      * **`reality`** — 真机点云目录（含 `reserve` 预留目录）。
      * **`simulation`** — 仿真点云目录。
        * `readme.md` — 点云地图说明。
        * **`rmuc_2026_bundle`** — 2026 定位数据包（含 `keyframes.txt` 关键帧与 `sc_descriptors.bin` Scan Context 描述子）。
        * `rmuc_2027.pcd` — 【调车核心】RMUC 2027 仿真三维点云地图。
    * **`rviz`** — 导航默认 RViz 视图目录。
      * `nav2_default_view.rviz` — 【调车辅助】导航默认可视化布局。
    * **`scripts`** — 【救命脚本】地图与点云预处理脚本目录。
      * `rotate_map.py` — 【调车工具】旋转/调整 2D 栅格地图角度与坐标。
      * `rotate_pcd.py` — 【调车工具】旋转/变换 3D PCD 点云坐标系。
      * `stl_to_pcd_converter.py` — 【调车工具】将 CAD/STL 赛场模型转换为 PCD 点云。
  * **`pb2025_sentry_nav`** — 哨兵导航元功能包（含 `CMakeLists.txt`、`package.xml`）。
  * **`pb_nav2_plugins`** — 【调车核心】自定义 Nav2 插件包（恢复行为与代价地图图层）。
    * `behavior_plugin.xml` — 行为插件导出描述 XML。
    * `CMakeLists.txt` — CMake 构建脚本。
    * `CONTRIBUTING.md` — 贡献规范。
    * `costmap_plugins.xml` — 代价地图图层插件导出描述 XML。
    * **`include/pb_nav2_plugins`** — 头文件目录（含 `behaviors/back_up_free_space.hpp` 与 `layers/intensity_voxel_layer.hpp`）。
    * `LICENSE` / `NOTICE` / `package.xml` / `README.md` — 协议、清单与说明文件。
    * **`src`** — 源码目录。
      * **`behaviors`** — 恢复行为源码目录。
        * `back_up_free_space.cpp` — 【调车重点】自由空间安全后退脱困行为实现。
      * **`layers`** — 代价地图图层源码目录。
        * `intensity_voxel_layer.cpp` — 【调车重点】强度体素层实现，利用激光强度过滤反光/地面干扰或增强障碍区分。
  * **`pb_omni_pid_pursuit_controller`** — 【调车核心】全向底盘 PID 路径跟踪控制器插件包。
    * `CMakeLists.txt` / `CONTRIBUTING.md` / `LICENSE` / `package.xml` / `README.md` — 构建、规范、协议、清单与说明文件。
    * **`include/pb_omni_pid_pursuit_controller`** — 头文件目录（含 `omni_pid_pursuit_controller.hpp` 与 `pid.hpp`）。
    * `pb_omni_pid_pursuit_controller.xml` — 控制器插件注册 XML。
    * **`src`** — 源码目录。
      * `omni_pid_pursuit_controller.cpp` — 【调车必看】全向路径跟踪核心实现，走线画龙、转弯超调或到点振荡时重点排查。
      * `pid.cpp` — 【调车必看】PID 控制与限幅计算实现。
  * **`pb_teleop_twist_joy`** — 手柄速度指令控制包。
    * `CMakeLists.txt` / `CONTRIBUTING.md` / `LICENSE` / `package.xml` / `README.md` / `include` / `launch` / `src` — 标准功能包结构（启动脚本为 `pb_teleop_twist_joy_launch.py`，核心节点为 `pb_teleop_twist_joy.cpp`）。
    * **`config`** — 手柄配置目录。
      * `xbox.config.yaml` — 【调车实用】Xbox 手柄按键与摇杆轴映射配置。
  * **`pointcloud_to_laserscan`** — 3D 点云转 2D LaserScan 功能包。
    * `CHANGELOG.rst` / `CMakeLists.txt` / `LICENSE` / `package.xml` / `README.md` — 变更、构建、协议、清单与说明文件。
    * **`include/pointcloud_to_laserscan`** — 头文件目录（含 `laserscan_to_pointcloud_node.hpp`、`pointcloud_to_laserscan_node.hpp`、`visibility_control.h`）。
    * **`launch`** — 启动脚本目录（含 `sample_laserscan_to_pointcloud_launch.py`、`sample_pointcloud_to_laserscan_launch.py`）。
    * **`src`** — 源码目录。
      * `dummy_pointcloud_publisher.cpp` — 虚拟点云发布测试节点。
      * `laserscan_to_pointcloud_node.cpp` — LaserScan 转点云节点实现。
      * `pointcloud_to_laserscan_node.cpp` — 【调车排错】点云转 LaserScan 核心实现，地面噪点误检或低矮障碍漏检时检查高度切片参数。
  * **`point_lio`** — 【调车核心】Point-LIO 激光惯性里程计与建图模块。
    * `CMakeLists.txt` / `LICENSE` / `package.xml` / `README.md` / `README_en.md` — 构建、协议、清单与说明文件。
    * **`config`** — 各雷达参数配置目录。
      * `avia.yaml` / `horizon.yaml` / `ouster64.yaml` / `velody16.yaml` — 对应雷达型号的 Point-LIO 参数。
      * `mid360.yaml` — 【真机/调车必看】Mid-360 雷达惯导外参、噪声与滤波参数配置。
    * **`include`** — 头文件目录（含 `common_lib.h`、`IKFoM` 流形滤波库、`ivox` 增量体素索引、`matplotlibcpp.h`、`so3_math.h`）。
    * **`launch`** — 启动脚本目录。
      * `point_lio.launch.py` — 启动 Point-LIO 的 launch 脚本。
    * **`Log`** — 运行日志与调试记录目录（含 `guide.md`、`imu_pbp.txt`、`mat_out.txt`、`pos_log.txt`）。
    * **`msg`** — 自定义消息目录。
      * `LocalSensorExternalTrigger.msg` — 外部硬件触发同步消息。
    * **`PCD`** — 建图点云输出目录（含 `readme.md` 与 `scans.pcd`）。
    * **`rviz_cfg`** — 可视化配置目录。
      * `loam_livox.rviz` — Point-LIO 建图与里程计 RViz 配置。
    * **`src`** — 核心算法源码目录。
      * `Estimator.cpp` — 【调车排错】状态估计器核心实现。
      * `IMU_Processing.cpp` — 【调车排错】IMU 预积分与去畸变实现，底盘振动或零偏异常时重点关注。
      * `laserMapping.cpp` — 点云地图匹配与建图主逻辑。
      * `li_initialization.cpp` — 【调车必看】激光-惯性初始化实现，开机静止不足或标定偏差会导致初始姿态歪斜。
      * `parameters.cpp` & `preprocess.cpp` — 参数解析与点云预处理/运动补偿实现。
  * **`sensor_scan_generation`** — 传感器扫描数据生成/裁剪功能包。
    * `CMakeLists.txt` / `package.xml` / `include` / `launch/sensor_scan_generation.launch.py` — 构建、清单、头文件与启动脚本。
    * **`src`** — 源码目录。
      * `sensor_scan_generation.cpp` — 【调车排错】视野裁剪与扫描输出实现。
  * **`small_gicp_relocalization`** — 基于 `small_gicp` 的点云配准重定位功能包。
    * `CMakeLists.txt` / `CONTRIBUTING.md` / `LICENSE` / `package.xml` / `README.md` / `include` / `launch/small_gicp_relocalization_launch.py` — 标准功能包结构。
    * **`src`** — 源码目录。
      * `small_gicp_relocalization.cpp` — 【调车必看】重定位配准核心实现，初始位姿偏差或重定位慢/失败时调整阈值与采样参数。
  * **`terrain_analysis`** — 【调车核心】基础地形分析功能包，区分可行走地面、斜坡与障碍高度。
    * `CMakeLists.txt` / `package.xml` / `include` / `launch/terrain_analysis.launch` — 构建、清单、头文件与启动脚本。
    * **`src`** — 源码目录。
      * `terrainAnalysis.cpp` — 【调车必调】地形分析核心算法，上坡/下坡/跨台阶时斜坡误判为障碍导致过不去时重点排查。
  * **`terrain_analysis_ext`** — 扩展地形分析功能包。
    * `CMakeLists.txt` / `package.xml` / `include` / `launch/terrain_analysis_ext.launch` — 构建、清单、头文件与启动脚本。
    * **`src`** — 源码目录。
      * `terrainAnalysisExt.cpp` — 【调车参考】扩展地形分析实现，远距离或复杂区域地形评估异常时参考。

* **`rmoss_core`** — RMOSS 核心基础库，提供底层传输通信、相机接口、弹道解算与通用工具。
  
  * `LICENSE` / `README.md` / `rmoss_arch.png` / `rmoss_bg.png` — 协议、说明与架构/背景图。
  * **`rmoss_base`** — 底层通信与机器人基座功能包（串口/UDP 传输与固定协议封解包）。
    * `CMakeLists.txt` / `package.xml` / `README.md` — 构建、清单与说明。
    * **`include/rmoss_base`** — 头文件目录（含 `fixed_packet.hpp`、`fixed_packet_tool.hpp`、`simple_robot_base_node.hpp`、`transporter_interface.hpp`、`uart_transporter.hpp`、`udp_transporter.hpp`）。
    * **`scripts`** — 调试测试脚本目录（含 `AMENT_IGNORE`、`test_control_gimbal.py`）。
      * `test_control_chassis.py` — 【调车测试】底盘控制测试脚本，验证底盘指令链路通断。
    * **`src`** — 源码目录。
      * `simple_robot_base_main.cpp` — 基座节点主程序入口。
      * `simple_robot_base_node.cpp` — 【真机排错】上下位机指令收发与状态转发实现，丢包或无响应时重点检查。
      * **`transporter_driver`** — 传输驱动子目录（含 `uart_transporter.cpp` 串口驱动与 `udp_transporter.cpp` UDP 驱动）。
    * **`test`** — 单元测试目录（含 `CMakeLists.txt`、`dummy_transporter.hpp`、`test_fixed_packet.cpp`、`test_fixed_packet_tool.cpp`、`test_udp_transporter.cpp`）。
  * **`rmoss_cam`** — 相机接口、USB 相机与虚拟相机功能包（含 `cam_server_client.png`、`CMakeLists.txt`、`config/cam_params.yaml`、`include`、`launch`、`package.xml`、`README.md`、`resource`、`scripts/task_client.py`、`src`、`test`）。
  * **`rmoss_core`** — 根元包定义（`CMakeLists.txt`、`package.xml`）。
  * **`rmoss_projectile_motion`** — 弹道解算与云台坐标变换库（含 `CMakeLists.txt`、`include`、`package.xml`、`README.md` 及 `src` 下的重力/气动/迭代弹道解算与云台变换实现）。
  * **`rmoss_util`** — 通用工具库（调试打印、图像处理、单调计时、任务管理、时间工具与 URL 解析，含 `include`、`src`、`test`）。
  * **`tools`** — 工具目录。
    * `dependency.repos` — 外部依赖仓库清单。

* **`rmoss_gazebo`** — 【仿真核心】Gazebo 仿真控制、话题桥接与物理插件包。
  
  * `LICENSE` / `README.md` / `rmoss_bg.png` — 协议、说明与图片。
  * **`rmoss_gz_base`** — 【仿真核心】Gazebo 机器人底层控制与里程计仿真包。
    * `CMakeLists.txt` / `package.xml` / `README.md` / `include/rmoss_gz_base/*.hpp` — 构建、清单、说明与头文件。
    * **`scripts`** — 仿真测试脚本目录（含 `AMENT_IGNORE`、`test_gimbal_cmd.py`、`test_gimbal_cmd2.py`、`test_shoot_cmd.py`）。
      * `test_chassis_cmd.py` — 【仿真调车】仿真底盘指令测试脚本。
      * `test_chassis_cmd_world.py` — 【仿真调车】世界系底盘指令测试脚本。
    * **`src`** — 源码目录。
      * `chassis_controller.cpp` — 【仿真调车】仿真底盘控制器实现。
      * **`gz_module`** — Gazebo 模块子目录（含底盘/云台/发射/灯条/里程计/IMU/编码器接口实现，其中 `gz_odometry.cpp` 为【仿真排错】重点）。
      * `odometry_publisher.cpp` & `pid.cpp` & `rmua19_robot_base_node.cpp` — 里程计/TF 发布、PID 与基座节点实现。
  * **`rmoss_gz_bridge`** — Gazebo 与 ROS 2 真值位姿/RFID 桥接包（`pose_bridge_node.cpp` 可用于【仿真排错】对比定位与仿真真值位姿误差）。
  * **`rmoss_gz_cam`** — Gazebo 仿真相机节点包（含 `launch/gz_cam.launch.py`、`src/gz_cam_node.cpp` 等）。
  * **`rmoss_gz_plugins`** — Gazebo 物理引擎插件包（含 `env-hooks/gazebo.dsv.in`、`test` 及 `plugins` 下的 `light_bar_controller`、`mecanum_drive2` 全向轮驱动插件、`projectile_shooter` 发射插件）。
  * **`tools`** — 工具目录。
    * `dependency.repos` — 依赖清单。

* **`rmoss_gz_resources`** — 仿真机器人模块、装甲板、裁判系统与网格模型资源库（含 `CMakeLists.txt`、`env-hooks/gazebo.dsv.in`、`LICENSE`、`package.xml`、`README.md`、`requirements.txt`、`resource/models/*` 各模块 SDF/XMacro/网格/贴图、`test/rm21_referee_system.sdf`、`test/rm22_referee_system.sdf` 与 `update_model.sh` 模型更新脚本）。

* **`rmoss_interfaces`** — 【通信契约】RMOSS 自定义消息（`msg`）与服务（`srv`）定义包。
  
  * `CMakeLists.txt` / `LICENSE` / `package.xml` / `README.md` — 构建、协议、清单与说明。
  * **`msg`** — 自定义消息目录。
    * `ChassisCmd.msg` — 【调车必看】底盘控制指令消息定义。
    * `GimbalCmd.msg` & `Gimbal.msg` & `ShootCmd.msg` — 云台与发射相关消息。
    * **`referee`** — 裁判系统消息子目录（含 `ExchangeAmmon.msg`、`GameStatus.msg`、`RefereeCmd.msg`、`RfidStatusArray.msg`、`RfidStatus.msg`、`RobotStatus.msg`）。
  * **`srv`** — 自定义服务目录（含 `ControlTask.srv`、`ExchangeAmmon.srv`、`GetCameraInfo.srv`、`GetMode.srv`、`GetTaskStatus.srv`、`SetColor.srv`、`SetMode.srv`）。

* **`rmu_gazebo_simulator`** — 【调车核心】RoboMaster 赛场 Gazebo 仿真环境包（含 2024~2027 赛场模型、裁判系统模拟与 Web 调试面板）。
  
  * `dependencies.repos` / `Dockerfile` / `LICENSE` / `README.md` — 依赖、容器、协议与说明。
  * **`rmu_gazebo_simulator`** — 主包目录。
    * `CMakeLists.txt` / `env-hooks/gazebo.dsv.in` / `package.xml` — 构建、环境变量钩子与清单。
    * **`config`** — 仿真配置目录。
      * `base_params.yaml` — 仿真基础参数。
      * `gz_world.yaml` — 【调车必调】选择/配置 2024~2027 赛场世界。
      * `referee_system_1v1.yaml` — 1v1 裁判系统规则配置。
      * `ros_gz_bridge.yaml` — 【调车排错】Gazebo 与 ROS 2 话题/时钟桥接配置，话题不通或时钟不同步时排查。
    * **`launch`** — 仿真启动脚本目录。
      * `bringup_sim.launch.py` — 【调车核心】仿真环境一键启动总脚本。
      * `gazebo.launch.py` & `referee_system.launch.py` & `rviz.launch.py` — 分别启动 Gazebo 引擎、裁判系统与 RViz。
      * `spawn_robots.launch.py` — 【调车核心】生成仿真机器人模型并设置初始位姿。
    * **`resource`** — 仿真资源目录。
      * **`ign`** — Ignition/Gazebo 界面配置（`gui.config`）。
      * **`models`** — 赛场模型目录（含 `rmuc_2024`、`rmuc_2025`、`rmuc_2026`、`rmul_2024`、`rmul_2025` 及【调车核心】`rmuc_2027` 赛场几何/碰撞网格与分块 STL 模型）。
      * **`worlds`** — 仿真世界文件目录（含 `empty_world.sdf`、`rmuc_2024_world.sdf`~`rmuc_2027_world.sdf`、`rmul_2024_world.sdf`、`rmul_2025_world.sdf`）。
    * **`rviz`** — 可视化配置目录（`visualize.rviz`）。
    * **`scripts`** — 脚本与 Web 面板目录。
      * `killgazebo.sh` — 【救命脚本】强制清理残留 Gazebo/Ignition 进程。
      * **`player_web`** — 选手端 Web 监控/控制后端与前端静态资源（含 `main_no_vision.py`、`main_vision.py`、`ros_handler.py`、`static`、`templates`）。
      * **`referee_system`** — 裁判系统客户端与 1v1 模拟脚本（`referee_system_client.py`、`simple_competition_1v1.py`）。
      * **`referee_web`** — 裁判系统 Web 控制台后端与前端页面（`main.py`、`static`、`templates`）。
      * `update_model.sh` — 更新模型辅助脚本。
    * **`scripts`**（根级脚本目录） — 含 `follow.sh` 与 `sim.sh`。
    * **`tools`** — 工具目录（含 `import_rmuc2027.py` 与 `__pycache__/import_rmuc2027.cpython-310.pyc`）。

* **`sdformat_tools`** — SDFormat 与 XMacro/URDF 转换工具包（含 `CMakeLists.txt`、`LICENSE`、`MANIFEST.in`、`package.xml`、`README.md`、`resource`、`setup.py`、`workflow.png` 及 `sdformat_tools` 下的 `common.sdf.xmacro`、`sdf2urdf.py`、`sdf_util.py`、`urdf_generator.py`、`xmacro4sdf.py`）。

* **`z-localization`** — 【调车核心】三维激光惯性里程计与位姿图定位后端（LIO + 后端优化/重定位/UWB 融合）。
  
  * **`cmake`** — CMake 配置目录（`Warnings.cmake`）。
  * **`config`** — 定位参数目录。
    * `backend.yaml` — 【调车必调】定位后端参数（回环/重定位、地图加载、协方差与复位策略）。
    * `lio.yaml` — 【调车必调】前端 LIO 参数（激光-IMU 融合、滤波、外参或降采样，漂移或高频抖动时重点看）。
  * **`docs`** — 设计文档与实验图表目录（含 `assets`、`design.md`）。
  * `LICENSE` / `README.md` — 协议与说明。
  * **`src`** — 核心代码、测试与工具目录。
    * **`backend`** — 后端节点与优化子模块（含 `apps` 节点入口/输入/地图/发布逻辑、`CMakeLists.txt`、`docs`、`include/backend` 头文件、`launch/backend.launch.py`、【调车工具】`launch/body_calibration.launch.py`、`package.xml`、`README.md`、`rviz/backend.rviz`、`src` 下的 `localization.cpp`、`localization_recovery.cpp`、`relocalization.cpp`、`uwb_fusion.cpp` 等核心实现、`test` 测试集与 `tools` 标定/建图/清理工具）。
    * **`livox_ros_driver2`** — 内嵌/随附的 Livox ROS 2 驱动源码（含 `3rdparty`、`build.sh`、`cmake`、`CMakeLists.txt`、`COLCON_IGNORE`、`config`、`launch_ROS2`、`msg`、`package_ROS2.xml`、`package.xml`、`README.md`、`src`、`VENDOR.md`）。
    * **`localization_interfaces`** — 定位自定义消息与服务接口包（含 `include`、`msg/FrontendFrame.msg`、`msg/FrontendOdometry.msg`、`msg/FrontendSession.msg`、`srv/ResetFrontend.srv`、`test`）。

* **`zloc_bridge`** — 【救命工具包】定位后端与导航/地图/仿真之间的桥接与诊断脚本集。
  
  * `CMakeLists.txt` / `package.xml` — 构建与清单。
  * **`scripts`** — 调车诊断与工具脚本目录。
    * `align_pcd_to_pgm.py` — 【调车必用】对齐 3D PCD 点云地图与 2D PGM 栅格地图。
    * `check_map_alignment.py` — 【调车必用】自动检查 3D 点云与 2D 地图对齐状态。
    * `cloud_self_filter.py` — 【真机/调车必用】滤除车体自身结构遮挡点云。
    * `fake_lio_publisher.py` — 【调车辅助】模拟发布 LIO 位姿/里程计，隔离测试下游模块。
    * `grab_scan.py` — 【调车调试】抓取当前激光扫描数据用于离线复现。
    * `inspect_map_bundle.py` — 【调车排查】检查 `map bundle` 数据包完整性。
    * `map_odom_fallback.py` — 【救命脚本】`map -> odom` 坐标变换兜底/回退脚本。
    * `render_map_overlay.py` — 【调车必用】渲染 2D 地图与 3D 点云叠加对比图，直观排查偏差。
    * `shift_pcd.py` — 【调车工具】平移 3D PCD 点云坐标。
    * `zloc_pose_check.py` — 【调车必用】实时监控定位输出频率、跳变与有效性。