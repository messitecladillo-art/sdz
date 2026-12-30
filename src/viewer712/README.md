# 旧校区漫游 v7.12

[发行页](https://github.com/messitecladillo-art/sdz/releases/tag/v7.12)提供 Blender 工程、离线漫游包和 SHA-256 清单。归档版总模型保留场景中的 22,599 个对象，文件内有 2,865 个材质数据块。来秀楼西楼梯、成达楼中庭、文昌苑食堂门头以及操场周边均有更新。部分尺寸和遮挡区域依然需要实拍佐证。

## 离线使用

完全解压 `Danyang-offline.zip`，打开压缩包内的 `index.html` 并按提示选择 `campus-712.sdz`。另一个入口 `batch.html` 分批进行启动工作。两个网页都携带本版附加场景数据，跨版本混用可能导致缺失。请使用支持 WebGL 2 的浏览器，实际加载时间与帧率取决于设备。

## 静态部署

在 v7.12 源码根目录放入同版 `Danyang-offline.zip`。使用 Python 3.9 或更高版本运行以下命令。

```sh
python src/viewer712/prepare.py
python -m http.server 8080 --bind 127.0.0.1 --directory build/v712
```

打开 [http://127.0.0.1:8080/](http://127.0.0.1:8080/)。也可把整个 `build/v712` 上传到支持 HTTPS 的静态服务器，保持入口和资源的相对路径。部署时请允许直接读取 `.bin` 文件，避免对文件内容二次转码。运行脚本时可用 `--archive` 指定压缩包路径，`--out` 指定空输出目录。

## 文件关系

- 仓库根目录的 `index.html` 是已打包的静态站点入口。离线包内的入口增加了本地文件选择和读取逻辑。
- `model.json` 保存版本哈希以及模型分片在 `campus-712.sdz` 内的字节范围。构建脚本从该文件读取 174 个分片，再从包内的网页取出配套修订数据，写入前逐一核对 SHA-256。
- 本目录提供标准网页入口的 JavaScript 模块及配置。打包使用 Three.js 0.169.0 和 esbuild 0.24.2，入口模块为 `viewer.js`。静态部署直接使用随版本发布的网页，无需安装 Node.js。
- [早期查看器](../viewer/README.md)对应 v7.11 的 GLB。使用 v7.12 时请保留本版发布包和数据清单。
