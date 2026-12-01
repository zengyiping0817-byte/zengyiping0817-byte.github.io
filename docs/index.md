---
layout: page
title: 不斜 | DevLog & Portfolio
---

<div class="liquid-canvas"><div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div><div class="hero-purple"><div class="hero-glass"><p class="hero-badge">SOFTWARE ENGINEERING &amp; ROBOTICS</p><h1 class="hero-title">你好，我是 不斜</h1><p class="hero-subtitle">软件工程 | 机器人算法与系统架构</p><p class="hero-tagline">热衷于研究 C++、ROS 2 自主导航、Sim-to-Real 仿真部署与高性能系统开发，习惯将复杂调试与参数调优沉淀为结构化文档。</p><div class="hero-actions"><a class="btn-primary" href="/notes/C++%E5%BC%80%E5%8F%91%E5%AE%9D%E5%85%B8">浏览技术笔记</a><a class="btn-secondary" href="https://github.com/zengyiping0817-byte" target="_blank" rel="noopener noreferrer">Github主页</a></div></div></div><div class="page-content"><div class="glass-card"><h2>关于我</h2><p>目前就读于<strong>SCNU软件工程</strong>专业，日常活跃于机器人算法研发与系统工程一线。热衷于将严谨的架构设计与实际硬件调试结合，习惯将复杂系统的排障流程与参数调优整理为结构化文档。</p></div><div class="glass-card"><h3>核心方向</h3><ul class="clean-list"><li><strong>自主导航与感知规划</strong>：正在学习 ROS 2 Humble 与 Nav2 框架，已尝试过 AMCL 定位、多层代价地图（Costmap）配置及局部规划器调优。</li><li><strong>Sim-to-Real 仿真到实车</strong>：尝试构建从 Gazebo 仿真环境到实体硬件平台的一体化软件工作空间，解决跨环境参数迁移等问题。</li><li><strong>C++ 与系统工程</strong>：注重代码架构的可维护性与模块化设计，努力学习使用 Linux 开发工具链，了解CMake 与现代 C++ 特性。</li></ul><h3>技术栈</h3><div class="tech-tags"><span class="tag">C++ 17/20</span><span class="tag">ROS 2 Humble</span><span class="tag">Nav2</span><span class="tag">Gazebo</span><span class="tag">Ubuntu / Linux</span><span class="tag">Git / CMake</span></div></div><div class="glass-card"><h2>精选项目</h2><div class="projects-grid"><div class="project-card"><div class="project-card-top"><span class="project-badge">Agent Skill · 非官方工具 · MIT</span></div><h3 class="project-card-title">scnu-ledge-per</h3><p class="project-card-desc">用于制作华南师范大学校团委组织部《毕业生学社衔接情况》台账的辅助工具，支持上一期台账输入、新增 PDF 输出并修复 PDF 与 Word 字体不一致（禁用嵌入字体导致）的问题。</p><div class="project-card-footer"><a class="btn-primary" href="https://github.com/zengyiping0817-byte/scnu-ledge-per" target="_blank" rel="noopener noreferrer">前往仓库 ↗</a></div></div><div class="project-card project-card-pending"><div class="project-card-top"><span class="project-badge">COMING SOON</span></div><h3 class="project-card-title">其他项目整理中</h3><p class="project-card-desc">更多开源工具、算法实践与工程复盘正在整理归档，后续将逐一独立收录在此。</p></div></div></div><div class="glass-card"><h2>联系与开源</h2><ul class="clean-list"><li><strong>GitHub</strong>：<a href="https://github.com/zengyiping0817-byte" target="_blank" rel="noopener noreferrer">github.com/zengyiping0817-byte</a></li><li><strong>Email</strong>：zengyiping0817@gmail.com</li></ul></div></div><a class="bread-fab" href="/bread" title="关于面包"><span> 关于面包 🍞</span></a></div>

<style>
:global(.VPContent.is-home),
:global(.VPContent.is-page) {
  padding: 0 !important;
  max-width: 100% !important;
  width: 100% !important;
  margin: 0 !important;
}

:global(.VPContent.is-home .vp-doc),
:global(.VPContent.is-home .vp-doc > div),
:global(.VPContent.is-page .vp-doc),
:global(.VPContent.is-page .vp-doc > div) {
  max-width: 100% !important;
  width: 100% !important;
  padding: 0 !important;
  margin: 0 !important;
}

