# 第三方来源

- Three.js r180：`dist/vendor/three.module.js`、`three.core.js`、`addons/postprocessing/Pass.js`。原文件 MIT 标记保留，许可见 `licenses/THREE-MIT.txt`。https://github.com/mrdoob/three.js
- Spark：`dist/vendor/spark.module.js`，包含其分发版的 Worker / Rust-Wasm 解码逻辑，以及 fflate。Spark 的 Wasm 数据已嵌入分发模块；本项目不需要单独在线下载解码器。许可见 `licenses/SPARK-MIT.txt`。https://github.com/sparkjsdev/spark
- fflate：位于 Spark 分发模块内，许可见 `licenses/FFLATE-MIT.txt`。https://github.com/101arrowz/fflate
- 四个 3DGS 场景：来自 Spark Lofi Worlds 示例所引用的 World Labs 场景集，500K SPZ 版本。https://sparkjs.dev/examples/lofi/

原始场景来源、字节长度与 SHA256 保存在 `dist/scene-assets.js`。场景作者与软件库作者各自保留其资源权利；软件代码许可不自动替代场景素材授权。这里没有为第三方素材授予新的商用或再分发许可。
