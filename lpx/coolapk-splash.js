/**
 * 酷安去开屏广告（提取版）
 * 原脚本：fmz200/wool_scripts Scripts/coolapk.js（@function 酷安广告，quote RuCu6）
 * 上游：https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/coolapk.js
 * 本文件只保留 /main/init 配置中删除 entityId 945（开屏广告）的部分；
 * 原脚本同分支的 944 热门搜索、6390 首页Tab、发现页「酷品」及信息流/详情页分支已去掉。
 */

const url = $request.url;
if (!$response.body) $done({});
let obj = JSON.parse($response.body);

if (url.includes("/main/init")) {
  // 整体配置：945 开屏广告
  if (obj.data?.length > 0) {
    obj.data = obj.data.filter((item) => item?.entityId !== 945);
  }
}

$done({ body: JSON.stringify(obj) });