.liquid-canvas {
  position: relative;
  overflow: clip;
  width: 100%;
  min-height: calc(100vh - var(--vp-nav-height, 64px));
  --ink-main: #1b1133;
  --ink-body: #2f2152;
  --ink-accent: #5b21b6;
  background: linear-gradient(125deg, #f6f2ff 0%, #e7dcff 33%, #f0e6ff 66%, #dfd2ff 100%);
  background-size: 280% 280%;
  animation: purpleGradientShift 18s ease-in-out infinite;
}

:global(.dark) .liquid-canvas {
  --ink-main: #faf8ff;
  --ink-body: #e7e1fc;
  --ink-accent: #d8b4fe;
  background: linear-gradient(125deg, #160c2b 0%, #241247 35%, #190d33 68%, #100821 100%);
  background-size: 280% 280%;
  animation: purpleGradientShift 18s ease-in-out infinite;
}

@keyframes purpleGradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(78px);
  pointer-events: none;
  z-index: 0;
  animation: liquidFloat 14s ease-in-out infinite alternate;
}

.orb-1 { width: clamp(260px, 34vw, 480px); height: clamp(260px, 34vw, 480px); top: -70px; left: 6%; background: rgba(139, 92, 246, 0.34); }
.orb-2 { width: clamp(240px, 30vw, 420px); height: clamp(240px, 30vw, 420px); top: 14%; right: 6%; background: rgba(192, 132, 252, 0.26); animation-delay: -4s; }
.orb-3 { width: clamp(260px, 32vw, 450px); height: clamp(260px, 32vw, 450px); bottom: 6%; left: 22%; background: rgba(109, 40, 217, 0.22); animation-delay: -8s; }

@keyframes liquidFloat {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(28px, -28px, 0) scale(1.08); }
}

.hero-purple {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: clamp(32px, 5vw, 64px) clamp(16px, 4vw, 40px) 18px;
}

.hero-glass {
  width: 100%;
  max-width: min(1160px, 100%);
  margin: 0 auto;
  padding: clamp(28px, 4vw, 46px) clamp(20px, 3vw, 32px);
  border-radius: clamp(20px, 2.5vw, 28px);
  text-align: center;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(22px) saturate(170%);
  -webkit-backdrop-filter: blur(22px) saturate(170%);
  border: 1px solid rgba(124, 58, 237, 0.28);
  box-shadow: 0 18px 44px rgba(76, 29, 149, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.92);
}

:global(.dark) .hero-glass {
  background: rgba(28, 19, 54, 0.80);
  border: 1px solid rgba(196, 181, 253, 0.26);
  box-shadow: 0 22px 54px rgba(5, 2, 14, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}

.hero-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #5b21b6;
  background: rgba(124, 58, 237, 0.14);
  border: 1px solid rgba(124, 58, 237, 0.3);
  padding: 5px 12px;
  border-radius: 999px;
  margin: 0 0 16px;
}

:global(.dark) .hero-badge {
  color: #f3e8ff;
  background: rgba(168, 85, 247, 0.24);
  border-color: rgba(216, 180, 254, 0.35);
}

