# 静态资源目录

本目录的文件在开发时以站点根路径访问，例如 `public/shared/textures/...` 对应 `/shared/textures/...`。生产构建由 `tools/public-assets.mjs` 选择并复制资源，不会发布所有离线素材。

| 目录 | 用途 | 放置规则 |
| --- | --- | --- |
| `webgl-projects/` | 每个作品独占的模型、贴图、字体和场景数据 | 按作品分目录，保持 glTF、JSON 与贴图之间的相对路径 |
| `shared/models/` | 多处使用或早期通用的 3D 模型 | 内部保留原资源目录；天空球 FBX 在 `skybox/` |
| `shared/textures/` | 共用环境图、噪声、天空、雨景、角色贴图和冰痕 | 原 `texture/` 与 `textures/` 已合并，无同名覆盖 |
| `images/` | 作品封面、AI 工具封面和桌宠图片 | 桌宠 GIF 放在 `pets/`，封面保留现有分类 |
| `audio/` | 音频资源 | 音乐放在 `music/` |
| `libs/` | 浏览器需要加载的第三方解码器 | 当前共用 Draco 放在 `draco/`；作品包自带的库仍随作品保存 |
| `ai-models/` | IMG.LY 等机器学习模型、WASM 及资源清单 | 与 3D 模型分开；大文件按 `.gitignore` 在各环境准备 |
| `pages/` | 页面专属资源 | 首页预览图、天空及概念图在 `home/` |

根目录保留站点图标；`vite.svg` 是历史脚手架文件，生产构建已排除。

## 本次目录迁移

| 原目录 | 当前目录 |
| --- | --- |
| `cad-viewer/`、`piano/`、`sardine-storm/` | `webgl-projects/` 下对应作品目录 |
| `lotus-round8/` | `webgl-projects/jiangnan-gi/` |
| `model/`、`skybox/` | `shared/models/`、`shared/models/skybox/` |
| `texture/`、`textures/` | `shared/textures/` |
| `gif/` | `images/pets/` |
| `mp3/` | `audio/music/` |
| `draco/` | `libs/draco/` |
| `models/` | `ai-models/` |
| `home-scene/` | `pages/home/` |

只调整目录和引用，不删除原始资源，也不重新编码图片、模型或 WASM。第三方包内部路径、许可和资源清单保持原样。IMG.LY 清单中的 `/models/isnet...` 是库定义的模型标识，不是本仓库的文件夹名称，不随资源根路径修改。

## 新增与维护

2026-11-06 后续清理了深海鱼群中确认不用的 42 个模型及配套文件，约 167.22 MiB。当前保留资源和删除范围见 [深海鱼群素材说明](webgl-projects/sardine-storm/assets/README.md)。

同日将 CAD 查看器已停用且无运行代码引用的 `webgl-projects/cad-viewer/model/example_model_V01.glb`（约 50.87 MiB）移出运行目录，保留 `envMap.hdr`。模型在仓库的 `assets-source/unused/cad-viewer/` 本地保存，并被 Git 忽略，不提交新二进制。沙丁鱼清理与 CAD 移出合计使本目录减少约 218.09 MiB；构建过滤仍保留相应规则，避免旧素材误放回后被发布。

- 新作品的资源放到 `webgl-projects/<作品 ID>/`，不要继续增加顶层作品目录。
- 可编辑 Blender 母版和离线工具放在仓库 `source-projects/` 或已有建模工程目录，当前原包中的离线文件由构建过滤规则保留在本地。
- 调整资源路径时同步代码、建模导出脚本、检查工具和构建过滤规则。不能仅凭代码搜索不到就删除动态加载资源。
- 当前归档清单引用的运行资源需要继续保留；旧工程恢复时以归档清单为准。

在仓库根目录运行 `npm run test:assets` 校验复制规则、AI 清单与模型外部依赖；运行 `npm run assets:audit` 查看保留和排除的资源体积。资源迁移不改变构建过滤策略。
