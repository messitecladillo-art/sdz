# 江苏省丹阳高级中学 · 旧校区

**新民西路 138 号**　｜　丹阳老城　｜　迁校前的校园三维复原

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

## 早期轻量版与离线漫游

下方离线漫游、GLB、根目录底模和正投影总图仍对应早期版本。v4 的室内细节和场外工作台仅在上方的电影任务包中提供。

[下载离线漫游包（约 12 MB）](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/Danyang-offline.zip)　·　[Blender 工程](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/Danyang.blend)　·　[通用 GLB](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/campus.glb)　·　[影像覆盖表](COVERAGE.md)　·　[正投影总图](images/plan.jpg)

![由东南向西北看旧校区。下方为新民西路，左侧是笔架山，右侧是运动场。](images/aerial.jpg)

## 从南门进校

解压 **Danyang-offline.zip**，双击里面的 HTML。使用支持 WebGL 2 的 Chrome 或 Edge，首次打开即可全程断网。默认站在新民西路，面朝南门。单击画面后，移动鼠标环视。也可以按住左键拖动，或用方向键转身。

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

以下大图为 Blender Cycles 渲染。网页中可以沿路自由走动，光照、植被精度和远景会随设备变化。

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
| [campus.glb](campus.glb) | 轻量版，保留立面、铭文和完整场地，简化树叶、岸石和材质。可导入支持 glTF 2.0 的软件。 |
| [Danyang-offline.zip](Danyang-offline.zip) | 内嵌 GLB 和查看器的单文件网页，解压后使用。 |
| [index.html](index.html) | 静态站点入口，同目录下放置 campus.glb。直接双击此分离版时，可把 GLB 拖入页面。 |
| [guide.html](guide.html) · [images](images/) | 11 处渲染机位导览、全校鸟瞰与正投影总图。 |
| [src](src/) | 生成脚本、复核脚本、查看器源码、打包器及 [Three.js 许可](src/viewer/LICENSE-three.txt)。 |

![从新民西路回望校门](images/dusk.jpg)
