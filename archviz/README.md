# 新民西路 138 号 · 雨后 16:40   /   v2

**`danyang-1640-v2`**  ·  江苏省丹阳高级中学老校区  ·  Blender 4.3.2 / Cycles  ·  每单位 1 米

![环青桥下的砚池与生态浮岛](previews/f000144.png)

主片为三组 1.65 米视高的短推轨，每组 4 秒，按 24 fps 硬切。另有可在 Blender 中选择的静帧机位。片长、镜头路线和天气为创作选择。

[下载农场任务包](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/archviz-job.zip) · [在 Colab 打开笔记本](https://colab.research.google.com/github/messitecladillo-art/sdz/blob/main/archviz/colab.ipynb) · [云端派单回执](云端派单回执.md)

| 帧段 | 核对帧 | 焦距与光圈 | 核对重点 |
|---|---|---|---|
| 1–96 | 48 | 28 mm · f/4 | 校门、旧址门牌、校名和路面反射 |
| 97–192 | 144 | 50 mm · f/3.2 | 环青桥双如意镂空栏板、浮岛、青碧池水与驳岸 |
| 193–288 | 240 | 28 mm · f/3.5 | 来秀楼折返梯、银灰小方砖门架、路侧圆柱和过街连廊 |

![来秀楼东南侧的折返楼梯与跨路通廊](previews/f000240.png)

![校门](previews/f000048.png)

以上为 960 × 540、12 采样的构图小样。三条路线共 12 帧，另有下列 12 个静态机位。全部在 Linux 上用 Blender 4.3.2 和 RTX 4060 Laptop GPU 的 CUDA 后端渲出。仓库保留 16 位 PNG，任务包内的预览图转存为 8 位 RGB，正式渲染仍输出 16 位 RGB。512 采样的验收图和整片由使用者在目标机器上另算。

## 对照实拍的十二个细节

| 环青桥文保碑 | 双孔云纹与卵石拼花 | 砚池驳岸与救生圈 |
|---|---|---|
| ![碑与莲瓣座](previews/details/stele.png) | ![桥面](previews/details/stone.png) | ![生态浮岛](previews/details/pond.png) |
| 读书长廊 | 石刻翼兽 | 上山台阶 |
| ![长廊](previews/details/gallery.png) | ![石兽与暗红砖座](previews/details/beast.png) | ![山径](previews/details/steps.png) |
| 笔架山书页牌 | 来秀楼折返梯 | 南门东侧体量 |
| ![书页牌](previews/details/sign.png) | ![釉面方砖](previews/details/tiles.png) | ![南门](previews/details/gate.png) |
| 文昌楼 | 体育馆 | 教学中庭 |
| ![圆窗雨棚](previews/details/wenchang.png) | ![入口双梯](previews/details/gym.png) | ![草地白凳](previews/details/court.png) |

使用随包的 `views_v2.py` 可另拍局部。省略 `--views` 会按顺序输出全部 12 个机位。这些相机不改变三条动画的剪辑点。

```bash
blender -b campus_1640.blend --python-exit-code 1 -P views_v2.py -- --output ./details --device CUDA --views gallery stele pond
```

**复原依据**　桥头碑文、云纹孔、浮床、长廊和石兽取自本次补充照片。南门航拍可见白色附楼两层，东侧米灰楼体按两层深色基座加九层排窗估算。短片约 2.8 秒可见文昌楼，约 5.5 秒可见体育馆正立面，约 11.9 秒可见草坪和白凳。按视频和既有航拍的相对关系定位文昌楼。中庭所在院落、石兽精确点位、背面纹样、栏杆和浮床尺寸仍为估计。工程只包含模型和渲染结果，原始影像未随包分发。

**可复核内容**　[审计报告](audit.json)对应包内场景的 SHA-256。共 307 项检查，其中 32 项针对本轮改动。对 12 跨桥栏、312 跨岸栏的两侧孔洞和孔间实心区域分别投射射线，648 个孔全部贯通。池水同时使用体积吸收和随水深变化的散射。卵石花纹通过凹凸与置换节点驱动。

## 成达楼（原艺术楼）位置核对

**楼名和报告厅有记录，具体楼址未核实。** “原艺术楼”沿用项目委托人提供的曾用名。南京大学转载的[《中国教育报》报道](https://www.nju.edu.cn/info/1056/354921.htm)确认，2023 年 3 月 29 日鲁安东在成达楼报告厅讲学。[2016 年校方简介](https://jy.aqnu.edu.cn/info/1036/1508.htm)分别列举既有艺术楼和即将竣工的国际部大楼。教学中庭题有“大成楼”的楼翼也单独保留。

为便于核对，暂将报告厅放入过街廊东端 L 形楼翼的二、三层，沿用原有建筑占地。室内采用 14 排阶梯座席、木台口、深红侧幕和吸声吊顶。位置、层数、内部装饰和 168 个座位均为模型方案。房间和所有座椅挂在同一个可移动父对象下，`chengda.py` 控制位置及朝向，`classrooms.py` 控制相应楼板和教室的预留范围。

| C01 · 过街廊东翼 | C02 · 南面入口 | C03 · 报告厅推演 |
|---|---|---|
| ![东端楼翼](previews/chengda_f000048.png) | ![入口](previews/chengda_f000144.png) | ![厅内](previews/chengda_f000240.png) |

在 Colab 执行单元 1–3 后运行第 12 单元，或在命令行加 `--sequence chengda`。第 13、14 单元可独立渲染 12 秒片段并合片，输出目录为 `chengda`。三条路线彼此独立，可按需要分别运行。

## 南门片区专线

这条独立的 12 秒补充路线覆盖六个地面机位。直接在 Colab 执行第 1–3 单元，再用第 9 单元核对南门六帧。第 10、11 单元分别渲染和合片，写入单独的 `south` 目录。原片时长和默认算量不变。

| 新民西路侧看 | 铭墙值班室 | 门内林荫道 |
|---|---|---|
| ![校门侧景](previews/f000024.png) | ![门卫室](previews/f000072.png) | ![门内](previews/f000120.png) |
| 万里澄澈坊 | 文昌苑食堂 | 国际部门厅 |
| ![牌坊](previews/f000168.png) | ![食堂](previews/f000216.png) | ![门厅](previews/f000264.png) |

单独渲染此路线时，在下面的命令末尾加 `--sequence south`。preview 取 24、72、120、168、216、264 六帧。verify 取其中的 72、168、264 三帧。使用相同的 384 / 512 采样、28 mm 焦距和 1.65 米走拍视高。六台相机在 Blender 中的名称以 S01–S06 开头。

## 在 Colab 运行

将下载的 `archviz-job.zip` 原样放入 Google Drive 的「我的云端硬盘 / 省丹中」。打开 `colab.ipynb`，先执行单元 1–3。默认所有任务开关都关闭。第 4 单元看预览，第 5 单元验收，确认后再运行第 6 单元整片，第 8 单元合片。第 7 单元可另选静帧。默认输出目录为 `archviz-renders-v2`。第 2 单元可改路径。各条路线用 `.sdz-job` 标记任务版本，旧版目录和含无标记旧帧的目录会被拒绝，避免断点续渲和合片时混入 v1。

打开 `campus_1640.blend` 可直接看到完成工程。`Danyang.blend` 是重建用的旧版底模，仍保留升级前的外观。材质、转换后的中文字形、程序化植物和几何都保存在工程内。首次运行需下载 Blender 官方二进制并校验 SHA-256，或通过 BLENDER_PATH 选定已有的 4.3.2。没有在线贴图或付费 API 依赖。指定的 4.3.2 是 4.3 维护版本，[官方版本记录](https://developer.blender.org/docs/release_notes/4.3/corrective_releases/)与 [LTS 列表](https://www.blender.org/download/lts/)可查。

## Linux 命令行

以下命令在已解压的任务包根目录执行。需要 Linux x86_64、Python 3.10 以上、NVIDIA 驱动和足够的主机内存。建议至少 16 GiB 主机内存，预留 10 GiB 以上磁盘空间。Colab 笔记本会检查无头 Blender 依赖。独立容器请先确认 Blender 能运行并可见 GPU，合片需要 FFmpeg。

```bash
python3 worker.py --mode preview --device CUDA --output ./renders-v2
python3 worker.py --mode verify --device CUDA --output ./renders-v2
python3 worker.py --mode animation --device CUDA --output ./renders-v2
python3 worker.py --mode encode --output ./renders-v2
```

- A100 用 CUDA。AUTO 识别其他设备时优先 OptiX，无法使用时尝试 CUDA。找不到合格 GPU 会报错。G4 的具体可用后端取决于运行时 GPU、驱动和 4.3.2 内核实际支持情况。
- 单帧可用 `--mode still --frames 240`。如果只想小范围试跑连续帧，可指定 `--mode animation --frames 239-241`。预览、验收、独立静帧和动画分别放入独立目录。
- 多台机器共用一个输出位置，分别加 `--world-size 2 --rank 0` 和 `--world-size 2 --rank 1`。每个分片默认一次加载 8 帧。长任务中断后按原参数重启，完整帧会跳过，截断或 CRC 出错的 PNG 会重算。更换镜头、场景或参数时换输出目录。
- `encode_mp4` 设为 true，所有帧齐全后单独运行一次 encode，输出 H.264、yuv420p、24 fps 无声预览片。16 位 PNG 序列保留为母版。合片阶段不需要 GPU。
- 材质和模型可离线重建。已装 Blender 时，给 worker 额外传入 `--offline --blender "$(command -v blender)"` 即可禁用下载。

## 重建与审计

```bash
blender -b --factory-startup --python-exit-code 1 -P build_scene.py -- --source Danyang.blend --output rebuilt.blend
blender -b rebuilt.blend --python-exit-code 1 -P audit_scene.py
```

审计对镜头实际切换、视高与地面、教室洞口、着色器、实例、色彩管理、各项采样设置和外链执行检查。失败时返回非零状态。包内含 `audit.json` 和 `SHA256SUMS`，可在任务包根目录执行 `sha256sum -c SHA256SUMS`。重建文件的二进制哈希可能因 Blender 内部数据块顺序而变化。

## 依据与边界

- 位置与比例继承老校区影像底模。1 单位等于 1 米，局部尺寸从照片估计，未做实地测绘。不能将其作为施工或测量数据。教学楼简化内构、课桌数量、树种分配、校内生活物件、雨后痕迹与灯光均有艺术推演。
- [丹阳融媒 2021 年校庆图集](https://www.sohu.com/a/493346347_121117475)的第 14、15 张为来秀楼两侧对照。移除了旧版面向镜头的通长直梯和低位横梁。正面改为阶梯状侧墙、折返登楼、独立高门架、圆柱和带格栅的过街连廊。西侧挑台后、前后梯段间连接和精确踏步数仍是推定。按图中街道视线调整了雪松和花箱位置。本次按来秀楼实拍移除折返梯外侧的彩色公告栏，保留深浅石材踢脚和银灰墙砖，补齐横梁上的细管栏。
- 南门片区参考[市融媒校庆图集](https://www.sohu.com/a/493346347_121117475)的第 8、21、25 和 26 张、[校门斜视旧照](https://k.sina.cn/article_2711872800_a1a3e520027014gh4.html)及旧址航图。门卫室内家具、石材尺度、树池收边和停车数量为推定。多张原照的时代与季节不同，本工程选取接近 2021 年校庆的布置。
- 砚池采用东环青、西锁翠两座来秀桥，参照[地方史料](https://www.dy001.cn/2017/0304/24086.shtml)与[校友回访第 18 页](https://xb.buct.edu.cn/_upload/article/files/53/83/db5684a14d708c1311810ac2e717/2f06d042-6a18-40ec-b3fb-522ac74ff05b.pdf#page=18)。未找到老校区另有一座学思桥的可靠证据。西侧锁翠桥保留另一张照片中的雕饰栏杆，东侧环青桥与沿池栏杆采用成对如意形孔。
- 本次修订针对任务包中的电影工程。仓库原有 Web 漫游和根目录底模保留此前版本。更多区域的依据见[旧版外景资料表](https://github.com/messitecladillo-art/sdz/blob/main/COVERAGE.md)。
