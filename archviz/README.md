# 新民西路 138 号 · 雨后 16:40   /   v3

**`danyang-1640-v3`**  ·  江苏省丹阳高级中学老校区  ·  Blender 4.3.2 / Cycles  ·  每单位 1 米

![环青桥下的砚池与生态浮岛](previews/f000144.png)

主片为三组 1.65 米视高的短推轨，每组 4 秒，按 24 fps 硬切。另有可在 Blender 中选择的静帧机位。片长、镜头路线和天气为创作选择。

[下载农场任务包](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/archviz-job.zip) · [在 Colab 打开笔记本](https://colab.research.google.com/github/messitecladillo-art/sdz/blob/main/archviz/colab.ipynb) · [云端派单回执](云端派单回执.md)

| 帧段 | 核对帧 | 焦距与光圈 | 核对重点 |
|---|---|---|---|
| 1–96 | 48 | 28 mm · f/4 | 校门、旧址门牌、校名和路面反射 |
| 97–192 | 144 | 50 mm · f/3.2 | 环青桥长圆孔石栏、浮岛、青碧池水与驳岸 |
| 193–288 | 240 | 28 mm · f/3.5 | 来秀楼折返梯、银灰小方砖门架、路侧圆柱和过街连廊 |

![来秀楼东南侧的折返楼梯与跨路通廊](previews/f000240.png)

![校门](previews/f000048.png)

三条路线共 12 张核对帧，另设 38 个细节机位。50 张构图小样均使用 Linux Blender 4.3.2、Cycles 和 RTX 4060 Laptop GPU 的 CUDA 后端渲染，12 采样。仓库保留 960 × 540、16 位 RGB 原图，任务包另存 480 × 270、8 位 RGB 缩略图。正式输出为 1920 × 1080、16 位 RGB。512 采样验收图与 384 采样全片留给目标机器运行。

## 成达楼 · 从正门到露台

| 双柱正门 · 16 mm | 科创中心门厅 · 15 mm | 上层草坪 · 22 mm |
|---|---|---|
| ![双柱正门 · 16 mm](previews/chengda_f000048.png) | ![科创中心门厅 · 15 mm](previews/chengda_f000144.png) | ![上层草坪 · 22 mm](previews/chengda_f000240.png) |

门楣上的“成达楼”和 CHENGDA BUILDING 确认了入口。两张相反方向的门厅全景把蓝黄条玻璃门、金色浮雕、科创中心红门和借阅柜连在一起。另一组照片拍到楼上的两块草坪、中央连廊和外沿斜撑。分别向外能看见蓝檐学生食堂和体育馆。模型据此将成达楼置于两者之间，沿用底图的路网尺度。入口朝向、上下层的精确衔接和各层标高仍属推定。

| 草坪方台与横幅 | 另一侧的三角斜撑 |
|---|---|
| ![草坪方台与横幅](previews/details/court.png) | ![另一侧的三角斜撑](previews/details/truss.png) |
| 朝学生食堂看 | 倒扣椅和讲台 |
| ![朝学生食堂看](previews/details/canteen.png) | ![倒扣椅和讲台](previews/details/chengda_desks.png) |
| 高考倒计时 | 木地板教室 |
| ![高考倒计时](previews/details/chengda_countdown.png) | ![木地板教室](previews/details/chengda_timber.png) |
| 后墙储物格 | 报告厅内装推演 |
| ![后墙储物格](previews/details/chengda_cabinets.png) | ![报告厅内装推演](previews/details/theatre.png) |

两间教室分开表现倒扣椅和木地板两组照片。模型布置了 64 个座位、27 把倒扣椅和 32 格储物箱。倒计时照片的读数不同，模型取其中的 013。教室与草坪暂放在四层，不据此判断实际班级或楼层。

原来试放报告厅的过街廊东翼已恢复普通教室。[南京大学转载的讲座报道](https://www.nju.edu.cn/info/1056/354921.htm)可佐证成达楼有报告厅。照片没有给出报告厅内部，模型在草坪下方留出一间可整体移动的 14 排、168 座阶梯厅。座席、舞台、灯光和层位都是推演，只在 `theatre` 静帧展示。

在 Colab 执行单元 1–3 后运行第 12 单元，或在命令行加 `--sequence chengda`。第 13、14 单元可独立渲染 12 秒片段并合片，输出目录为 `chengda`。

## 砚池、学思桥与笔架山

| 环青桥文保碑 | 长圆孔与卵石拼花 | 驳岸与生态浮床 |
|---|---|---|
| ![环青桥文保碑](previews/details/stele.png) | ![长圆孔与卵石拼花](previews/details/stone.png) | ![驳岸与生态浮床](previews/details/pond.png) |
| 学思桥向牌坊望 | 學思橋题名和狮柱 | 下沉弧阶与地灯 |
| ![学思桥向牌坊望](previews/details/xuesi.png) | ![學思橋题名和狮柱](previews/details/xuesi_name.png) | ![下沉弧阶与地灯](previews/details/sunken.png) |
| 有顶读书长廊 | 翼兽与暗红砖座 | 上山石阶 |
| ![有顶读书长廊](previews/details/gallery.png) | ![翼兽与暗红砖座](previews/details/beast.png) | ![上山石阶](previews/details/steps.png) |
| 笔架山书页牌 | 来秀楼外梯面砖 | 南门东侧楼群 |
| ![笔架山书页牌](previews/details/sign.png) | ![来秀楼外梯面砖](previews/details/tiles.png) | ![南门东侧楼群](previews/details/gate.png) |

P012 的桥名和 P072、P079 的牌坊方向确定了学思桥。桥面中间为坡道，两侧分段设踏步。P083、P292、P310 用于核对弧阶和地灯。沿水向北另有环青桥和锁翠桥。P312 补足了环青桥的正向细节，桥上 12 跨和内岸 128 跨采用长圆孔，外岸 184 跨保留成对如意孔。模型合计 508 个通孔。[审计记录](audit.json)逐跨检查贯通射线和中部实心区，并记录场景 SHA-256，整份报告共 348 项检查。

## 教学区、图书馆和运动场

| 图书馆正面 | 图书馆入口 | 文昌楼圆洞与挑棚 |
|---|---|---|
| ![图书馆正面](previews/details/library.png) | ![图书馆入口](previews/details/library_entry.png) | ![文昌楼圆洞与挑棚](previews/details/wenchang.png) |
| 音美展廊的外窗 | 球场边四层立面 | 双层英文弧厅 |
| ![音美展廊的外窗](previews/details/art_glazing.png) | ![球场边四层立面](previews/details/art_north.png) | ![双层英文弧厅](previews/details/curve.png) |
| 美术成果墙 | 学生作品展 | 音乐展墙 |
| ![美术成果墙](previews/details/art_wall.png) | ![学生作品展](previews/details/art_studies.png) | ![音乐展墙](previews/details/art_music.png) |
| 体育馆入口双梯 | 主席台与看台 | 挑篷下的网架 |
| ![体育馆入口双梯](previews/details/gym.png) | ![主席台与看台](previews/details/grandstand.png) | ![挑篷下的网架](previews/details/canopy.png) |
| 东直道与旗杆 | 绿架白板篮球场 | 来秀楼转角梯 |
| ![东直道与旗杆](previews/details/trackside.png) | ![绿架白板篮球场](previews/details/backboard.png) | ![来秀楼转角梯](previews/details/laixiu_landing.png) |
| 教室前墙 | 后墙与课桌 | 教学外廊 |
| ![教室前墙](previews/details/laixiu_class.png) | ![后墙与课桌](previews/details/laixiu_rear.png) | ![教学外廊](previews/details/laixiu_gallery.png) |

- P155 的外窗能看到 V007 连续经过的音美展墙。球场侧立面、首层展廊和英文弧厅据此分组建模。尚无楼牌能把整翼对应到某个楼名。展板用简化图形表现，未复刻照片中的人物。V020 开篇与 P082 对应的是题有“大成楼”的端塔，它与成达楼分开记录。
- P207、P257 可见图书馆中英文馆名和双开间立面，模型暂将它对齐到底图钟楼南面。P112、P215 对应来秀楼外立面与外梯。其三层设置 7 间样板教室，采用校内照片所见的课桌、吊扇和黑板做法。具体内构和位置未实测。
- 体育馆南面保留双梯和幕墙，临跑道一侧按主席台、看台和网架照片修订。模型补有 14 个篮球架和 4 个练习球门，数量和间距按现有场地估算。

使用随包的 `views_v2.py` 可另拍局部。省略 `--views` 会输出全部 38 个机位。静帧相机不改变三条动画的剪辑点。

```bash
blender -b campus_1640.blend --python-exit-code 1 -P views_v2.py -- --output ./details --device CUDA --views xuesi_name court truss chengda_timber art_wall
```

## 南门片区专线

这条独立的 12 秒补充路线覆盖六个地面机位。直接在 Colab 执行第 1–3 单元，再用第 9 单元核对南门六帧。第 10、11 单元分别渲染和合片，写入单独的 `south` 目录。原片时长和默认算量不变。

| 新民西路侧看 | 铭墙值班室 | 门内林荫道 |
|---|---|---|
| ![校门侧景](previews/f000024.png) | ![门卫室](previews/f000072.png) | ![门内](previews/f000120.png) |
| 万理澄澈坊 | 文昌苑食堂 | 濂溪楼门厅 |
| ![牌坊](previews/f000168.png) | ![食堂](previews/f000216.png) | ![门厅](previews/f000264.png) |

P144、P395 石坊横额从右向左读作“萬理澄澈”。P307、P313 对应题有“濂溪楼”的玻璃门厅，侧墙写有“智慧英语课程基地”。南门东侧高楼按两层基座与九层排窗估算。

单独渲染此路线时，在下面的命令末尾加 `--sequence south`。preview 取 24、72、120、168、216、264 六帧。verify 取其中的 72、168、264 三帧。使用相同的 384 / 512 采样、28 mm 焦距和 1.65 米走拍视高。六台相机在 Blender 中的名称以 S01–S06 开头。

## 在 Colab 运行

将下载的 `archviz-job.zip` 原样放入 Google Drive 的「我的云端硬盘 / 省丹中」。打开 `colab.ipynb`，先执行单元 1–3。默认所有任务开关都关闭。第 4 单元看预览，第 5 单元验收，确认后再运行第 6 单元整片，第 8 单元合片。第 7 单元可另选静帧。默认输出目录为 `archviz-renders-v3`。第 2 单元可改路径。各条路线用 `.sdz-job` 标记任务版本，旧版目录和含无标记旧帧的目录会被拒绝，避免断点续渲和合片时混入旧版帧。

打开 `campus_1640.blend` 可直接看到完成工程。`Danyang.blend` 是重建用的旧版底模，仍保留升级前的外观。材质、转换后的中文字形、程序化植物和几何都保存在工程内。首次运行需下载 Blender 官方二进制并校验 SHA-256，或通过 BLENDER_PATH 选定已有的 4.3.2。没有在线贴图或付费 API 依赖。指定的 4.3.2 是 4.3 维护版本，[官方版本记录](https://developer.blender.org/docs/release_notes/4.3/corrective_releases/)与 [LTS 列表](https://www.blender.org/download/lts/)可查。

## Linux 命令行

以下命令在已解压的任务包根目录执行。需要 Linux x86_64、Python 3.10 以上、NVIDIA 驱动和足够的主机内存。建议至少 16 GiB 主机内存，预留 10 GiB 以上磁盘空间。Colab 笔记本会检查无头 Blender 依赖。独立容器请先确认 Blender 能运行并可见 GPU，合片需要 FFmpeg。

```bash
python3 worker.py --mode preview --device CUDA --output ./renders-v3
python3 worker.py --mode verify --device CUDA --output ./renders-v3
python3 worker.py --mode animation --device CUDA --output ./renders-v3
python3 worker.py --mode encode --output ./renders-v3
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
- [丹阳融媒 2021 年校庆图集](https://www.sohu.com/a/493346347_121117475)的第 14、15 张为来秀楼两侧对照。移除了旧版面向镜头的通长直梯和低位横梁。正面改为阶梯状侧墙、折返登楼、独立高门架、圆柱和带格栅的过街连廊。西侧挑台后、前后梯段间连接和精确踏步数仍是推定。按图中街道视线调整了雪松和花箱位置。P112、P215 在梯侧拍到小幅宣传牌，其他时期的照片中该处为空。模型沿用无临时宣传牌的状态，保留深浅石材踢脚、银灰墙砖与横梁细管栏。
- 南门片区参考[市融媒校庆图集](https://www.sohu.com/a/493346347_121117475)的第 8、21、25 和 26 张、[校门斜视旧照](https://k.sina.cn/article_2711872800_a1a3e520027014gh4.html)及旧址航图。门卫室内家具、石材尺度、树池收边和停车数量为推定。多张原照的时代与季节不同，本工程选取接近 2021 年校庆的布置。
- 砚池采用东环青、西锁翠两座来秀桥，参照[地方史料](https://www.dy001.cn/2017/0304/24086.shtml)与[校友回访第 18 页](https://xb.buct.edu.cn/_upload/article/files/53/83/db5684a14d708c1311810ac2e717/2f06d042-6a18-40ec-b3fb-522ac74ff05b.pdf#page=18)。学思桥依据本次拍摄的桥名另行建模。
- 实拍编号 P 代表照片，V 代表视频。照片、视频和可识别人物的素材索引只在本机保存。任务包提供模型、脚本、校验记录与渲染预览。本次修订针对任务包中的电影工程。仓库原有 Web 漫游和根目录底模保留此前版本。更多区域的依据见[旧版外景资料表](https://github.com/messitecladillo-art/sdz/blob/main/COVERAGE.md)。
