# Frame Gaps

**Same average FPS, same p99, four times the longest slow stretch.** Reorder four slow frames and see exactly where a burst begins.

把两组逐帧耗时画在一起，定位连续慢帧，比较最长卡顿片段。

**[在线试用](https://etherstrings.github.io/frame-gaps/)** · **[Live demo](https://etherstrings.github.io/frame-gaps/#lang=en)** · [All three demos](https://etherstrings.github.io/engineering-replays/#project=frame-gaps&lang=en)


[中文说明](#中文说明) · [Example](examples/burst.json) · [Offline demo](index.html) · [Checks](analyze.test.mjs)

![Two traces show dispersed and clustered slow frames](preview.png)

Open `index.html` locally, select **Clustered**, then **Spread out**. Both traces contain 96 frames of 8 ms each and 4 frames of 38 ms each. Both average about 108.7 FPS with a p99 of 38 ms. The longest slow run grows from 38 ms to 152 ms when those four frames become adjacent.

### Need a report from two CSV files?

The [free demo](https://etherstrings.github.io/frame-gaps/#lang=en) compares JSON traces and exports JSON. For a report to share, the optional [English download on Patreon · US$4](https://www.patreon.com/Etherstrings/posts/frame-time-find-179833237) reads two CSV files and writes an HTML report, CSV tables and a JSON summary. It runs locally with Python 3.9+. Use the columns `scene,preset,frame,ms,limit_ms`, with one row per frame.

## Try your own measurements

No external packages. The CLI uses Node.js 20+. The browser demo runs offline.

```sh
node run.mjs examples/burst.json
node run.mjs examples/threshold.json
node --test
```

```json
{"thresholdMs":16.67,"a":[8,38,8,38],"b":[8,8,38,38]}
```

Supply two ordered arrays of individual frame durations in milliseconds, each containing 1 to 200,000 values. Durations and the threshold must be positive and at most 60,000 ms. Valid inputs print JSON and exit 0. Invalid inputs exit 2.

- A run is a maximal sequence of frames **strictly above** the threshold. Sum their entire durations. Longest refers to elapsed time, with ties going to the earliest run.
- Frame numbers start at 1. The first frame starts at 0 ms. Average FPS = frame count × 1,000 / total milliseconds. P99 uses nearest rank.
- The display groups long traces into at most 320 buckets using each bucket’s maximum. All statistics use the ungrouped data. The threshold is an adjustable comparison parameter.
- These measures describe timing. They cannot identify hardware causes, estimate a complete freeze, or reconstruct single frames from a per-second FPS series. Keep the scene, capture method and settings comparable.

## 中文说明

打开本地 `index.html`，比较“慢帧扎堆”和“把慢帧打散”。仅改变顺序，最长连续慢帧时长就相差四倍。可替换两组逐帧毫秒值，调整阈值后导出 JSON。合成数据只说明排序的影响。工具不采集进程、不修改系统，也不承诺优化效果。

Open **Edit input → Load local JSON** to import a file up to 8 MB. Sample links preserve the selected example and language. Custom input stays in the browser and is never encoded in a link.

### 想把两份 CSV 做成报告？

[免费网页](https://etherstrings.github.io/frame-gaps/)可直接比较两组 JSON 并导出结果。需要把两次采样交给同事或客户时，可选[中文离线报告工具 · SkillPay ¥19](https://skillpay.alipay.com/shelf/product?productId=P0806000219891428&merchantCode=etherstrings)。用 Python 3.9 或以上版本在本机运行，输入两份逐帧 CSV，输出 HTML 报告、CSV 明细和 JSON 汇总。每帧一行，表头为 `scene,preset,frame,ms,limit_ms`。

## Development

The CLI and browser use the same analysis function. After editing `analyze.mjs` or the bundled JSON examples, run `node --test` and `node rebuild.mjs` to refresh the standalone page. Keep sample identifiers fictional.