.hero-title {
  font-size: clamp(30px, 4.2vw, 46px);
  line-height: 1.25;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 12px;
  background: linear-gradient(90deg, #4c1d95 0%, #7e22ce 55%, #4338ca 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

:global(.dark) .hero-title {
  background: linear-gradient(90deg, #ffffff 0%, #e9d5ff 55%, #c4b5fd 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: clamp(16px, 2vw, 20px);
  font-weight: 700;
  margin: 0 0 14px;
  color: var(--ink-main);
}

.hero-tagline {
  max-width: 720px;
  margin: 0 auto 28px;
  font-size: clamp(14.5px, 1.5vw, 16px);
  line-height: 1.8;
  color: var(--ink-body);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

.btn-primary, .btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 22px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
  transition: transform 0.2s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #6d28d9, #9333ea);
  color: #ffffff !important;
  box-shadow: 0 8px 20px rgba(109, 40, 217, 0.28);
}

.btn-primary:hover { transform: translateY(-1.5px); box-shadow: 0 12px 26px rgba(109, 40, 217, 0.38); }

.btn-secondary {
  background: rgba(124, 58, 237, 0.08);
  color: #4c1d95 !important;
  border: 1px solid rgba(109, 40, 217, 0.35);
}

:global(.dark) .btn-secondary {
  background: rgba(216, 180, 254, 0.14);
  color: #f3e8ff !important;
  border-color: rgba(216, 180, 254, 0.36);
}

.btn-secondary:hover { transform: translateY(-1.5px); background: rgba(124, 58, 237, 0.16); }

.page-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: min(1160px, 100%);
  margin: 0 auto;
  padding: 12px clamp(16px, 4vw, 40px) 84px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.glass-card {
  width: 100%;
  padding: clamp(20px, 3vw, 32px);
  border-radius: clamp(18px, 2vw, 24px);
  background: rgba(255, 255, 255, 0.80);
  backdrop-filter: blur(20px) saturate(165%);
  -webkit-backdrop-filter: blur(20px) saturate(165%);
  border: 1px solid rgba(124, 58, 237, 0.22);
  box-shadow: 0 10px 28px rgba(76, 29, 149, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

:global(.dark) .glass-card {
  background: rgba(25, 17, 48, 0.78);
  border: 1px solid rgba(196, 181, 253, 0.20);
  box-shadow: 0 14px 36px rgba(5, 2, 14, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

.glass-card h2, .glass-card h3 {
  font-weight: 700;
  letter-spacing: -0.01em;
  background: linear-gradient(90deg, #4c1d95 0%, #7e22ce 70%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

:global(.dark) .glass-card h2, :global(.dark) .glass-card h3 {
  background: linear-gradient(90deg, #ffffff 0%, #d8b4fe 80%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.glass-card h2 { font-size: 21px; margin: 0 0 14px; padding-bottom: 10px; border-bottom: 1px solid rgba(124, 58, 237, 0.18); }
.glass-card h3 { font-size: 17.5px; margin: 22px 0 10px; }
.glass-card > h3:first-child { margin-top: 0; }
.glass-card p, .clean-list li { font-size: 15px; line-height: 1.8; color: var(--ink-body); }
.glass-card strong { color: var(--ink-main); font-weight: 700; }
.glass-card a { color: var(--ink-accent); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.glass-card p:last-child { margin-bottom: 0; }

.clean-list { padding-left: 20px; margin: 0; }
.clean-list li { margin-bottom: 8px; }
.clean-list li:last-child { margin-bottom: 0; }

.tech-tags { display: flex; flex-wrap: wrap; gap: 10px; }
.tag {
  background: rgba(124, 58, 237, 0.12);
  border: 1px solid rgba(124, 58, 237, 0.28);
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  font-family: var(--vp-font-family-mono);
  color: #4c1d95;
}
:global(.dark) .tag { background: rgba(192, 132, 252, 0.16); border-color: rgba(216, 180, 254, 0.32); color: #f3e8ff; }

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.project-card {
  display: flex;
  flex-direction: column;
  background: rgba(124, 58, 237, 0.06);
  border: 1px solid rgba(124, 58, 237, 0.28);
  border-radius: 18px;
  padding: 22px 24px;
}

:global(.dark) .project-card {
  background: rgba(216, 180, 254, 0.08);
  border-color: rgba(216, 180, 254, 0.28);
}

.project-card-pending {
  border-style: dashed;
  background: rgba(124, 58, 237, 0.03);
  justify-content: center;
}

:global(.dark) .project-card-pending {
  background: rgba(216, 180, 254, 0.04);
}

.project-card-top { margin-bottom: 10px; }

.project-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: #5b21b6;
  background: rgba(124, 58, 237, 0.14);
  border: 1px solid rgba(124, 58, 237, 0.26);
  padding: 3px 10px;
  border-radius: 999px;
}

:global(.dark) .project-badge {
  color: #f3e8ff;
  background: rgba(168, 85, 247, 0.24);
  border-color: rgba(216, 180, 254, 0.32);
}

.project-card-title { margin: 0 0 8px !important; font-size: 19px !important; }
.project-card-desc { margin: 0 0 18px !important; font-size: 14.5px !important; flex: 1; }
.project-card-pending .project-card-desc { margin-bottom: 0 !important; }
.project-card-footer { display: flex; flex-wrap: wrap; gap: 12px; }

.bread-fab {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 40;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 18px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  color: #4c1d95 !important;
  text-decoration: none !important;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(18px) saturate(175%);
  -webkit-backdrop-filter: blur(18px) saturate(175%);
  border: 1px solid rgba(124, 58, 237, 0.34);
  box-shadow: 0 12px 30px rgba(76, 29, 149, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.95);
  transition: transform 0.2s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.bread-fab:hover {
  transform: translateY(-2.5px) scale(1.02);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 16px 36px rgba(109, 40, 217, 0.26);
}

:global(.dark) .bread-fab {
  color: #f3e8ff !important;
  background: rgba(34, 21, 66, 0.86);
  border-color: rgba(216, 180, 254, 0.36);
  box-shadow: 0 14px 34px rgba(4, 2, 12, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

@media (max-width: 640px) {
  .bread-fab {
    right: 16px;
    bottom: 16px;
    padding: 9px 15px;
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .liquid-canvas,
  .orb {
    animation: none;
  }
}
</style>