# 江苏省丹阳高级中学 · 旧校区

**新民西路 138 号**　｜　丹阳老城　｜　迁校前的校园外观三维复原

[下载离线漫游包（约 8 MB）](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/Danyang-offline.zip)　·　[Blender 工程](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/Danyang.blend)　·　[通用 GLB](https://github.com/messitecladillo-art/sdz/raw/refs/heads/main/campus.glb)　·　[正投影总图](images/plan.jpg)

![由东南向西北看旧校区。下方为新民西路，左侧是笔架山，右侧是运动场。](images/aerial.jpg)

## 从南门进校

解压 **Danyang-offline.zip**，双击里面的 HTML。使用支持 WebGL 2 的浏览器即可，首次打开和之后浏览都可以断网。用左键拖动旋转，右键平移，滚轮缩放。按 Home 回到全览，按 H 隐藏或显示界面。

沿着八个视点看校门、牌坊、笔架山、砚池、教学区、运动场和国际部，也可以自己转动视角。若下载了整个仓库，可以再打开 [guide.html](guide.html)，点击总图上的 11 个编号，在各个近景之间切换。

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

主要参考 2018 至 2021 年的校园影像，以公开地图和高处视角校对建筑轮廓、跑道及水面范围。校门彩旗和部分场地陈设来自不同拍摄日期。学生的方块版复原只用于核对相邻空间和视线，工程没有使用游戏素材。以上图片均由本仓库三维场景渲染。

模型覆盖校园主要建筑的外观和室外空间。楼高、背立面、校史陈列室的具体落位、部分附楼用途、树木和小品存在估计。远处城区是单独的渲染衬景。没有逐间复原室内，也没有实测图纸或点云支持工程级定位。[查看各区域依据及复现方法](MODEL.md)

## 文件与编辑

| 文件 | 用途 |
| --- | --- |
| [Danyang.blend](Danyang.blend) | Blender 4.5 LTS 精细版，按片区分集合，带 17 个相机、程序材质和日光环境。默认以实体模式打开，可按数字键盘 0 看相机，F12 渲染。 |
| [campus.glb](campus.glb) | 轻量版，保留立面、铭文和完整场地，简化树叶、岸石和材质。可导入支持 glTF 2.0 的软件。 |
| [Danyang-offline.zip](Danyang-offline.zip) | 内嵌 GLB 和查看器的单文件网页，解压后使用。 |
| [index.html](index.html) | 静态站点入口，同目录下放置 campus.glb。直接双击此分离版时，可把 GLB 拖入页面。 |
| [guide.html](guide.html) · [images](images/) | 11 处实景机位导览、全校鸟瞰与正投影总图。 |
| [src](src/) | 生成脚本、复核脚本、查看器源码、打包器及 [Three.js 许可](src/viewer/LICENSE-three.txt)。 |

![从新民西路回望校门](images/dusk.jpg)

