# 旧校区三维查看器

## 打开与打包

将 GLB 与查看器打成一个 HTML 后双击即可打开。打包器使用 Python 标准库，可在断网环境中运行。

    python pack.py "校园.glb" "旧校区漫游.html"

如需生成分离版静态站点，可执行下方命令。

    python pack.py "校园.glb" "site/index.html" --external

将生成的 index.html 与 campus.glb 放在同一目录。静态服务器会自动加载模型。直接双击分离版网页时，可点“选择模型”载入同目录的 GLB，也可将模型拖到画布上。

仓库根目录是分离版 index.html。在本目录可从界面模板和本地运行库重新生成它。

    python pack.py --index ../../index.html

模型使用 glTF 2.0 二进制格式，纹理与几何随 GLB 内嵌。

## 操作

左键旋转、右键平移、滚轮缩放。触屏单指旋转，双指平移或缩放。底部可以直达八个视点。按 Home 回到全览，按 H 收起或展开界面。画布获得焦点后，方向键平移，A、D 旋转，加减号缩放。

## 运行库

viewer.bundle.js 包含固定版本 Three.js r169、同发行版的 OrbitControls、GLTFLoader 与所需的 BufferGeometryUtils 代码。LICENSE-three.txt 为原始 MIT 许可，打包器将其完整写入 HTML。字体由操作系统提供。

界面模板是 view.html.in，交互与合批源文件分别是 viewer.js 和 batching.js。修改交互源文件后，开发时可用 three@0.169.0 和 esbuild@0.24.2 重新生成 bundle。

    esbuild viewer.js --bundle --minify --format=iife --target=es2020 --legal-comments=inline --outfile=viewer.bundle.js
