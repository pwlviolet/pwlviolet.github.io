# 深海鱼群运行素材

资源地址以 `/webgl-projects/sardine-storm/assets/` 开头。当前加载入口为 `SardineStormWork.ts`。

| 内容 | 当前用途 |
| --- | --- |
| `fish/Animated Fish Pack by @Quaternius/OBJ/Fish1.obj` | 主鱼群网格，由程序材质与 GPU 顶点变形驱动 |
| 同目录 `Fish1.mtl` 与上级 `License.txt` | OBJ 配套材质与 CC0 许可；材质无外部贴图依赖 |
| `environment/coast_sand_03_1k.blend/textures/` | 海床颜色、位移、OpenGL 法线和粗糙度四张贴图 |
| `caustics/caust00.png` 至 `caust31.png` | 运行时动态拼接路径加载的 32 帧焦散 |
| `caustics/caustics.png`、`caustics.zip` | 既有焦散图与原包，本轮模型清理未处理 |
| `fish/license.txt` | 已移除的旧 Sketchfab 鱼模型来源记录，不对应当前主鱼群 |

## 2026-11-06 闲置模型清理

根据实际加载入口和全仓引用核对，移除了 42 个闲置文件，约 167.22 MiB：

- Coast Rocks 01 的 Blender 母版、四档 GLB LOD、配套贴图与原 zip。当前岩体由程序生成，不加载这些模型。
- 未使用的旧 `scene.gltf`、二进制与贴图，以及其原下载包。
- Quaternius 包中其他鱼种的 OBJ/MTL、全部 FBX/Blender 文件与原 zip。
- 沙地的未使用 Blender 工程和原 zip；四张运行贴图保持原样。

Fish1、许可、沙地运行贴图与全部焦散序列保留。没有修改场景渲染逻辑。构建过滤规则继续防止误放回的离线原包进入发布产物。

新增模型前先更新代码加载入口，再记录来源与许可；不要重新将整个下载包放进运行资源目录。
