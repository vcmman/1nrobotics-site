# 博客内容与研究分析记忆

更新日期：2026-12-20

这份文档保存已经写过什么、分析了哪些工作、哪些结论必须连同条件保留，以及后续值得继续追的问题。它是选题与论证索引，不是重新验证过的最新事实库。以下概括来自仓库现有文章；模型名称、发布状态、数字、许可和代码开放情况在再次引用或更新时，都要回到原始来源重新核验。

写新文章前先阅读 [博客编辑原则](BLOG_EDITORIAL_GUIDELINES.md)，并检索本文件避免重复选题。页面与发布约定见 [网页修改记忆](WEBSITE_EDITING_GUIDELINES.md)。

## 2026-12-12 旧文修订与引用口径

- 技术分析从具体问题切入，保留作者报告、复核与编辑推断的界限。专题无需反复介绍公司。周报的事后跟进注明日期，同一组试验跨文引用只算一次
- [HumanScale 第 4 节与表 2](https://arxiv.org/html/2606.20521v1) 中等时长人类视频与机器人数据预训练比较的是验证损失（0.0204 与 0.0254）。真机熟悉物体 40% 到 92.5%、新实例 0% 到 90% 的基线是未经具身预训练的 Wan 2.2，两组接受相同后训练。引用差值用百分点
- [AW-0 图 2](https://agentic-wam.github.io/) 区分代码、视频、动作三路生成流的可见范围。可读预测画面不能证明具有触觉反馈。[AMP1 附表 S1](https://arxiv.org/html/2611.09892v1) 同一批任务允许控制器报错恢复时完成 104/108，禁止时 94/108。耗时均值只统计各自的成功样本，不能相减推算恢复耗时

## 阅读路线与文章关系

技术目录自 2026-11-16 起按五条路线组织：空间感知与导航（10）、数据采集与仿真（5）、世界动作模型（4）、控制与灵巧操作（4）、Agentic 机器人（4）。每篇只归一个主要主题，主题内按阅读依赖排列；文末连接同主题上一篇／下一篇。目录与后续维护规则见 [阅读与归档指南](BLOG_READING_GUIDE.md)。下方索引保留发布日期，用于查找历史文章，不作为网站展示顺序。

综合比较、单模型研究与后续分析保持不同职责；本次调整目录和导航没有重新验证旧文实验或发布状态。新增文章应插入对应主题并更新相邻导航，不恢复倒序大杂烩。周报仍独立按日期倒序。

## 已有文章索引

| 日期 | 文章 | 主要对象 | 分析切入点 |
| --- | --- | --- | --- |
| 2026-12-19 | [机器人版 FSD 需要大模型做什么？从 SuperSONIC 看决策与全身控制](posts/supersonic-humanoid-s0-s1-s2.html) | SuperSONIC、GPT-6 Astra、Skydive、Qwen | 目标定位、技能切换前的结果核验、异步推理与高频全身控制 |
| 2026-12-18 | [机器人怎样才算把活干完了？](posts/embodied-ai-weekly-2026-12-18.html) | HWM-0、TwinTrial、DexLoop | 进度分、生成视频误判和固定工时下的真机完成率 |
| 2026-12-12 | [从高飞团队的 VLN-AR 看空中导航，怎样才算飞到了？](posts/aerial-vln-fei-gao-five-papers.html) | VLN-AR、OpenFlyV2、Fly0、SpatioSight、NaviBridge | 从高飞团队技术演进到五篇空中 VLN 对照 |
| 2026-12-12 | [OpenFlyV2 与 LightNav‑0.5：两条无人机导航路线](posts/openflyv2-lightnav-aerial-navigation.html) | OpenFlyV2、LightNav-0.5、IndoorUAV-VLN、OpenFly | 空中数据、机载动作生成、真机定高与可训练能力 |
| 2026-12-12 | [RUA 兴起之后，VLA 和 WAM 还值得研究吗？](posts/robot-use-agents-vla-wam-research.html) | OpenRUA、TinyAstral、AMP1、Fast-RUA、PAT、RoboIntervene、SO-101 Bench | 从工具调用到可验证交接，检验 VLA／WAM 的研究价值 |
| 2026-12-12 | [打印机搬走了，机器人该怎么找？从 VLMaps 看语义记忆](posts/vlmaps-rua-navigation-vla.html) | VLMaps、OneMap、HOV‑SG、OVI‑MAP、SuperNav‑1.5、AECNav、LightNav‑0.5、DualVLN、Qwen‑RobotNav | 语义建图、跨次记忆、目标复核、技能式导航与学习型策略，及同条件真机验证方案 |
| 2026-12-11 | [什么样的机器人经验真正有用？](posts/embodied-ai-weekly-2026-12-11.html) | Dex-DAgger、EMBODY、MOCNav | 纠错回合、视频到仿真轨迹、多视角复核及实际部署成本 |
| 2026-12-09 | [EponaX 与 LightNav-0.5，汽车和机器人各从哪里学会选路？](posts/eponax-lightnav-driving-robot-navigation.html) | EponaX、LightNav-0.5、NAVSIM、Light World Engine | 真实日志与仿真数据扩展、迁移、轨迹生成与部署证据 |
| 2026-11-30 | [从生成动作到中途换目标](posts/embodied-ai-weekly-2026-11-30.html) | DataForgeVLA、DexLatentWorld、DTU-Bench | 视频动作标签、跨手型后训练边界、动态指令与接管 |
| 2026-11-30 | [Idealworks COMPASS：从仓储仿真到真机导航](posts/idealworks-cosmos-compass-intralogistics-navigation.html) | Idealworks iw.hub、Isaac Lab、MobilityGen、Cosmos Transfer 2.5、X-Mobility、COMPASS | 场地孪生、训练分工、真机归因、保护停机和工业试点 |
| 2026-11-30 | [NVIDIA 的神经视频渲染仿真路线](posts/nvidia-neural-rendering-cosmos-simulation.html) | NuRec、DiffusionRenderer、Cosmos Transfer、Cosmos Sim-Bimanual | 视觉与物理分层、流式延迟、Idealworks 真机证据与试点成本 |
| 2026-11-21 | [从 SuperMimic 到 MacMimic，训练加速省下了什么？](posts/supermimic-evolution-blinkmimic-xmimic-macmimic.html) | SuperMimic v3、InstantTrack、BlinkMimic、XMimic、MacMimic、supermimic-m5、PartyMimic、NablaMimic | 从动力学代理到 GPU 并行与 Apple Silicon，区分训练集覆盖、留出泛化和真机证据 |
| 2026-11-20 | [从成功演示走向持续运行](posts/embodied-ai-weekly-2026-11-20.html) | HandUMI、InteractVLA、Go2 热感知运动、ROAM | 有效数采成本、Agent／Policy 接口、真机分数与成功率、连续运行及干预边界 |
| 2026-11-19 | [ROAM 如何让四足机器人判断山路上哪里能走？](posts/roam-vlm-risk-maps-quadruped-navigation.html) | ETH ROAM、ANYmal、语义高程地图、VLM＋RL | 通行判断、地图落地、多速率控制、野外干预、分母与可复现范围 |
| 2026-11-16 | [13 款 UMI 设备怎么选？从 Specialist 看采集质量](posts/umi-specialist-data-collection-device-comparison.html) | UMI Arena D01–D13、Fisheye-VLA、CamVLA | Specialist 重点：双镜头分工、标签因子图、延迟与开放边界；数据规模、触觉和后训练接口 |
| 2026-11-15 | [三维重建的边界：相机看见了什么，模型又补出了什么](posts/dust3r-pi3x-mapanything-viewcrafter-3d-robotics.html) | 稠密点图、排列等变、几何分解、点云条件视频扩散、3DGS | 数据单位、观测与生成来源、几何／外观分表、内容资产成本与机器人实测 |
| 2026-11-15 | [从 Pi3X 到持续导航的第一年：先验证几何，再验证记忆](posts/bevformer-uniad-pi3x-compass-one-year-roadmap.html) | BEVFormer、UniAD、Pi3X、Compass 1、MapAnything | 规划导向接口、离线几何教师、因果消融、五阶段门槛与有限试点 |
| 2026-11-14 | [Compass 1 如何让机器人找回刚才经过的地标？](posts/compass1-camera-geometry-memory-navigation.html) | Archon Compass 1、Pi3、MoGe-2、Cosmos3-Edge-4B | 离线几何与在线历史地图、问答监督、真机分母、异步吞吐与部署依赖 |
| 2026-11-14 | [从 BEVFormer 到 WorldEngine，自动驾驶如何学习示范之外的状态？](posts/bevformer-uniad-worldengine-simscale-robotics.html) | BEVFormer、UniAD、WorldEngine、自动驾驶 SimScale | 空间表征、规划查询、交互经验、后训练、反事实数据与机器人迁移 |
| 2026-11-14 | [Anchor1、SONIC 与 SuperMimic：精度、规模与控制成本](posts/anchor1-sonic-supermimic-control-analysis.html) | Anchor1 v1、SONIC v4、SuperMimic v2 | 稀疏目标、解码器误差反馈、精细真机跟踪、训练集覆盖与算力成本 |
| 2026-11-14 | [Ropedia Xperience 2 如何把人类示范对齐到三维场景？](posts/ropedia-xperience2-data-model-industry.html) | Xperience 2、EgoX、Holi-World、W0、DONIC、A0／ETM | 真实开放范围、配准质量、模型分工、仿真轨迹验收与产业成本 |
| 2026-11-13 | [预训练之后，机器人如何继续学习](posts/embodied-ai-weekly-2026-11-13.html) | AMP1、RoboScript／WICL、MR0 v3、NVIDIA CoRL 平台 | 纠错数据、演练记忆、恢复权限、实际耗时与复现成本 |
| 2026-11-13 | [Ropedia W0：跨本体世界预测背后的数据工厂](posts/ropedia-w0-data-model-analysis.html) | Xp-Data、Xp-Teleop、Ropedia W0 5B/A14B、FastWAM 初始化 | 采集与人工标注、同步字段、跨本体预测、控制迁移和复现成本 |
| 2026-11-12 | [HumanWAM 对比 GR00T 2：架构、数据与部署](posts/humanwam-groot2-wam-comparison.html) | HumanWAM 两个配置、GR00T 2、Zero-WAM、DreamZero、两项 OpenWAM、EgoWAM、GEN-1.5 | 架构、视角与动作对齐、可比评测、后训练与部署 |
| 2026-11-12 | [机器人出错之后：NVIDIA 与 TinyAstral 的两种改进时机](posts/agentic-robotics-nvidia-rsi-tinyastral.html) | COMPASS、Vesta、ASPIRE、ENPIRE、AW-0、GR00T 2、TinyAstral | 运行与开发智能体、框架改进、策略更新、蒸馏与全成本 |
| 2026-11-06 | [触觉反应、现场可靠性与协作式机器人学习](posts/embodied-ai-weekly-2026-11-06.html) | T-Rex、Stretch Gen 2、Sidekick、灵巧手综述 | 分层智能与现场反馈 |
| 2026-11-07 | [从人类视频到机器人行动：HumanScale 与 HumanWAM 路线解析](posts/humanscale-humanwam-analysis.html) | DA Group 的人类视频到机器人路线 | 数据配方、本体对齐、零样本与后训练 |
| 2026-11-07 | [AW-0 的 MoT 架构：代码、视频与动作之间的信息流](posts/nvidia-agentic-wam-mot-dexterity-analysis.html) | AW-0、EgoScale、T-Rex、DexTacWAM、Dexplore | 多模态专家、技能组合与接触闭环 |
| 2026-11-07 | [GPT-6 Astra 能直接控制机械臂吗？](posts/gpt6-astra-robotics-new-stack.html) | 直接控制、RoboICL、ASPIRE、ENPIRE、RoboHarm 等 | 通用模型进入控制回路后的系统分工 |
| 2026-11-12 | [GR00T 2 的 300 次装配试验：策略、纠错与失败恢复](posts/nvidia-gr00t-2-wam-analysis.html) | WAM、X-Adapt、Agentic GR00T、Turbo | 数据规模、适配成本、恢复与端侧延迟 |
| 2026-11-12 | [MuJoCo 4：更好的仿真，如何创造产业价值](posts/mujoco-4-industrial-value.html) | 仿真、Studio、训练与数字资产 | 可靠性相同时能否降低试验与集成成本 |
| 2026-11-12 | [Apple HALO：人形机器人如何学会在家里行动](posts/apple-halo-humanoid-control-analysis.html) | 数据生成、场景与渲染、动作生成器、跟踪器 | 模块化数据工厂与生成式渲染边界 |
| 2026-11-12 | [CoRL 2026 的灵巧手研究中，哪些策略真的用到了触觉？](posts/corl-2026-dexterous-hands-sharpa.html) | Play2Perfect、OpenDexGrasp、DEX-X、WM-Craftnet、Touch2Trace | 同一硬件下的数据、触觉、控制与泛化差异 |

`posts/my-first-post.html` 是历史占位文章，不计入研究分析，也不作为技术结论来源。

## 1. 触觉反应、现场可靠性与协作学习周报

内容简介：从四项进展说明机器人能力依赖高层模型、反应控制、硬件与运营之间的接口。

- T-Rex：文章记录约 5Hz 的视觉语言动作生成与约 20Hz 的触觉修正。关注点是较快的触觉反馈能否处理滑移、压力与形变，不将高层策略频率写成触觉回路频率
- Stretch Gen 2：以现场运行经验如何反过来改变产品设计为主线，区别长期使用反馈与实验室演示
- Sidekick：协作学习与适配工具属于团队工作流，不能直接当作机器人泛化能力的证据
- 灵巧手综述：从执行器、传感器、数据到评测共同分析，避免只比较策略架构

保留判断：分层智能是文章的综合解释，不代表这些工作已被集成为同一个系统。

后续跟踪：触觉回路的端到端延迟、接触失败恢复，以及现场维护和人工干预数据。

来源入口：[T-Rex](https://www.dexmate.com/research/t-rex)、[Stretch Gen 2](https://bostondynamics.com/news/boston-dynamics-launches-next-generation-stretch-robot)、[Sidekick](https://www.sidekickrobotics.ai/news)、[灵巧手综述](https://arxiv.org/abs/2611.06724)。

## 2. DA Group：HumanScale → Open-HumanScale／HumanWAM

内容简介：先解释人类第一视角视频为何值得用于预训练，再分析统一动作表示、人机联合训练及目标图像条件如何把经验落到机器人上。

- HumanScale 的重点是受控比较人类视频与真机数据的预训练价值，不只是数据更多
- Open-HumanScale／HumanWAM 文章记录 50,000 小时开放配方；后续比较须核对视频来源、动作标注、筛选流程与开放范围
- HumanWAM-Vanilla 与 HumanWAM-Goal 分别用于讨论预训练迁移和视觉目标条件，不能混为同一评测设置
- 已有文章明确区分：92.70% 与 84.60% 属于后训练结果；13.94% 是其记录的真正不使用目标任务演示的零样本平均结果。引用必须保留任务集合与训练条件

保留判断：人类数据提供广泛先验，机器人数据仍承担本体对齐、接触校准与安全验证。视觉上合理的预测不能证明摩擦、力和柔性接触可执行；局部 scaling law 不能外推为任意场景的通用性。

后续跟踪：跨本体对齐成本、零样本失败类型、目标图像获取方式，以及新增真机数据的边际收益。

来源入口：[官方项目](https://dagroup-pku.github.io/open-humanwam/)、[HumanScale](https://arxiv.org/abs/2606.20521)、[Open-HumanScale](https://arxiv.org/abs/2611.06817)、[代码](https://github.com/DAGroup-PKU/HumanNet/tree/open-humanscale)。

## 3. NVIDIA 参与的 Agentic WAM／MoT 与灵巧手路线

内容简介：从未来视频与动作联合生成，推进到可复用技能程序，解释代码、视频和动作专家如何协作。

- AW-0：分析 Agentic WAM 的技能程序与控制逻辑；MoT 是不同模态 Transformer 专家之间的结构分工，不能笼统等同于通用 MoE 路由
- EgoScale：作为人类视频扩展数据的相关路线，不把它与 AW-0 当作同一个训练系统
- T-Rex 与 DexTacWAM：用于比较触觉反应和视觉触觉预测，关注触觉是否真正进入部署闭环
- Dexplore：提供仿真、动作参考与强化学习优先的对照，不生成未来视频也可以获得有用技能

保留判断：视频质量不能替代控制成功率。文章提出慢速任务智能体、中速动作／世界模型、高速触觉与稳定控制的组合，这是系统设计判断，不是各论文已经共同验证的产品架构。

后续跟踪：MoT 跨模态一致性、技能调用和验证失败、训练与推理预算，以及触觉消融是否真正改变接触任务表现。

来源入口：[AW-0 项目](https://agentic-wam.github.io/)、[AW-0 论文](https://arxiv.org/abs/2610.30136)、[EgoScale](https://research.nvidia.com/labs/gear/egoscale/)、[DexTacWAM](https://arxiv.org/abs/2609.24976)、[Dexplore](https://research.nvidia.com/labs/srl/projects/dexplore/)。

## 4. GPT-6 Astra 之后的机器人路线更新

内容简介：现有文章讨论通用模型直接输出部分低频机器人动作、上下文学习，以及生成／修复技能的 Agentic 路线，并重新安排 VLA、WAM 和经典控制的职责。

- 直接控制相关工作：关注开放语义与场景变化，同时记录精密接触、快速反应和复杂双臂任务的边界
- RoboICL：关注上下文示例带来的临时适配，区分上下文学习、参数微调和目标任务数据依赖
- ASPIRE、ENPIRE、LAW 与 AW-0：分别用于技能、策略更新和预测路线比较，不能用“会规划”代替执行闭环
- RoboHarm：用于讨论模型文字安全与物理动作安全之间的差距，强调独立动作限制、监控和急停

保留判断：文章主张通用模型改变系统分工，并未认定其取代所有机器人基础模型；高频控制、接触与独立安全层仍有必要。

再引用前必须核验：模型准确名称和发布记录、论文版本、各实验实际使用的模型与动作接口。这里记录的是已有文章内容，不能把旧文叙述当作产品或 API 的最新状态。

后续跟踪：同预算对比、低频动作与高速控制交接、上下文数据成本、长任务恢复和危险动作评测。

来源入口：[文章所列模型文档](https://developers.openai.com/api/docs/models/gpt-6-astra)、[直接控制评估](https://arxiv.org/abs/2609.24170)、[RoboICL](https://arxiv.org/abs/2609.34261)、[ASPIRE](https://research.nvidia.com/labs/gear/aspire/)、[RoboHarm](https://robocurve.org/roboharm/)。

## 5. GR00T 2：WAM 与部署现实

内容简介：沿着 GR00T N1／N2 到 GR00T 2 的变化，分析联合未来视频与动作生成、混合数据、本体适配、少样本更新、智能体恢复和 Turbo 端侧运行。

- 数据与模型：文章记录约 436,000 小时异构预训练数据与 2B 参数模型；小时数不能直接当作真机有效操作数据量
- 泛化：Dexter-50 上的 40% 零样本到 95% 五样本结果带有筛选条件，不可写成所有新任务的统一成功率
- X-Adapt：没有遥操作不等于没有机器人数据；新增本体还需对齐相机、状态和动作空间
- 长程可靠性：文章记录的 292/300 杂乱装配包含智能体与恢复程序的贡献，不能归为裸策略成功率
- Turbo：记录的 124ms 是模型预测延迟中位数，不是完整基础模型在 50Hz 下闭环执行；高速稳定控制是另一层

保留判断：这是更完整的基础模型系统，但不能凭这些实验直接认定为可长期部署的通用机器人。安全事件、持续干预率、任务能耗、完整适配成本和独立复现仍需单独评价。

后续跟踪：Turbo 的速度／能力取舍、触觉是否进入策略、跨本体真实适配费用，以及选定对象之外的泛化。

来源入口：[官方项目](https://research.nvidia.com/labs/gear/gr00t-2/)、[技术白皮书](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf)、[GR00T N1 报告](https://arxiv.org/abs/2503.14734)。

## 6. MuJoCo 4：产业价值

内容简介：以工厂中的失败、重置、工装和测试成本为起点，讨论仿真能否减少昂贵的真机试验。

- 版本归属：区分 4.0.0 本次新增功能与自 3.0 以来跨 39 次发布的累计演进，不把 Studio、GPU 或可变形工作流全部写成首次在 4.0 出现
- 训练吞吐：衡量每单位成本产生的有效经验，不能只比较仿真步数或 GPU 利用率
- 工程协作：Studio 与可复用数字资产的价值体现在调试、问题定位、集成和模型复用
- 2026-11-21 补充 Antigravity Robotics：Google 11 月 17 日发布，属于智能体开发与集成工具层。YAM＋外置深度相机约 10 分钟接入与传送带分拣约 1 小时端到端来自不同演示，无同条件基线或持续节拍。推荐先做场景与可回放回归，再用留出零件、带速和独立安全控制验收真机。来源：[发布公告](https://developers.googleblog.com/gemini-hydrogen-for-robotics/)、[官方仓库](https://github.com/google-deepmind/robotics-antigravity-plugin)
- 仿真到真机：必须标定接触、摩擦、传感器和对象参数，再用留出的真实试验判断迁移效果
- 升级边界：迁移要核对版本差异和第三方依赖；仿真通过不能代替物理系统安全验证

保留判断：产业价值是相同可靠性下减少成本，或相同预算下提高真机可靠性。版本发布和精选演示并不证明柔性操作已经可以规模化部署。

后续跟踪：为一个反复发生的高成本工位故障建立等预算试点，记录真实节拍、干预、校准与维护成本。

来源入口：[发布说明](https://github.com/google-deepmind/mujoco/discussions/3773)、[4.0.0 变更记录](https://mujoco.readthedocs.io/en/4.0.0/changelog.html)、[Studio](https://mujoco.readthedocs.io/en/4.0.0/studio/index.html)、[Playground](https://playground.mujoco.org/)。

## 7. Apple HALO：模块化人形控制与渲染

内容简介：以 Unitree G1 的室内运动为对象，拆解数据生成、仿真渲染、动作生成器训练和低层跟踪器训练，讨论生成式渲染能替代哪些模块。

- 数据工厂：场景、动作、摆放／渲染分阶段。Infinigen、Kimodo 和导出管线承担不同职责，模块之间应保留可追溯接口
- 数据质量：参考动作、约束、重试、接受标记和摆放回退仍有人工设计；“合成”不等于无需人类投入，也不等于所有回合都通过同等验证
- 渲染：区分场景光照烘焙、轨迹回放、相机标定和视觉观测导出
- 训练：动作生成器与身体跟踪器的任务和输入不同；不要把参考动作生成当作直接输出电机控制
- 生成式渲染：可以研究替代 RGB 外观生成，但不能据此移除动力学、碰撞、状态真值和控制监督。需检查时序一致性、几何、接触、延迟及视觉与动作对齐
- 复现成本：文章记录数据合成使用 250 张 H100 约 48 小时，生成器使用 64 张 B200，跟踪器使用 4 张 H100；缺少全部时长时不能推算完整训练账单。代码公开范围与权重／数据开放范围分别核验

保留判断：受控实验演示，具有真机迁移证据；长期安全、干预率、全成本尚不能从现有结果确定。

后续实验建议：固定动作、场景和策略预算，只替换 RGB 渲染；在留出真实房间测量完整技能成功率与失败类型，再决定生成式外观是否值得采用。

来源入口：[论文](https://arxiv.org/html/2611.06908v1)、[项目](https://apple-aiml-research.github.io/ml-halo/)、[数据管线](https://github.com/apple-aiml-research/ml-halo/blob/main/datagen/docs/data_pipeline.md)、[LucidSim](https://lucidsim.github.io/)、[RoboRender](https://robo-render.github.io/)。

## 8. CoRL 2026：从 Sharpa 看灵巧手研究

内容简介：以多项工作共同使用的 22 主动自由度 Sharpa Wave 为入口，比较接触选择、精密装配、人类视频迁移、状态记忆与触觉时延，再用 Tesollo 上的 Touch2Trace 提供不同硬件对照。

关键边界：未找到完整、可独立核验的全会硬件统计，不能将 Sharpa 写成已经证实的“大会使用最多”。主会论文、Workshop 和同期数据集发布必须分开。

| 工作 | 文章记录的路线与结果 | 必须保留的解释边界 |
| --- | --- | --- |
| Play2Perfect／主会 | Play RL 预训练后做任务仿真微调；论文报告特定协议下 33 倍样本效率；真机 0.5mm 间隙插入 6/10 | 不是全开发费用减少 33 倍；每个任务仍需适配；无真机策略微调不等于未做任务训练；分阶段装配不能当完整链成功率 |
| OpenDexGrasp／主会 | 语言与几何条件的 flow matching 功能抓取；124 万合成抓取加 2.742 万对齐位姿；真机平均 72% 对比基线 59% | 开环执行，触觉纠正为后续方向；功能抓取成功不等于完成完整工具任务 |
| DEX-X／主会 | 人类单目视频 → 仿真特权教师 → 点云／本体／触觉学生；立方体抓取 28/30，无触觉 11/30 | 未见薄立方体 23/30，但另两种物体各 8/30，泛化不均匀；零样本真机迁移不等于无仿真训练 |
| WM-Craftnet／主会 | 循环世界模型估计手物状态，结合 PPO；深度、本体、触觉和动作历史共同输入 | 是状态估计辅助控制，不是搜索未来视频；真机成功定义为 20 秒内转过半圈；模拟回报消融不能直接当硬件成功率 |
| Touch2Trace／主会 | Tesollo DG-5F 加自定义压力阵列；12 条任务示范共 10.1 分钟；轻量策略 60Hz、推理约 3.4ms | 任务示范不含独立编码器预训练；同一条件达到 10cm 为 93%，20cm 为 57%；少于 5 秒的起始中止被排除；不能泛化否定所有 diffusion |
| SharpaDex／数据集 | 300 小时、28,993 回合、59 项遥操作任务 | v3.0 与 v2.1 是同一批示范的不同导出，不能重复累计；65 维结构含 7 个为零的躯干维度；记录的 CC BY-NC 4.0 需按数据卡重新核验 |
| DexAgent／Workshop spotlight | 智能体、技能与验证器生成仿真数据；11 项真机任务学习策略平均 63.6%，最强基线 18.2% | 回放的 11/11 是每项至少 10 次中成功一次，不是 100% 运行可靠性；生成验证器也需被验证 |

保留判断：同一只手不意味着同样使用触觉；Play2Perfect、OpenDexGrasp 的相关部署输入与 DEX-X、WM-Craftnet 不同。任务、感知、重置和算力不一致，不能横排成功率形成排行榜。文章将证据判断为有意义的受控真机实验，而不是长期工业运行验证。

后续跟踪：完整任务与恢复成功率、换对象的固定适配预算、传感到执行全链延迟、指尖维护、持续运行和总成本。模块组合是未来实验建议，不是论文已证明的现成系统。

来源入口：[Play2Perfect](https://play2perfect.github.io/)、[OpenDexGrasp](https://opendexgrasp.github.io/)、[DEX-X](https://dexx-code.github.io/dexx-code/)、[WM-Craftnet](https://wmcraftnet.github.io/)、[Touch2Trace](https://grmmtt.github.io/corl26-touch2trace/)、[SharpaDex](https://huggingface.co/datasets/Sharpa-Robotics/SharpaDex-v1.0)、[Workshop](https://dex-manipulation.github.io/corl2026/)、[DexAgent](https://dexagent1.github.io/)。详细论文、配置和评测链接见原文章来源列表。

## 9. HumanWAM 到 GR00T 2：配置、数据与工程对照

内容简介：将 HumanWAM-Vanilla、HumanWAM-Goal 和 GR00T 2 分开，比较共享 DiT、动作专家、串行／联合生成、视觉目标与人类视频上下文；附架构图、部署流程图、数据和评测表。

- 版本依据：Open-HumanWAM arXiv v2 与 GR00T 2 白皮书，核对日期为 2026-11-12。旧文使用的 Open-HumanScale 名称不要直接覆盖新版 Open-HumanWAM 的具体配置
- Vanilla 使用 Wan2.2-TI2V-5B 加动作专家，最终配方采用 IDM 串行推理；Goal 改用 Cosmos3-Nano-16B 主干及 49 维混合动作。不能把 Goal 改善全部归因于视觉目标，也不能把主干参数量当整个系统参数量
- 区分 Human-1M 原始约百万小时、进入 GR00T 2 inventory 的 402,730 小时与 100K 公开子集；UMI-10K 为 10,184 小时、94.2 万合格回合。EgoPro 是同步头腕视角过渡数据，不能重复加到已有语料小时数中
- Head + Wrist 增加不一定改善泛化：引用 HumanWAM 视角消融时保留注意力和动作配置。Vanilla RoboTwin 后训练为 92.08／68.88，Goal 为 92.70／84.60，Goal 零样本均值 13.94，不能混用
- RoboDojo 不同报告采用六组或五维汇总；GR00T 2 Agent／RL 表仅布局库 0，不能与官方三布局库分数直接混排
- 明确区分两项同名 OpenWAM：OpenWAM-α 模块化预训练项目与 Stanford 可组合框架；后者的 VTA／Joint LIBERO 数字不能移到 α 名下
- Generalist 官方材料没有建立独占 Wrist-only 配置或匹配的多视角消融；文中的 Wrist-first 属工程解读，不应变成已确认事实，也不能认定 GEN-1.5 已公开 WAM 目标
- GR00T 2 RL 表保留每任务／方法 50 次试验、重置与时限匹配，以及统计显著性的限定；UMI→YAM 可免同任务 YAM 示范，但仍用本体数据、对齐与标定
- 运行时延以计时范围和硬件为准：Dexter 优化计时不含预取 VAE；G1 Turbo 计时包含 VAE。两者 2B 配置不意味着相同 token 与运行成本

后续跟踪：匹配数据／时延预算的强 VLA 对照、接触与恢复数据的边际收益、相机配置的全成本、低延迟世界预测的动作消融。

## 10. Agentic 机器人与 RSI：从失败到验证过的修正

内容简介：解释 2026 年多条 Agentic 路线为什么同时推进，按部署期推理、技能程序改进、策略实验、学习式代码接口和运行框架 RSI 分类，而不只堆叠论文。

- COMPASS 的编码智能体用于导航开发；部署时仍由 RGB／里程计／目标到速度的策略执行，不能把它误写成每个控制周期都有 LLM
- Vesta 展示运行时具身推理；R2R-CE val-unseen 的 SR 55.5、SPL 50.8，与专用模型 SR 55.4、SPL 52.1 对照，不能仅凭 SR 写成全面超过
- ASPIRE 累积程序与验证过的技能修正；ENPIRE 自动化重置、验证、策略改进和物理实验，两者改进对象不同
- ENPIRE 的 99% 为 pass@8，子任务最多八次基于失败的上下文重试，不是首试 99%。并行机器人研究不是已经验证的多机器人生产任务协同
- AW-0 真机 71.1 为平均进度 rubric，不是完整任务成功率。其混合执行改善随机场景，也降低干净场景成功率，应保留权衡
- 用户所指 tinyastra 的正式对应工作为 TinyAstral，方向是 RSI，而不是 ETH RSL。教师权重冻结，先通过配对检验改进工具、反馈、记忆和恢复，再冻结框架并蒸馏学生
- TinyAstral 在相同 500 个 RoboTwin 回合，教师 33.4→63.6，4B 学生为 62.8；学生在各框架快照分别训练，不能称学生全程参数冻结
- TinyAstral 的约五分之一成本指特定部署子集的加速器时间，不是整机节拍或总训练成本。离线 next-call 准确率也不能改写成真机完整任务成功率

后续跟踪：独立验证器误报、选择／评测分离、多轮候选搜索过拟合、工具依赖与回退、跨本体技能迁移、计入感知和执行服务后的总成本。

## 跨文章延续的分析主线

- 数据规模之后要追问有效覆盖、接触监督、失败／恢复数据与新增任务成本
- 区分未来视频预测、潜在状态估计、动作生成、技能程序和高频反馈，不能全部统称为“世界模型更强”
- 判断泛化时写清零样本、少样本、微调、仿真专项训练、筛选条件和真机环境
- 任务理解、预测控制、触觉／稳定控制可以协作，但每层延迟、接口和失败接管都需要实际测量
- 产业判断同时看完整成功率、节拍、干预、恢复、安全、维护与总成本；单个漂亮视频不提供这些证据
- 同一技术在不同文章中再次出现时，解释本次新增证据，避免重复铺陈旧介绍

## 新文章后如何更新本文件

每篇新增或实质更新的研究博客，都补充：日期与站内链接、内容简介、对应工作、数据与模型路线、关键结果及评测条件、我们的判断、尚未解决的问题、原始来源和后续跟踪点。

若新证据推翻旧判断，记录修正原因并同步检查旧文章；不要只覆盖记忆中的数字而留下旧文错误。不要根据本索引自动转引历史数字，正式发表前仍按编辑原则重新核验。

## 11. Ropedia W0：数据工厂与模型效果

- 文章：[Ropedia W0：跨本体世界预测背后的数据工厂](posts/ropedia-w0-data-model-analysis.html)，2026-11-13，技术分析栏目，完整中英文
- 核对来源：[论文 v1](https://arxiv.org/html/2610.26855v1)、[项目](https://ropedia.github.io/ropedia-w0/)、[代码库](https://github.com/Ropedia/ropedia-w0)、[Xp-Teleop 数据卡](https://huggingface.co/datasets/ropedia-ai/Xp-Teleop)、[模型卡](https://huggingface.co/ropedia-ai/Ropedia-W0)，再次引用需重新核查发布状态
- Xp-Data 约 10k 人类小时（14 个公开数据集＋超过 6k 小时四鱼眼自采）与约 3k 机器人小时（13 个公开数据集）。自采多视角不等于每个模型输入都是四路 RGB；Xp-Teleop 是独立小型评测集，不应当成新增大规模训练数据
- 关键数据工作：几何估计、人手重建、机器人 FK 投影人工修正、分层语言描述、质量核验与逐帧同步。数据采集费和标注费应分开，完整人工工时与每有效小时成本尚未建立
- Xp-Teleop：27 回合、543 段、96,064 帧、30 fps、1280×720；双人分别控制操作与移动，保留失败与恢复。公开卡列出 51 关键点、35 维 q、IMU 和触觉。原始深度文件未发布；pour_and_wash_the_plate c026–c032 的骨架叠加版本过旧，以干净 RGB 与 frames.npz 为准。不要把数据里有触觉写成模型已使用触觉
- W0 是给定首帧、文本、未来相机与骨架条件的视频世界模型，不是直接执行语言指令的纯策略。5B 稠密；A14B 约 27B 总参数、14B 每步激活。人类预训练后混合中训练；零样本预测不等于机器人零样本完成任务
- 表 4 零样本 PSNR：ω-HOME 5B mid 17.82、A14B mid 19.55、Cosmos3-Nano 16.24；Xp-Teleop 分别 14.98、16.42、13.69。像素指标不能等同物理正确或成功率
- 表 6 FastWAM 初始化：完整约 43 示范／任务，LIBERO-Plus 50.06%→56.82%（+6.76pp）；10 示范相机扰动 18.32%→10.94%，不能写成所有扰动提升。真实 G1 33.3%→56.7% 为任务进度分
- 复现：两个 5B 权重、18 示例，公开推理至少 40GB 显存、31GB 峰值、验证 H200；A14B、后训练和评测相关发布仍应查清单。论文 4 步学生 21.3 fps、首块约 1.4 秒；公开默认 50 步推理不等同流式模型。权重 CC BY-NC 4.0、代码 Apache-2.0、数据 CC BY 4.0，基础模型另有条款
- 独立判断：值得借鉴统一数据模式、几何对齐与离线策略筛选；属于受控研究演示。下一步看标定误差容忍、接触后果准确度、完整真机成功率，以及扣除标注与错误建议后的真实试验节省


## 12. 第 46 周周报：预训练之后如何继续学习

- 文章：[预训练之后，机器人如何继续学习](posts/embodied-ai-weekly-2026-11-13.html)，完整中英文，周报栏目。覆盖新加坡时间 2026-11-06 18:00 至 2026-11-13 18:00，已核对远程主分支避免同周重复
- 日期依据：AMP1 v1 为 UTC 11 月 6 日 18:59（新加坡 11 月 7 日）；WICL 为 UTC 11 月 9 日 18:59（新加坡 11 月 10 日）；NVIDIA 公告 11 月 9 日。MR0 v1 为 UTC 11 月 5 日，明确作为 v2／v3 的修订回顾，不能把所有结果称为本周新实验
- [AMP1](https://arxiv.org/html/2611.09892v1)：真实 Franka 三实例、12 任务、各 9 次，Opus 5.5 完成 104/108；成功试验均值 280 秒，推理 211 秒。五分钟执行预算不含推理；主表 AMP1 可恢复控制器错误，基线遇错误终止，必须保留这一公平性限定。$1.39 是论文按当时表价核算的 RoboLab 仿真 API 回合费用，不是机器人总成本
- [RoboScript](https://archeone-ai.github.io/RoboScript/)／[代码](https://github.com/ArcheOne-AI/RoboScript)：一条任务示范＋仿真演练＋冻结记忆，不等于零经验。50 RoboTwin 2.0 任务 clean 83.6%、random 83.2%、平均 83.4%，是 Agent 系统，不直接与纯 Policy 混排；仿真 ALOHA 到真 PiPER 需要坐标、运动学、夹爪适配。项目 API 费用 $308／$1,911 含全部 50 任务与 1,000 评测回合，非真机运营成本
- [MR0 v3](https://arxiv.org/html/2611.08577v3)：15,060 小时清洗数据池＝3,235 开源真实＋7,530 授权真实＋4,295 仿真，12 本体；数据池小时数不等于训练曝光，排除底盘运动。Rollback 保留被替换策略片段与人工修正；网线插入同数据、每方法 30 次自主评测，CFG-DAgger SR70%／PS0.90，RECAP60%／0.67，是后训练结果。Agent 记忆部署为定性展示。公开模型与 RoboDesk 不代表授权数据全部可再分发
- [NVIDIA CoRL 公告](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)：GR00T 2 40/50 任务至少成功一次不等于每试验 80% 成功。AlphaNIST >98% 是训练成功率，约39倍是相对 GPU 时间，不等于工厂部署指标。Lab-Arena0.4 为开发者预览；DexBench 公告15任务4场景。每次引用检查发布资产与版本
- 独立判断：纠错数据、回合内恢复和可审查任务记忆在改变模块分工。仍属于受控实验演示；团队应统一恢复权限，核算完整成功、实际耗时、人工、重置及安全事件，先做匹配条件的小试点


## 13. Ropedia 最新进展：从人类视频到可复用机器人世界

- 文章：[Ropedia Xperience 2 如何把人类示范对齐到三维场景？](posts/ropedia-xperience2-data-model-industry.html)，2026-11-14，技术分析栏目，完整中英文；与 11 月 13 日 W0 专题互补，不重复宣称 W0 是最新发布
- 最新依据：[Xperience 2 v1](https://arxiv.org/html/2611.17060v1)，UTC 11 月 12 日提交；其他模型线作为较早背景。各组件衔接属于我们的路线综合，尚不是已验证联合部署系统
- 规模：论文发布扫描集合 1,589；更广采集清单为 596 地点、4,230 记录、74 任务、131 小时。场景按扫描计数，不等于独立物理地点。不能把 Xperience-10M／EgoX-Data-6M／Xp-Data／Xperience2 的规模相加
- 核查 [当前 HF 数据卡](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2)：首批126场景、约1.07TB；首批文件尚未附记录到扫描配准变换。网页 still-coming-soon 标记不能代替实际文件与数据卡状态。每次再引用须重查批次
- HOMIE四全局快门鱼眼＋IMU＋四声道音频，配手持LiDAR扫描；传感器观测／几何与运动估计／模型生成描述要区分。下肢为推断，遮挡手可能缺失；不是全部动作捕捉真值
- [配准工具](https://github.com/Ropedia/Ropedia-Xperience-2/blob/main/docs/scene_registration.md)：CPU单对配准，要求已处理导出数据，不是完整传感器流水线；PASS留出平移中位数≤5cm、p90≤12cm，缺深度不能PASS；VERIFIED仅视觉配对，输出文件存在不保证PASS。全局变换不能纠正局部SLAM漂移
- QC：保留1589中507为Reuse；91无显式QC记录按规则赋Usable，33冲突按最佳等级；不能称每个保留场景都均匀验证或可直接仿真。20场景评测子集只含Perfect/Usable
- 模型：EgoX1.2B为联合重建，50h/5.4M为数据子集而完整训练混合约280h；Holi-World约80K QA训练4B空间模型；W0为条件预测；DONIC为参考条件跟踪，BiHOI1575序列/229物体/14.77h，仿真未见轨迹86.79→88.68%、未见物体57.32→59.76%；A0链接现为ETM／COAP，42任务3种子×50布局自评70.24%，不等于无需离线任务开发
- 关键评测：20场景Boxer AP25 24.69/AP50 6.09；500空间题Gemini2.5Pro74.2/GPT6AstraHigh71.8/HoliWorld4B67.8为问答准确率。深度按场景中位数尺度对齐，不能证明米制恢复
- 生成：一个仿真住宅八子任务，30/30留出初始状态完成，轨迹约2.2min、单worker计算10–16min，非新任务／真机泛化。重定向四段同场景记录先减速2倍，指尖中位数0.40–0.55cm为仿真跟踪；饮水机演示水量是规则不是流体仿真
- 商业和产业：数据CCBYNC、配准代码Apache2.0、W0权重NC；研究可下载不等于可直接商用。潜力是减少场景重建、重置与数据迭代，仍要补分割关节化、接触参数、配准、验收、隐私与授权成本
- 独立判断：部分开放基础设施的受控实验演示。先在已知现场按相同真机验收标准对照现有流程，计每工程师日的合格结果；未来重点看完整配准占比、接触标定、新任务与新现场留出真机成功率、人工修复和完整成本。尚未证明物理智能缩放定律


## 14. Anchor1、SONIC 与 SuperMimic：精度、规模与控制成本

内容简介：比较三者优化的不同瓶颈，解释五位姿参考、FSQ token、解码器显式误差反馈、世界模型可微训练，并分开真机精度表与仿真覆盖率表。

- Anchor1 无运行时重定向不等于无离线重定向；训练仍使用机器人参考与质量筛选。1,081.37 小时含 688.37 原始与 392.99 镜像小时，不能当独立采集
- Anchor1 真机表为 G1、51 条站立伸手与 72 条内部序列；全局手腕误差 44.58／75.69 mm，SONIC-G1 98.15／234.37，SONIC-SMPL 166.70／314.00。不是完整操作成功率；不同接口及 60／900／180 ms 前视不等于网络延迟
- Anchor1 真机使用 re-locate，不输入全局定位；光学骨盆跟踪仅用于评分。Global 与 re-locate 模式必须区分；局部好不能代替全局好
- SONIC 以 v4 为准：611 小时训练、最大 42M 参数、约 21k GPU 小时；Orin 推理 1–2 ms、策略 50 Hz、电机发送 500 Hz，不混成同一频率
- SuperMimic v2 的 129,514 条为两方法训练动作，确定性仿真无噪声／域随机化，179→25→0 是覆盖率，不是新任务泛化或真机零失败。2 H100×9.8 小时为 19.6 GPU 小时
- SuperMimic 受控 LAFAN1 比较比跨系统倍率更有算法解释力。未有 Anchor1 与 SuperMimic 的同协议精细控制排名
- Anchor1 两项采集任务有效示范数／小时：43、62；SONIC v1.1 SMPL：9、41。不是自主策略成功率，也不能推广全部操作者成本
- 截至核对，Anchor1 权重／部署工具为年底计划；SONIC 有运行代码和权重；SuperMimic 核实论文及浏览器演示，不据此认定完整训练部署包公开

保留判断：三条路线可能互补，但联合可微训练与精确 token 反馈是建议实验，不是现成验证系统。单一本体、物体接触、重建误差、持续安全仍是边界。

来源：[Anchor1](https://arxiv.org/html/2611.00193v1)、[SONIC v4](https://arxiv.org/html/2511.07820v4)、[SuperMimic v2](https://arxiv.org/pdf/2610.28480v2)。

## 15. BEVFormer、UniAD 到 WorldEngine 与 SimScale

内容简介：分析从共享空间记忆、规划导向查询接口，走向交互式数据生成和失败驱动后训练，对移动导航与操作行业的启示。

- 时间与谱系：BEVFormer 首稿 2022-03，UniAD 2022-12，SimScale 2025-11，World Engine 论文 2026-06。后两者为互补工具，不是四个连续模型版本；WorldEngine 基准为 VADv2 风格规划器，不将所有提升归为 UniAD
- BEVFormer NDS 56.9 对应 V2-99 加额外深度预训练，不是导航成功；UniAD 原始开环表平均 L2 2.11→1.03 m、碰撞指标 0.71%→0.31%，不是实路事故率
- WorldEngine 将 3DGS 外观渲染与扩散行为世界模型分开，失败挖掘→重建→交互→带 KL 先验约束的后训练。公共仓库截至核对仍标记 BWM 集成未完成，不能把论文完整系统当完整公开复现
- WorldEngine 稀有 4 秒仿真回合 SR 73.66→88.89，PDMS* 60.98→70.12；必须同时看进度，合成回放 SR 高但 EP 仅 32.49。量产实验超过 10,000 仿真场景最多相对降碰撞 45.5%；约 200km 三次路测零接管、基础一次干预，不推导长期事故率
- 14 倍数据等效是对 12k–103k 场景扩展曲线外推，不是与 14 倍采集模型实测
- SimScale 指 OpenDriveLab 自动驾驶工作，区别同名云仿真及 2026-11 智能体操作项目。147k 恢复式／237k 规划式派生场景；不等于独立地点。NAVSIM v2 EPDMS 为复合基准分数，不能与 WorldEngine PDMS* 或真机 SR 横排
- ResNet34 下 navhard：LTF 24.4→30.2，DiffusionDrive 27.5→32.6，GTRS-Dense 38.3→46.9；navtest 分别 81.5→84.4、84.2→85.9、82.3→84.6。按同一模型有无仿真配对
- 仿真比例增加不必然持续改善：LTF 在测试范围 1:1 后饱和退化，扩散多模态与探索型专家更适配多解监督；不能外推无限 scaling
- SimScale 数据卡头部 Apache 与正文 nuPlan 数据 CC BY-NC-SA 有差异，分别核查代码与数据许可

保留判断：机器人应建设失败到学习闭环，先小规模验证仿真与真机排序。3DGS 不提供接触物理；操作需关节物体、力／触觉、动力学校准和独立验收。行业价值以匹配吞吐和总成本后的干预／失败降低衡量。

来源：[World Engine](https://arxiv.org/pdf/2606.19836)、[SimScale v3](https://arxiv.org/html/2511.23369v3)、[UniAD](https://arxiv.org/pdf/2212.10156v2)、[BEVFormer](https://arxiv.org/pdf/2203.17270v2)。

## 16. Compass 1：相机、离线几何与可用历史

内容简介：专门拆解 Archon Compass 1，区别其他同名 COMPASS；重点回答相机、重建、模型独特贡献和端到端导航完成度。

- 自采与地面部署用 DJI Action 4；训练主要约 1m，Go2 0.5m、AgileX 0.35m、K1 0.85m。无人机 1.5m 使用原生工业相机，未给型号，不能根据合作 logo 猜测品牌。4 FPS 是标注示例，不是相机录制帧率
- Pi3 跨视图恢复位姿／点图，MoGe-2 提供估计米制尺度，用于离线 [Δx,Δy,Δyaw] 动作标注；HRM 为在线历史位置／编号／朝向二维画布，不是稠密三维占据、3DGS 渲染器或碰撞认证
- 所有真机方法用里程计闭环执行，PRO 6000 远端推理；单目视觉输入不等于整机只需相机，也不等于端侧部署已验证
- Cosmos3-Edge-4B 共享多模态注意力：结构化 QA + 视频动作扩散，12 帧／12 动作；语言头与动作头异步，不将当前全部 QA 串行输入动作头。监督训练 32 H200×60k steps、batch256，loss3:1:1；未知墙钟时长不能算总 GPU 小时
- 500+h 自采 + 2000+h YouTube，训练采样85:15，人工检查只自采；几何尺度误差、淘汰率、人时、成本仍未充分报告
- 主基准 Go2：8类×4景×10次=320，254成功79.4%，最强17.8%；基线选原始／适配权重较好者，但推理监督与动作接口不同。额外本体 HBN：9/10、7/10、7/10，不与主基准混分母
- 消融160次Office+Street参照78.8%，无HRM53.1、无检索56.3、无阶段55、无探索61.3、无视频46.9、无YouTube65；参照须用同子集78.8，不能用四景79.4，也不能相加贡献
- 0.43／0.71秒生成12动作为28／17有效动作吞吐Hz，非每36ms闭环重新观察决策，批次约2.3／1.4Hz，未含完整网络到电机延迟
- R2R-CE70.1/63.2与LightNav68.5/62.8为SR/SPL；IndoorUAV全方法微调且排除上下动作，18.09SR不能称解决零样本飞行
- 截至2026-11-14仓库计划12月发布数据／部署代码／真机权重。摘要开放措辞不代表当前已下载；仓库Apache不自动覆盖未发布数据及视频版权

保留判断：有力受控真机演示，记忆表征+检索监督+执行调度共同带来提升；多阶段50%、持久回溯58%、主基准66次失败，尚未解决持续自主。重点追踪长期漂移、遮挡恢复、通信失效、本地低延迟与独立复现。

来源：[论文](https://arxiv.org/pdf/2611.12087v1)、[项目](https://www.yuance.ai/research/compass1)、[发布计划](https://github.com/OpenDriveLab/Compass/)。


## 17. 从 BEVFormer／UniAD 到 Pi3X／Compass：一年技术路线

内容简介：不重复已有单项介绍，提炼 BEVFormer 的时空对齐、UniAD 的规划导向查询与分阶段联合训练，提出几何监督→可用历史→导航执行的一年研究至试点规划。周期 2026-11-15 至 2027-11-14，完整中英文。

- 事实与建议分开：Pi3X 没有被验证为 Compass Pi3＋MoGe-2 的等效替换；Pi3X→Compass 不是真实发表谱系；查询头／几何缓存／回执循环是本文建议，不是官方已实现架构
- Pi3X 初期只做离线几何教师与标注，用独立参考测量验证尺度与分段运动；不做自由尺度对齐掩盖误差。比较 Pi3＋MoGe-2、MapAnything，相同采样和标签预算；相机到机体外参、时间同步、防抖必须记录
- 在线区分局部时效几何与长期视觉拓扑历史；未知空间不能当可通行，历史目标位置不能当当前真值。优先 HRM 基线，再逐个检验目标／阶段／走廊查询；不会自动继承预训练权重能力
- 五项顺序消融：标签来源、记忆、规划辅助接口、未来预测、失败后训练；阶段选择只用开发集，物理现场／路线／会话／实例提前拆分；恢复权限、算力和数据曝光匹配
- 论文数字保留原协议：BEVFormer56.9NDS感知，UniAD2.11→1.03m和0.71→0.31%开环，Compass254/320真机79.4%；匹配消融160次参照78.8、无HRM53.1、无视频46.9，不等于去除离线重建
- 五阶段：M1–2几何与数据；M3–4记忆；M5–6查询联合训练；M7–9视频／恢复／可选有限RL；M10–12冻结模型、未用现场与试点决策。未达门槛推迟或采用简单方案
- 20小时语料、约200段独立核验为建议试点上限，不是样本效率结果；分段尺度中位5%/p9515%、返回任务+10pp、完整任务+5pp、最终200次首试90%全部为建议项目门槛，非实测或通用安全标准。M1定义段长／最小位移及参考不确定性后固定
- 最终分层200任务、人工接管计首试失败、报告最弱组与聚类不确定性；跨日两小时耐久为初查，不是安全认证。第二本体权重不变还需披露标定／控制适配
- 不从零训练基础模型，先测预训练和学生；Compass32H20060k并非最低预算，LoRA等参数高效适配只是候选非已证实配方；核算全部失败运行、有效数据/工程师日和重置成本
- Compass0.43–0.71秒/12动作为动作吞吐，不等于同频率感知；实测p50/p95/p99全链路时龄，本地限制与急停独立，速度由制动/间距/延迟预算决定
- 核对当日Pi3X非商业权重与宽松代码分开，Compass12月发布计划仍待兑现；不可将未来下载或默认可商用作为路线依赖

独立判断：首年合理终点是有限试点候选或有证据地选择简单基线，不是承诺持续通用自主。只有减少新现场完整任务失败、干预及总成本，才值得继续增加几何或模型复杂度。

来源：[BEVFormer](https://arxiv.org/pdf/2203.17270v2)、[UniAD](https://arxiv.org/pdf/2212.10156v2)、[Pi3X](https://github.com/yyfz/Pi3)、[Compass论文](https://arxiv.org/pdf/2611.12087v1)、[发布计划](https://github.com/OpenDriveLab/Compass/)。


## 18. DUSt3R 到 Pi3X／MapAnything，与 ViewCrafter 的生成分支

内容简介：完整中英文介绍学习式几何从成对点图、多视图对称推理到可选先验与因子化米制接口的演进，连接 ViewCrafter 的点云条件视频扩散及高斯渲染，分别评价三维内容与机器人用途。

- 用户模糊记得的 Crafter 按直接使用 DUSt3R 的 ViewCrafter 处理；不可混淆 StreetCrafter 或同名 SpatialCrafter 项目
- 时间不是串行继承：DUSt3R 2023-12，ViewCrafter 2024-09／TPAMI2025，Pi3 2025-07，MapAnything 2025-09，Pi3X 仓库更新 2025-12。Pi3 论文分数不能自动转给 Pi3X
- DUSt3R 成对点图用第一相机坐标，全局多视图还需配对和优化；尺度归一化不等于真实米制。8.5M图像对不能与场景或视频对直接比规模
- Pi3 无特殊参考视图／帧索引，不意味无重叠也不意味动态时间可忽略；Pi3X 近似米制、可选先验，测量前不能当可靠尺度真值
- MapAnything 因子为射线／深度／位姿／全局尺度，仍以第一图为参考，不是完全继承 Pi3 排列等变；动态运动／场景流、持续建图仍有限。13数据集与6数据集Apache检查点需分别评价
- MapAnything表2双视图：ETH3D／ScanNet++v2／TartanAirV2均值。RGB点相对误差DUSt3R .21、VGGT .20、MapAnything .08；位姿AUC@5°35.5、34.2、56.0。MapAnything+内参 .07/64.7，+内参深度 .04/73.1。额外先验不可混排纯RGB榜，无Pi3X同协议行；不是米误差或机器人成功率
- ViewCrafter训练由DL3DV／RealEstate10K经DUSt3R与渲染生成632,152视频对、25帧；320×512 50k步，再576×1024 5k步，批量16。迭代数不推算完整算力账单
- ViewCrafter表2Tanks and Temples每场景2张真实训练图、12评测视图；还用生成图监督3DGS。PSNR/SSIM/LPIPS：DNGaussian15.47/.541/.331；FSGS17.53/.558/.364；InstantSplat18.61/.614/.275；ViewCrafter21.50/.692/.245。外观不等于几何或接触正确
- 迭代生成→重建会把生成先验反复写回，应保留原始观测与生成谱系。快速最终3DGS渲染不等于快速扩散，也没有自动获得网格拓扑／材质／碰撞／摩擦
- Pi3X或MapAnything替换ViewCrafter几何为建议假设；统一坐标、裁剪／内参／尺度，先冻结生成器再匹配预算适配，检查重建伪影分布变化
- 三维内容看合格资产耗时／可编辑性／运镜一致性；机器人先离线标注／地图初始化／可信几何上的视觉增强，生成区域不能当实测碰撞真值；主动感知必须靠真实新观测降低不确定性
- 许可分别查代码／权重／数据／资产；Pi3宽松代码不覆盖非商业权重，MapAnything Apache模型训练配方不同。没有主张本文组合已经真机验证或可直接部署

独立判断：最有价值的是可审核的几何与生成接口，让系统区分观测、推断与生成；外观补全与几何可靠性分别验收，机器人收益必须在留出真机完整任务上成立。

来源：[DUSt3R](https://arxiv.org/abs/2312.14132)、[Pi3](https://arxiv.org/abs/2507.13347)、[Pi3X代码](https://github.com/yyfz/Pi3)、[MapAnything论文](https://map-anything.github.io/assets/MapAnything.pdf)、[ViewCrafter](https://arxiv.org/abs/2409.02048)。


## 19. UMI 设备演进与 Specialist 重点分析

内容简介：比较 CoRL2026 UMI Arena 十三设备，不将编号当排名，以 Specialist 为主线分析采集／定位／执行接口，再讨论 UMI-Live、YUBI 数据平台、接触与灵巧设备、Fisheye-VLA／CamVLA 及 VLA／WAM 后训练。

- 用户偏好：此次明确重点突出 Specialist；不能将用户提供的“UMI-Live成熟度最高”直接写成已验证客观排名。十三款为Workshop设备展D01–D13，并无统一成本／准确度／真机成功率基准
- Specialist双Insta360鱼眼：观测镜头供策略，辅助镜头供定位；IMU＋AprilTag锚点＋双爪互见标签融合GTSAM因子图。打印锚点内方100.0mm，尺寸／遮挡／阴影影响尺度与跟踪；不等于无需环境准备
- 原始、估计、可视化、训练state分层；声音用于同步，不是接触声音策略。100Hz插值行不是100Hz相机独立测量或视觉策略频率；文档240×240与README360×360默认不同，固定提交和配置
- Specialist作者报告11会话19716帧相对动捕中位3.0mm、p906.6mm，不能直接对比UMI另协议均值6.1mm；八人LEGO218.2→136.5秒不是全链费用；手持$320/315g、机器人$380/480g为单元估计，非完整实验室预算
- 相机驱动720×720@30、n1000闪光基准glass-to-visible中位153.7ms/p95172.7ms；含显示和闪光周期偏差，不是完整传感到执行；网站约150ms及接近实时离线处理为已知局限。无直接测力，柔顺回放不能当力监督
- Specialist开源不是一揽子完成：硬件、重建、仿真、夹爪和相机驱动可读；纸面论文、LeRobot插件、BC训练器仍coming soon，arm控制栈未列公开仓库；自主视频不能代替完整评测和复现配方
- UMI-Live评测版每对$1930、每件含电池1.42kg、续航1.5h；Airy LiDAR-IMU、全局快门腕相机、RPi5；不需环境标定仍需相机／开合标定。共同米制帧需配置对齐，不可用两独立帧假装双手几何
- UMI-Live公开3255回合39.7小时30Hz（三任务），数据卡双手时间计一次，合并无过滤去重；发布完成不等于每回合物理质量验收
- 六橙子全部入碗真机：π0.5 95/5 UMI/遥操作9/10，90/10 10/10；MolmoAct2 75/25 8/10；每条件12k步globalbatch32、一个种子十次。遥操作来自评测机器人场地，无纯UMI／纯遥操作消融；点火柴遥操作使用Vive非LiDAR，不能混当自主结果
- YUBI六月8434小时/120万回合/119任务，十一月AIRoA-0为16151小时/1065万子任务，先后版本不能相加，不能归因全部由YUBI Go采集。Go是Quest3/3S Rust采集应用，腕相机／编码器／控制器，MCAP和LeRobot导出；本地服务无认证，研究软件非默认生产平台
- 重要口径：AIRoA-0十任务78对最强基线27，每任务15次允许部分得分；本文称含部分得分任务分数，不称78%严格完整成功。仍用同任务手持后训练；无新机器人数据不等于无目标任务数据
- Eucalyptus磁编码器、双三轴力、DS80独立模块仍是VIO不是动捕；夏季五人四设备18000+示范，主机有线；力通道下游收益待系统消融。PolyUMI触觉／接触声音供策略，VisTA螺丝刀滑移全模态8/10、纯视觉2/10，十度竖直接住不掉落；小样本接触实验不是多任务部署证明
- Koala形态与采集执行协同，HoMMI头手策略＋全身控制；Aero18关节结构15编码为厂商规格，非独立DoF或成功率；FLEX／GData／Popeye／TRIMI仅保留官方方向，缺少本文可复现成本与成功率表，不编填规格
- Fisheye-VLA固定220度鱼眼全局＋双EE虚拟视图，不能恢复未见／遮挡细节；R2 84vs58、R3 82vs14、R1 72vs92（前视＋双腕），每配置区域50次，匹配每任务300遥操作；优势依赖覆盖范围，不普遍超越腕相机
- CamVLA相机动作＋几何头＋确定变换，部署免外部外参不意味训练无需几何。真机15度π0 29.3vs16、GR00TN1.7 33vs14.7；五任务三测试相机，每任务相机偏移20次；训练五视角每任务视角100示范。65.3→6.3属于RLBench仿真，非真机
- UMI-Live＋Fisheye-VLA＋CamVLA是建议研究，腕视频无法事后还原固定全局相机；需要同步新视图、共同坐标、解决标定渲染与学习外参关系并重训消融；没有已验证联合WAM收益

独立判断：优先以Specialist和UMI-Live做同任务单位有效数据成本试点；规模平台看YUBI，精细接触按缺失测量选Eucalyptus／PolyUMI，五指先验证Aero与目标手匹配，移动操作需HoMMI式策略控制。成熟度属于研究与受控演示，未证明总体可规模部署。

来源：[Specialist](https://specialist-ai.github.io/)、[开源重建](https://github.com/specialist-ai/specialist)、[UMI-Live论文](https://arxiv.org/html/2610.39385v1)、[AIRoA-0含部分得分协议](https://arxiv.org/html/2611.03815v1)、[官方名单](https://umi-arena.airoa.io/accepted)。


## 2026-11-16：全篇内容一致性审校

本轮覆盖 17 篇技术分析和 2 期周报，逐篇补充具体论证衔接，保留五主题顺序和原发布日期。详细逐篇职责、原始来源与修正记录见 [BLOG_CONTENT_REVIEW.md](BLOG_CONTENT_REVIEW.md)。跨篇链接是分析关系，不能作为同一结果的独立佐证。

- GR00T 2 精密操作以白皮书 F.4 为准：四任务 SFT 66/58/76/40%，直接 GRPO 86/72/92/94%，成功 RL 轨迹自模仿 88/98/94/96%；每任务每方法 50 次自主评测，仅管件和充电器的直接 GRPO 收益在 5% 水平显著。自模仿继承 RL 采集成本；残差 RL 训练含人工辅助
- AW-0 是分块因果代码→视频→动作信息流，不能写成三个流互相验真；WAM 预测监督不是物理硬约束或独立安全证书
- HumanWAM 当前规范入口为 Open-HumanWAM，旧名称保留为历史；Vanilla 与 Goal 的骨干、动作接口和适配条件不同，目标图条件不等于示范程序学习。具体版本的表格保持原协议
- 11 月 6 日周报的 T-Rex 是 11 月 5 日新闻稿重访 6 月论文，已更正；后续专题链接明确标注编辑跟进日期
- 几何估计、生成外观、物理仿真和实测执行保持证据层级；导航一年规划、跨项目集成均属建议，未声称已验证


## 20. ROAM：语义判断进入野外导航

内容简介：突出“能走”到“该走”的决策差距，分析 VLM 类别取值、开放词汇分割、语义高程地图与导航／运动两套 RL 策略的接口；以真实干预及接触分母检验价值，而不把公里数直接写成可靠性。

- 时间与来源：Science Robotics 2026-11-18 发表（DOI 10.1126/scirobotics.aee1549），重点野外数据采于 2024；方法／补充干预细节核对的是 Miki 2025 博士论文第5章／附录7.2，不假定与最终期刊全文完全一致；公开代码固定 0c34cee71be4b2ba12016c70924fef50c0b94c54
- 接口：risk 不是校准事故概率，steppable 是足接触许可，preferred_area 是路线偏好。分割概率加权类别取值再投影，不要求 VLM 直接输出空间坐标、机身速度或关节动作
- 数据：VLM 互联网预训练＋仿真 RL；落脚 Perlin 噪声区域、特权教师蒸馏、导航风险惩罚／偏好虚拟高度。无具体地点训练数据不等于无训练数据；未确认完整训练成本。没有宣称跨本体泛化
- 记忆：近三次文字记忆／取值平均保留告示上下文；不是持久语义SLAM。论文前序记录的并行路牌检测会停机并裁剪再查询，复现时需单查该模块是否发布
- 时序：每10秒VLM查询、分割正文6Hz（图5Hz）、地图20Hz、导航10Hz、运动50Hz；当前ROS配置segment_duration=0.5秒，不能当作同一实验频率或传感到执行延迟
- 硬件：ANYmal D、六RealSense双目、Velodyne、前198度HDR和后RGB、RTK GNSS、蜂窝网络、Orin；历史GPT-4V不同于当前Gemini／OpenAI客户端示例，ZED话题不证明野外用ZED
- 真机：Zermatt 10.1km、下降1220m、最陡30%不是30度；两处施工区干预，一处含多次前进脉冲。Seealpsee路线图2.38km／高程20m，近水预防接管、砂石滑坡恢复、人工搬过旋转门。不能称零干预或统计长期成功率
- 补充假人实验：每条件10次，2米内到达。固定姿态ROAM到达10/10接触0/10，几何10/10但接触10/10，ViNT6/10且接触9/10；随机姿态ROAM10/10但轻触3/10。必须同时保留到达与接触，不能概括100%安全
- 长程有GNSS融合定位和用户卫星图粗航点／全局路线，不称纯视觉无GPS自主找路。案例1.2km路线不同于统计补充实验，不混成统一成功率
- 代码开放：语义前端、ROS1／2、2D A*示例、30秒Seealpsee回放；不把示例A*写成原RL导航，不把后续摩擦／抓取属性图写成登山已验证模块。未发现本仓库包含全部RL控制器／完整登山部署系统
- 回放文档存在ROS2变换方向与语义图层分支依赖，本文检查说明但未执行CUDA复现。后续检查API模型、提示词、时间戳、内外参、地图变换、未知区域、语义过期和断网策略
- 与Compass1是不同接口选择，无同协议榜单；在一年路线中补充语义落地消融，未声称Pi3X＋Compass＋ROAM已有联合结果

独立判断：显式可检查语义接口让基础模型知识在路线与落脚两层生效，并简化视觉sim-to-real负担。成熟度按有长程野外演示和干预记录的研究原型评估；值得做有限试验，尚非重复无人值守／规模部署证据。

来源：[正式论文](https://www.science.org/doi/10.1126/scirobotics.aee1549)、[项目](https://roam-hiking.github.io/)、[ETH博士论文](https://www.research-collection.ethz.ch/server/api/core/bitstreams/88b24398-140f-4a47-bb66-aebd371d2ac1/content)、[固定代码](https://github.com/leggedrobotics/roam/tree/0c34cee71be4b2ba12016c70924fef50c0b94c54)。


## 21. 第 47 周：从成功演示走向持续运行

范围：2026-11-13 18:02 至 2026-11-20 18:02，Asia/Singapore。检查本地及远端 main 无同周记录后发布，周报分类由 2 增至 3，技术分析保持 18 及原有主题顺序。

- 日期：HandUMI 17日03:29 UTC（SG11:29）、热感知运动17日05:28 UTC（SG13:28）、InteractVLA17日11:07 UTC（SG19:07）为 arXiv v1。HandUMI项目／数据卡已在10月，不能称新项目或新数据集；ROAM为18日期刊发表，保留2024野外／2025博士论文来源
- HandUMI：报价双手＋Quest3S为$557，不含主机／可选ZED／税运，实验实际PICO4Ultra。562回合111.9分钟；PiPER同任务后训练、每模型20次未配对随机毛巾位姿、现场非数值容差判断；ACT12/20、π0.5微调7/20，小样本不可排名。原101回合ACT参照受会话／标定变化混杂。保留拒收回合、事后高度修正等质检成本，不把仿真七臂IK写成七真机接触迁移
- InteractVLA：测试时输入梯度引导冻结策略及重投影反馈；真机MR-0每任务50示范、每方法每任务30次。MoveCube Agent+VLA→Agent+InteractVLA平均归一化分86.7→97.6、执行时间165.2→67.5s；不是二值完整成功率或模型延迟，独立VLA更快但低分。99.4% LIBERO-Plus为带练习的RSI仿真智能体，不是零样本policy。固定代码eb56f658d15b961362bb17eb0ac83407612eb361，仍需检查点、上游模型、标定manifest和执行器
- Go2热感知RL：使用辨识热网络预测稳态温度构造奖励，策略无温度观测。5kg／1m/s平地19→174min，基线22°C、热策略26°C；无负载工厂路线111→193min、25→47圈，23→25°C。非环境匹配重复机队试验，不外推通用倍率；不等于自主导航可靠性。Zenodo24274994公开记录日期16日，48小时两台Go2、2拟合9验证12测试，为热辨识数据不是RL训练小时；核查清单未下载或复现
- ROAM：强调语义落地失败（识别围栏但分割未正确定位）、10.1km下降中两处干预及人工恢复／搬过门。期刊全文未与博士论文逐项系统比较；不把旧实验证据冒充本周新实验。公开语义前端非完整控制器

判断：本周有价值的变化在可测量接口和全运行预算。建议组件级有限复现，统计有效数采、练习／重试、实际执行时间、热停机和人工恢复，而不混排不同单位成绩。

来源：[HandUMI v1](https://arxiv.org/html/2611.22146v1)、[InteractVLA v1](https://arxiv.org/html/2611.22584v1)、[热感知RL v1](https://arxiv.org/html/2611.22231v1)、[热数据记录](https://zenodo.org/records/24274994)、[ROAM发表记录](https://takahiromiki.com/projects)。

## 22. SuperMimic 的前世今生

- 官方论文从 2026-10-20 v1 演进至 11-19 v3。8 步动力学拟合、32 步想象反传，数据区分人体参考动作与仿真状态转移。129,514 条 BONES-SEED 已见动作的确定性仿真覆盖不能当作留出泛化或真机成功率
- BlinkMimic 在单张 RTX 4090 上平均 3.4 分钟，三个种子。XMimic 同集群单 H100 NVL 2.47 分钟、四卡 0.86 分钟，四卡减少等待，单卡 GPU 总分钟更少；LAFAN1 40 条已见动作、0.82 且零失败连续三次、编译不计入 XMimic 对比
- MacMimic 是社区实现，CPU 原生 MuJoCo、Apple GPU MPS／Metal，M5 Max 64 GB 单种子 40/40，选中分支 97.59 分钟，试验合计 152.81 分钟。38.9 倍仅对同机 256 环境 CPU eager 单轮基线。独立 supermimic-m5 的 24 GB M5 实测与检查点用额外锚点观测和不同计分，不能直接排名
- PartyMimic 提供留出协议，NablaMimic 提供可微物理替代路线。建议先跑 40 条回归，再按来源留出并扩大动作库，最后量测真机延迟、恢复和干预。与 Anchor1／SONIC 比较文互补，未复训或实机复现

来源：[SuperMimic v3](https://arxiv.org/pdf/2610.28480v3)、[BlinkMimic](https://arxiv.org/abs/2611.16422)、[XMimic](https://github.com/nico-bohlinger/xmimic)、[MacMimic](https://github.com/yusenthebot/macmimic)。


## NVIDIA 神经渲染与交互仿真

- NuRec 从传感器记录拟合高斯场，碰撞代理保留独立层。Harmonizer 为可选后处理，生成补全保留来源标记。DiffusionRenderer 逆向估计 G-buffer，再根据几何、材质及光照生成外观。Cosmos Transfer 可复用动作标签，但须先验收时序、几何与遮挡
- Cosmos Sim-Transfer 在物理引擎外生成 RGB，Sim-Bimanual 从动作与历史预测视觉后果。流式方案由双向教师、因果训练、少步蒸馏及学生历史训练组成。GB200 单流 VisDex 深度 640×640 为 401/418ms 稳态 p50/p95，首块中位数 6.93s，不计模型加载；30 FPS 是成片播放参数
- 报告表 9 同策略同 Isaac Lab 物理，外观校准起点 32 组，RTX→Cosmos 基线 22→27、绿苹果 20→24、红盘 22→19。策略微调用 402 条真机示范，测量本身在仿真，不能用作真机收益
- Idealworks iw.hub 真机静态障碍 54.8%→83.3% 比两种现场孪生训练配方；原 NVIDIA 6.7% 训练场地不同；增广组四场景平均 91.7%，仍有碰撞和保护停机。同一场地、每情景约 30 次，离线增广实测不是机载生成
- 采购判断以每条验收轨迹总成本和留出真机任务结果为主，闭环仿真应检验策略排名、动作反事实、长时漂移及干预

来源：[Cosmos 交互仿真报告](https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/technical-report.pdf)、[NuRec 文档](https://docs.nvidia.com/nurec/basics/how-nurec-works.html)、[Idealworks 论文](https://arxiv.org/html/2610.28432v1)。

## Idealworks COMPASS 与工业移动机器人

- 原始依据为 2610.28432 v3。区分仿真泛化的独立布局、16 个现场训练试验布局（两套留出）和匹配真机静态场景的副本。移动障碍 S4 无对应副本，HMP 无真机成绩。未确认底层孪生用 NuRec 重建
- 605 条随机探索、240 条路径跟踪；Cosmos Transfer 2.5 2B 按原帧重渲染，分割／边缘／模糊权重 1.0／0.4／0.1，无深度。4 或 5 Hz 采样与 10 fps 编码分开；生成中位数 10.8 分钟每回合，未做等量重复原视频对照
- X-Mobility 先微调表征后联合微调模仿策略，各自冻结并从零训练残差；现场真机为相机、路线、递归状态到速度，安全 LiDAR 独立，Cosmos 离线。局部输入的场地先验与地图坐标系的 S5 全局规划是不同条件
- S1–S4 场景等权真机 65.3 / 82.9 / 91.7 / 100%。评价增广应看 82.9→91.7 配方差，S3 54.8→83.3%，同场仿真 72.0→71.0%，实车位置和随机程度无法精确匹配。仍有碰撞、保护停机和较慢横穿反应
- S5 接 IW Nav A* 全局规划才全部到达；未接时仿真 0%，两组接口不同。简化路线有切禁行区风险，无在线重规划。Xavier 54 ms 与 5–8 Hz、动态反应秒级分别报告。试点优先复现仿真轨迹和失败，第二现场作最终检验

来源：[研究 v3](https://arxiv.org/html/2610.28432v3)、[Idealworks 公告](https://www.idealworks.com/en/news/idealworks-nvidia-whitepaper-fleet-memory-navigation)、[NVIDIA COMPASS](https://github.com/NVlabs/COMPASS)。

## 第 49 周：从生成动作到中途换目标

回顾窗口为 2026-11-23 14:21 至 2026-11-30 14:21（新加坡）。仅把本期 v1 记录列作新论文，DataForgeVLA 数据仓库创建早于论文。

- DataForgeVLA：105 条真机种子、Cosmos 3 加 RoboHaMeR，八类物体 300/340 条合格。真实奥利奥抓放 GR00T N1.6 各 20k 步后训练，合成 16/20、真机数据 18/20，30 秒内、无重试或人工干预，训练数据量与物体组成不同。论文未提供完整生成与提取代码、等量对照和合格回合全成本
- DexLatentWorld：H2O 转八种手、3D 潜动作与采样规划。UR7e 加训练未见的 Sharpa Wave 各任务 10 次、五项 43/50，无额外模型微调，需双 RGB-D、目标观测和手部运动学闭环；另有域适配的灵巧基准，不合并比较
- DTU-Bench：LIBERO 仿真协议，13 种已发布策略配置，无额外训练；目标物体变更对比原任务 95.8% 和更新目标 1.6% 平均最终成功，两个条件目标不同。脚本释放可能造成意外物体运动；应测达到新目标前的旧任务动作、持续满足、取消与安全接管

来源：[DataForgeVLA](https://arxiv.org/html/2611.34287v1)、[DexLatentWorld](https://arxiv.org/html/2611.30907v1)、[DTU-Bench](https://arxiv.org/html/2611.34538v1)。

## EponaX 与 LightNav-0.5：两种导航学习路线

- EponaX 约 3.5 万小时真实驾驶日志、1,024 张 H20。六相机、DINO-Tok／MVTok、结构化路线、Qwen3-VL 2B 语言骨干。WALT 连续潜轨迹和 TrajLoop 逐层、逐步更新条件。预测训练抽样未来 1–20 秒，并给定记录自车位移，部署关闭外观／深度／语义预测头。NAVSIM 适配后 Flow-GRPO 更新 TrajDiT，实车与基准配置分别记录。
- NAVSIM v1 91.9→92.5 PDMS，v2 navtest 91.8，navhard 两阶段 48.3 EPDMS。各分数不能视为任务成功率。上海四路线十二圈约 240 km，双 RTX 5090 维持 10 Hz；全部干预 64 次，安全相关 12 次，合并约 5 次／百公里，R1 10.3。全层与末层单圈 9 对 76 次干预，交通随圈变化，不能外推效应。HSD 量产配置和 EponaX 原型分开，未找到 EponaX 策略权重。
- LightNav-0.5 结合实景重建与程序化训练场景，约 2 万小时为仿真导航后训练。本体约束入提示，Qwen3.5 4B 加指向、三级 RVQ 和路点解码。10 Hz 为 RGB 输入和路点间隔，Habitat 默认执行三个路点再推理。全景 R2R／RxR 79.5%／85.3%，单针孔 76.0%／82.2%。无人机验证定高零样本 28.6%，加空中数据 61.9%，均仿真。真机长程示范依赖第三方地图逐转向文本，未提供完整实测分母。权重可获取，商业许可阈值按原文核查。
- 机器人跟进建议分别固定回合预算比较环境覆盖，以及固定数据和推理预算比较预测监督，再用完整任务、干预、过期指令与尾部延迟衡量。连到 BEVFormer／UniAD、Compass 1、Idealworks COMPASS。未独立复跑报告指标。

来源：[EponaX](https://arxiv.org/html/2611.35081v1)、[LightNav-0.5 官方技术文章](https://www.lightorigins.com/en/blog/lightnav-0.5)、[LightNav-0.5 模型卡与权重](https://huggingface.co/LightOriginsHQ/LightNav-0.5)。

## 第 50 周：什么样的机器人经验真正有用？

回顾 2026-12-04 18:01 至 2026-12-11 18:01（Asia/Singapore）。三项为当周 arXiv v1，HUMOTO 与 AECNav 是既有参照。

- Dex‑DAgger，12 月 7 日：16 关节主动手套对应 SharpaWave 22 关节中的 16 个，控制器 100 Hz。柔顺纠错中策略持续算目标，手套驱动真机并反馈策略意图与估计接触。六项任务，同任务后训练 GR00T 2 基础 29%，追加同量示范 30%，同手套接管 48%，柔顺纠错 69%。每任务追加 20 条/轮，论文报告各评测条件 20 次，匹配回合数，未匹配操作员时间。硬件与代码项目页仍标待发布。
- EMBODY，12 月 7 日：Aria Gen 2 米制几何、物体轨迹及手关键点。智能体离线修改碰撞与候选物理参数，MuJoCo 校验扭矩下的可行性。分解轨迹优化 57/60 对 29/60 是仿真消融，四段眼镜数据和八段既有 HUMOTO 动捕片段。G1 真机推车是单项展示，由 RL 跟踪器执行，无跨任务成功率。摩擦和质量不是由录像唯一辨识。
- MOCNav，12 月 8 日：固定 SAM 3.1，HM3D‑v2 仿真 1,000 回合 80.1→83.5 SR，40.6→42.2 SPL，平均感知 384 ms/步。较轻前端为 74.8→76.2 SR、132 ms/步。均为感知耗时，无真机端到端延迟和跨次重访证据。8 月 AECNav 自有协议 84.7 SR / 45.3 SPL，避免转述全榜夺冠。
- 1N Robotics 判断：优先在同操作员预算下对照示范与纠错，按合格轨迹计入仿真资产修复和淘汰，导航复核按错停率与墙钟耗时共同验收。未独立复现。

来源：[Dex‑DAgger](https://arxiv.org/html/2612.10550v1)、[EMBODY](https://arxiv.org/html/2612.10702v1)、[HUMOTO 数据](https://github.com/adobe-research/humoto)、[MOCNav](https://arxiv.org/html/2612.12386v1)。


## 从 VLMaps 到 RUA 与导航 VLA

- VLMaps 的预训练视觉语言特征按深度和位姿投影，适合观测覆盖内的语言查询。VLFM／SG‑Nav 补未知空间搜索。OneMap 有可复现的单目标和多目标评测，报告 Jetson AGX Orin 真机运行。HOV‑SG／OVI‑MAP 区分对象几何、语义特征与空间关系，实例级索引可配合关键帧留证
- SuperNav‑1.5 在 Habitat‑GS 150 个单目标任务中，第二次换起点对照无记忆／有记忆，SR 78%→82%，SPL 0.4364→0.5022。同文 HM3D‑OVON 78.33% 是 120 任务、500 步、1 米显式 STOP，且三个不可达任务记为成功。两项均为仿真作者报告，不能外推物体搬动或长期真机可靠性
- AECNav 在 HM3D‑v2 的 1,000 个固定六类任务为 84.7% SR、45.3% SPL，去掉证据融合为 71.9% SR。Go2＋D455 四处室内环境、八类目标为 38/40，外接工作站约 197 ms/决策。MOCNav 对按视角去重有参考价值，动态记忆的重找实验另看 DovSG／EvoNav‑Bench
- LightNav‑0.5 的 20,000 小时为作者披露的约数与后训练口径。R2R‑CE／RxR‑CE 全景结果 79.5%／85.3% 是路线跟随；HM3D‑OVON val-unseen 单前视 53.8% SR／29.6% SPL、全景 58.0%／34.8%。StopWatch 的 69.6% 与理想目标信息 91.6% 使用清洗后的 2,309 条与 0.25 米规则。LightNav‑0.5 全景在清洗口径报告 76.1%，注意视觉覆盖差异。HarnessVLN 的 59.3%／36.6% 则是 3,000 条、RGB‑D、500 步与 1 米口径
- RUA 方案是上层架构。可让学习型 VLA 作为执行技能，把目标验证、地图和任务进度留在策略之外。Qwen‑RobotNav 的任务模式与相机／上下文控制是现有接口案例。StarNav 组合只是提案，保持与 Compass 1 学习历史表征、ROAM 显式风险图的证据边界。试点可用 OneMap 打底，比较首次到访、换起点、目标搬动以及多目标约束，记录完整成功、错停、接管、恢复、p95 延迟和全任务成本

来源：[VLMaps](https://vlmaps.github.io/)、[OneMap](https://github.com/KTH-RPL/OneMap)、[SuperNav‑1.5](https://arxiv.org/html/2611.29912v1)、[AECNav](https://arxiv.org/html/2608.10817v1)、[LightNav‑0.5](https://github.com/lightorigins/LightNav-0.5)、[Qwen‑RobotNav](https://arxiv.org/html/2606.18112v1)。


## RUA 阶段综述与 VLA／WAM 之辩

- 2026 年 9 月至 12 月 9 日为主窗口，CaP-X 与 ASPIRE 初版作前史。区分运行时智能体、回合之间的程序或框架迭代，以及训练执行者权重。模型名、动作接口与预置工具一起记录。开放框架不等于开放模型或开放数据。
- OpenRUA 700／800／500 仿真回合，CaP-Bench 99.0%、LIBERO-PRO 87.0%、RoboCasa365 未见组合 28.1%（160 回合），仿真推理期间暂停，单回合墙钟上限 240 分钟。K1 同模型换工具的 61.1→88.9% 为作者 LIBERO-PRO 子集。
- AMP1 真机 104/108，去控制器错误恢复 94/108；真实 12 项任务各九次，FR3 和平行夹爪。SO-101 仿真 60 配对回合 21→40→51，VLA 单独 32；45 真机配对 29 对 24，McNemar p=0.30。PAT 二轮 UR3 三项各 20 次每组，55.0% 对 33.3%，起始 VLA 已遥操作微调，其后混合成功片段，非零样本。
- Fast-RUA 2,793 仿真教师轨迹、33,932 决策步，FR3 五项未见任务 35/50 对同工具原始模型 9/50。亚秒指观测提交到收到工具调用，排除动作执行。Neso OpenARM 12/40。RoboIntervene 12,230 条仿真修正是局部验收记录，整任务成功另计。
- VLA 在快速闭环、重复动作与接触上有验证价值；WAM 要分训练监督、运行时预测、外部可交互仿真。固定数据与架构的未来视频消融支持熟悉任务收益，随机化不稳定。GR00T 2 的 292/300 是编排、策略和恢复的系统结果。
- 建议按同本体、同传感、同工具权限和预算对照 RUA、独立策略与混合方案，测完整任务、错误打断、干预后回接、端到端尾延迟和合格任务成本。未独立复跑文中实验。

来源：[AMP1](https://arxiv.org/html/2611.09892v1)、[SO-101 Bench](https://arxiv.org/html/2610.36420v1)、[Fast-RUA](https://arxiv.org/html/2612.06021v1)、[PAT](https://arxiv.org/html/2612.04896v1)、[WAM 受控消融](https://arxiv.org/html/2610.34593v2)。

## OpenFlyV2 与 LightNav-0.5：无人机导航的数据与执行

- OpenFlyV2 论文 v3（2026-12-01）为 72,352 条语言轨迹、60,006 组视觉问答、13 个场景中 10 个训练。渲染包含真实场地的 3DGS 重建，真机零样本指未用真实飞行动作训练、未做试验点微调。公开数据暂缺两个废墟场景。
- Qwen3.5-0.8B 与 0.2B 动作专家，MAM 压缩运动历史、MSP 运动先验加一步流匹配，12 路点三轴位移与停止。Orin NX 真机 10 Hz 更新动作块。动作专家 80→20 毫秒是组件消融，不是端到端延迟。
- DJI M30T 定高真机 160/300，未见场地 127/233。观察员按路线与终止画面确认，明显偏离人工终止计失败。v3 自有仿真为已见 506/800、未见 154/300。真机和仿真门槛不同，勿把与 OpenFly 公开子集同名误当成同场对照。
- LightNav-0.5 的约 20,000 小时为通用导航后训练，未披露空中比例。空中定高零样本 IndoorUAV-VLN 未见 28.6%，混合训练 61.9%；平飞子集 38.9%／69.4%，OpenFly 公开子集含空中数据为 39.9%／32.3%。均仿真。公开接口前向、横向、偏航，0.1 秒路点间隔不代表无人机机载闭环 10 Hz；三维空中评测需要核对对应权重和解码器。
- 围绕相似地标、找不到目标、过度转向、分段验证、自身观测和动作失配采集纠正数据。独立飞控和真机净空验证另有接口责任。后续优先控制同机、同输入、同预算，测正确到达、干预、恢复和尾延迟。

来源：[OpenFlyV2 论文 v3](https://arxiv.org/html/2610.39287v3)、[OpenFlyV2 代码](https://github.com/SHAILAB-IPEC/OpenFlyV2)、[LightNav-0.5 技术报告](https://www.lightorigins.com/en/blog/lightnav-0.5)、[LightNav 推理协议](https://github.com/lightorigins/LightNav-0.5/blob/main/docs/PROTOCOL.md)。

## 空中 VLN 五篇综述与高飞团队路线

- 周鑫／高飞等 EGO-Planner 局部几何 → VLA-AN 3DGS 与结构化动作 → VLN-AR 任务 Agent、机载视觉语言模型和动作专家。指令要变成可以检验的测量问题。OpenFly 初代作者 Yunpeng Gao 与高飞是不同研究者。
- VLN-AR Table II，作者室外仿真 5 米阈值下 AerialVLN 78.15%、OpenFly 76.88%，VLA-AN 同表 67.37%／64.67%。两种平台机载真机混合任务 91/101。另设超过 5 米高差 19/20。Agent 长程消融 57.4%→88.0%。2 Hz VLM、超过 200 Hz 动作专家、7.1–9.4 倍每 token 解码属于不同测量。
- OpenFlyV2 v3 真机定高 160/300，未见 127/233，10 Hz 机载动作块。Fly0 v2 在自己的协议下 AerialVLN 70.4%、OpenFly 64.7%、Fly0-Real 62.9%，真机采用机外语义模型、RGB-D／LiDAR／VIO 与机载规划。Ego-Planner 是 Fly0 独立团队对高飞等工作的复用。
- SpatioSight OpenFlyV2 自设评测总体 60.00%、未见 42.00%，不要与 OpenFlyV2 策略 v3 真机或其他仿真结果混排。九帧几何编码是 Orin NX 瓶颈，三条真机案例为选例、机外推理。NaviBridge 按需升降计失败后 OpenFly 已见／未见 51.55%／47.28%，1,795 任务总体联合训练 50.58% 对无人机单训 38.89%。物理演示含四任务各一示范与一任务级留出，RTX 3070 近端推理。
- 五篇是阅读优先级。横评统一数据切分、相机、位置源、动作自由度、到达与接管判据，再分清明确到达、视觉捕获目标和任务完成。未独立复跑论文飞行实验。

来源：[VLN-AR](https://arxiv.org/html/2611.23930)、[空中具身智能观点](https://doi.org/10.1093/nsr/nwag404)、[OpenFlyV2](https://arxiv.org/html/2610.39287v3)、[Fly0](https://arxiv.org/html/2602.15875v2)、[SpatioSight](https://arxiv.org/html/2612.04110v1)、[NaviBridge](https://arxiv.org/html/2611.37301v1)。

## 第 51 周 · 机器人怎样才算把活干完了？

回顾新加坡时间 2026 年 12 月 11 日 18:07 至 18 日 18:07。下列日期均为首版提交时间换算。RoboDojo、RoboArena 数据和 Table30 V2 是已有参照。

- 12 月 16 日的 [HWM-0 报告](https://arxiv.org/pdf/2612.24933v1)表 1 和第 3 节区分人类视频和有效手部动作监督。附录 E.3.1 的 RoboDojo 仿真经过专项后训练。附录 F.1 表 22 的 Franka Panda 使用 DROID 后训练权重，三项组合任务完成 4/30，均为收餐具。按颜色分拣平均进度 72 分，限时完成 0/10。不可套用外部智能体演示
- 12 月 16 日的 [TwinTrial](https://arxiv.org/html/2612.26425v1)表 3、4 对照 419 次真机试验与生成回放。Ego-100k 在开环中排对三项策略的先后，逐回合一致率仅 53.9%。另一组 RoboArena 样本有 107/119 次失败，一律判失败也能达到约 89.9% 一致率。引用时保留样本构成
- 12 月 18 日的 [DexLoop](https://arxiv.org/html/2612.29272v1)表 4、9 延续第 50 周的操作员工时问题。相同 DM0.5 起点，每项四小时采集，单次训练后各测 20 次。解鞋带离线微调 15%，完整在线流程 40%。表 3 的 90% 用了 9.9 小时后训练。表 7 压测单列客户端与推理耗时。装袋换机另用 π0.5，仅为同型号迁移
- 编辑判断为先抽查真机逐回合判定，再按新增无人协助完成量核算纠错工时。未独立复现，未推算长期安全与每单总费用

复核入口包括 [HWM 版本记录](https://github.com/HorizonRobotics/HWM/tree/cfc3cea736342418a78c4aa6855ca0052dee96b2)、[RoboArena 数据](https://huggingface.co/RoboArena/datasets)、[RoboChallenge 评测](https://robochallenge.ai/robochallenge_techreport_V2.pdf)。

## SuperSONIC 与机器人版 FSD

- 2026-12-20 修订。相较 RUA 综述，本篇追问多模态模型怎样判断上一步的物理结果足以支持下一项技能，以及判断如何传到全身控制。标题和导读直指技术能力，避免用拟人化的临时决定概括系统贡献。机器人版 FSD 仅作功能类比，不等同于具体汽车架构或无人监管能力
- 对照 [SayCan](https://say-can.github.io/) 的技能可行性和 [Inner Monologue](https://innermonologue.github.io/) 的文字反馈，定位第 5.3.2、6 节的视觉落点、TAPNext++ 跟踪与异步核验。第 7.1 节全局模式拉抽屉 102 段仿真训练参考中，6 次失败均执行到最后一帧但未达 10 厘米。柜门回弹对照是待做实验，未测出 S2 独立贡献

- 2026-12-19 对照 [SuperSONIC 技术报告 v0](https://nvlabs.github.io/SuperSONIC/SuperSONIC_v0.pdf)及[项目页](https://nvlabs.github.io/SuperSONIC/)。S0 以 50 Hz 输出 29 个身体关节目标。硬件 500 Hz 重发，S1 分段请求 1 或 2.5 Hz，S2 异步。勿把一段演示的查询时间当作全程停顿
- 表 3、26、49 与附录 H.2 是仿真参考指令，长段地形 1,024 段有无全局轨迹分别 77.3% 与 30.3%。开门移除手轨迹是训练未见输入，100 段来自一条动作适配。第 5.4.2 节和附录 D 的 S1 训练仅地形穿越使用时变意图目标。不能用该消融归因真机门类表现
- 第 5.2 节 Qwen3.5-9B 是 S1，四组各 20 步。第 7.4 节 S2 是 Astra 和 Skydive，各一段不同任务演示，查地图、选目标、检查物理结果。另文 [Qwen-RobotNav](https://arxiv.org/html/2606.18112v1) 用 Qwen3.6-Plus 规划，表 7 的 74.1% 和 76.7% 是 HM-EQA 仿真答题准确率，未验证替换本系统 S2
- 表 7 操作允许最多两次自主重试，表 9 楼梯单次整段通过，表 10 导航容许轻触。后续追踪固定下层软硬件的整单成功率、接管和恢复开销。项目页核对时仍预告代码，未独立复现
