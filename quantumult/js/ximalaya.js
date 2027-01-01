/* 喜马拉雅去广告 · Quantumult X 版
 * 原作者奶思（fmz200/wool_scripts），由季川 Loon 版转 QX 重写。
 * 本脚本对应 Loon 版 community/square/stream 的 mock 响应，逻辑与上游一致。
 */
$done({ body: JSON.stringify({ data: { cards: [{ content: {}, type: "RECOMMENDS" }] }, ret: 0 }) });
