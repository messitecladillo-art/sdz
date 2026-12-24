# 江苏省丹阳高级中学 · 旧校区

**新民西路 138 号**　｜　丹阳老城　｜　迁校前的校园三维复原

**[下载离线漫游包（392 MB）](https://github.com/messitecladillo-art/sdz/releases/download/v7.6/Danyang-offline.zip)**　·　[完整校内 GLB（1.34 GB）](https://github.com/messitecladillo-art/sdz/releases/download/v7.6/campus.glb)　·　[发布记录](https://github.com/messitecladillo-art/sdz/releases/tag/v7.6)　·　[查看器说明](src/viewer/README.md)

体验漫游只需下载离线包，解压后用 Chrome 或 Edge 打开里面的 HTML。按 **K** 搜索“看台背巷”“北苑宿舍”“洗手廊”或“四层露台”。

部署静态站点时，将本版 `campus.glb` 下载到与 `index.html` 相同的目录。GitHub 的源码压缩包不包含这两个大型下载文件。仓库中的 [SHA256SUMS](SHA256SUMS) 可核对下载结果。

## v7.6 完整校园漫游

体育馆看台背巷已贯通，西端弧阶门厅接入内廊。北苑增补洗手廊、排水沟和宿舍外机，修复宿舍、食堂和附楼共 649 处窗位遮挡。成达楼四层露台补入南侧教室门洞，文昌苑西门、连桥转角和笔架山双桥栏杆也已调整。

本版更新校园总图及玻璃、釉砖、石材、金属、墙面、木作和地面的质感。门厅内阶、局部窗洞进深、门位与设备数量含推定，宿舍主要还原外观。

上一版的教学区调整继续保留。西端楼翼补入两组北梯，大成楼西翼端塔补一组折返梯，跨院廊南端逐层接通来秀楼。来秀至文昌的五层玻璃连廊向北错开。成达楼补食堂侧小门和一至三层侧廊，濂溪二层接文昌苑的悬空横廊改为转角短廊。红线广场上方的外连廊仍为二层接二层。

大成楼北端塔内的梯段为避开教室，按南北向布置，与参考地图的东西向有差异。文昌苑转角连廊止于裙房门前。实拍未覆盖的门位、级数和层间高差仍有推定。

从红线广场看左侧教室外的二层连廊，或进入二楼桥面沿连廊走到另一端。桥下保持通行。东端绕接、标高、局部踏步数和树池位置按模型推定。

按 **K** 选择 **逐层步行**，可按楼名、楼层筛选 150 条路线。选中后点 **开始步行**，到达终点可点 **沿原路返回**。移动或拖动可接管，按 **R** 回起点。

路线覆盖来秀楼及另外七处教学建筑和楼翼。路线经过当前模型中的主要梯段、转角、走廊和联通口。未拍清的门位、梯向、标高及端塔通道按已有结构推定。测得的数据只描述这版模型，无法据此认定实楼构造。

按 **K** 选“来秀楼上行”，从“门口大楼梯”点击“沿楼梯走到五楼”。全程按步行碰撞行进。拖动视角或按移动键可随时接管，按 **R** 回起点。一层东侧短阶和一层西梯也能跟走。上行分组共设 11 个视角，楼梯走向和尺寸含推定。


校园漫游采用 Blender 总模型 v7.6 的校内建筑及陈设。按 **K** 可搜索原有 167 个机位，选“教学楼核验”可另看 10 个修正位置。按 **G** 在飞行与步行间切换，飞行时按 **E** 上升、**Q** 下降。机位注明层位示意或位置推定时，实际开间和楼层仍以实拍证据为准。

场外研究单元保留在 Blender 总模型。本版网页保留校内树冠的逐叶几何、建筑倒角、落叶和街景。实时画面用 WebGL 着色。发布包只含静态漫游，制作工作站的 Blender 渲染服务未随包提供。根目录的 Danyang.blend、渲染图册和下方截图保留早期版本，电影工程单独列在下方。

## 独立电影工程 v4 与早期预览

**雨后 16:40 · danyang-1640-v4 · Blender 4.3.2 / A100**　[下载完整任务包](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/archviz-job.zip)　·　[Colab 笔记本](https://colab.research.google.com/github/messitecladillo-art/sdz/blob/main/archviz/colab.ipynb)　·　[派单回执](archviz/云端派单回执.md)　·　[工程说明](archviz/README.md)　·　[实拍机位索引](archviz/实拍机位.md)

电影版请解压任务包，用 Blender 4.3.2 打开 `campus_1640.blend`。主片、南门和成达楼三条路线各 12 秒。v4 新增 20 个建模模块，补入成达楼集备室与楼梯、大成楼内庭、文昌楼挑空门厅、食堂、体育馆和笔架山林间小径。12 张路线核对帧和 150 个静帧机位合计 162 张构图小样，详见[电影工程说明](archviz/README.md)。

| 文昌楼西厅 | 蓝檐学生食堂 | 体育馆 |
|---|---|---|
| ![青花瓶与大台阶](archviz/previews/details/wenchang_steps.png) | ![彩色连排桌与吊扇](archviz/previews/details/dining_students.png) | ![舞台与分色看台](archviz/previews/details/gym_stage.png) |

**查看独立单元**　照片能确认局部构造，但有些楼栋或楼层还缺定位依据。实验台、阅览角、折梯、高窗翼楼和棕榈小院等放在场外工作台，彼此距离仅为展示需要。按[机位索引](archviz/实拍机位.md)在 Blender 大纲视图搜索中文标题，选中“实景核对”相机后，将鼠标移至三维视图，按 Ctrl + 数字键盘 0。搜索“实拍单元”或“待定位”可以找到模型本身。

**v3 复原记录**　此前依据成达楼门楣、科创中心浮雕和露台向两侧的视线，重建双柱正门、挑空大厅、双草坪和教室。球场边的音美展廊独立建模。楼层安排、报告厅内装和图书馆在底图上的位置仍有推定。

![成达楼 · 双柱与玻璃幕墙](archviz/previews/chengda_f000048.png)

| 科创中心门厅 | 成达楼上层草坪 |
|---|---|
| ![浮雕与阅览柜](archviz/previews/chengda_f000144.png) | ![双草坪与连廊](archviz/previews/chengda_f000240.png) |
| 砚池 · 环青桥 | 孔子广场方向 · 学思桥 |
| ![环青桥](archviz/previews/f000144.png) | ![学思桥](archviz/previews/details/xuesi.png) |

![由东南向西北看旧校区。下方为新民西路，左侧是笔架山，右侧是运动场。](images/aerial.jpg)

## 从南门进校

解压 **Danyang-offline.zip**，双击里面的 HTML。使用支持 WebGL 2 和 gzip 解压的近期 Chrome 或 Edge，首次打开即可全程断网。按 **Home** 可回到南门。单击画面后，移动鼠标环视。也可以按住左键拖动，或用方向键转身。

![第一人称实机截图，从新民西路看向校门](images/walk-gate.jpg)

| 操作 | 键位 |
| --- | --- |
| 步行、跑步、跳跃 | W A S D、按住 Shift、空格 |
| 释放鼠标 | Esc |
| 打开地图，选择 14 处落脚点 | M 或左下角小地图。数字 1 至 9 和 0 直达前十处 |
| 返回最近选择的落脚点、回南门 | R、Home |
| 晴天与暮色、隐藏面板 | L、H |
| 步行与鸟瞰互切 | F。回到步行时保留位置和朝向 |

手机左下角摇杆控制行走，向外推到底可跑步，右侧滑动转向。轻触地图可换地点。右上角的声音按钮可以打开合成脚步声，默认静音。

鸟瞰模式保留八个机位。左键旋转、右键平移、滚轮缩放。也可打开 [图文导览](guide.html) 查看 11 个离线渲染视角。

| 砚池北岸 · 实时画面 | 校史陈列室 · 实时暮色 |
| --- | --- |
| ![双桥与石栏](images/walk-pond.jpg) | ![校史馆](images/walk-evening.jpg) |
| 大成楼中庭 · 实时画面 | 学生食堂 · 实时画面 |
| ![题名挑台](images/walk-court.jpg) | ![折返梯](images/walk-dining.jpg) |

以下大图为 Blender Cycles 渲染。网页可沿路自由走动。v7 保留原始校内几何和逐叶细节，按相机视野、建筑遮挡和水面可见性安排绘制。帧率取决于视角、分辨率与显卡。

![新民西路南门，圆形校徽、彩旗和红灯笼](images/gate.jpg)

## 从砚池到来秀楼

由东向西望去，环青桥在前，锁翠桥在后。两座桥通向笔架山。沿山径上行，树冠间能找到两座读书亭和连接它们的长廊。

![砚池与环青桥](images/lake.jpg)

| [笔架山与南向教学楼](images/garden.jpg) | [西桥畔看东岸](images/bridge.jpg) |
| --- | --- |
| ![园林鸟瞰](images/garden.jpg) | ![西桥畔](images/bridge.jpg) |
| [万里澄澈坊](images/gatearch.jpg) | [校史陈列室](images/hall.jpg) |
| ![牌坊](images/gatearch.jpg) | ![单檐馆舍](images/hall.jpg) |
| [来秀楼与跨街廊](images/court.jpg) | [国际部与文昌苑](images/south.jpg) |
| ![跨街连廊](images/court.jpg) | ![南区](images/south.jpg) |
| [临操场钟楼](images/field.jpg) | [体育馆与看台](images/ball.jpg) |
| ![田径场](images/field.jpg) | ![体育馆](images/ball.jpg) |

## 复原依据与局限

[逐区影像覆盖表](COVERAGE.md)列出 22 处地标及片区。其中 13 处能从多个角度核对，6 处只有局部依据，3 处缺可靠定位。新增对照依据包括南门东南侧照片、大成楼侧翼近景、食堂正面与运动会弯道俯拍。

主要参考 2018 至 2021 年的校园影像，以公开地图和高处视角校对建筑轮廓、跑道及水面范围。校门彩旗和部分场地陈设来自不同拍摄日期。学生的方块版复原只用于核对相邻空间和视线，工程没有使用游戏素材。以上图片均由本仓库三维场景渲染。

模型覆盖校园主要建筑的外观和室外空间。楼高、背立面、校史陈列室的具体落位、部分附楼用途、树木和小品存在估计。远处城区是单独的渲染衬景。没有逐间复原室内，也没有实测图纸或点云支持工程级定位。[查看各区域依据及复现方法](MODEL.md)

## 文件与编辑

| 文件 | 用途 |
| --- | --- |
| [Danyang.blend](Danyang.blend) | Blender 4.5 LTS 精细版，按片区分集合，带 17 个相机、程序材质和日光环境。默认以实体模式打开，可按数字键盘 0 看相机，F12 渲染。 |
| [campus.glb](https://github.com/messitecladillo-art/sdz/releases/download/v7.6/campus.glb) | v7.6 校内模型，保留立面、铭文和室内陈设，保留原树叶和倒角，附带材质和灯光参数。可导入支持 glTF 2.0 的软件。 |
| [Danyang-offline.zip](https://github.com/messitecladillo-art/sdz/releases/download/v7.6/Danyang-offline.zip) | 内嵌 GLB 和查看器的单文件网页，解压后使用。 |
| [index.html](index.html) | 静态站点入口，同目录下放置 campus.glb。直接双击此分离版时，可把 GLB 拖入页面。 |
| [guide.html](guide.html) · [images](images/) | 11 处渲染机位导览、全校鸟瞰与正投影总图。 |
| [src](src/) | 生成脚本、复核脚本、查看器源码、打包器及 [Three.js 许可](src/viewer/LICENSE-three.txt)。 |

![从新民西路回望校门](images/dusk.jpg)
