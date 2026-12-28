// 什么值得买去开屏广告（提取版）
// 原脚本：fmz200/wool_scripts Scripts/smzdm/Smzdm.js（感谢【怎么肥事】分享）
// 上游：https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/smzdm/Smzdm.js
// 本文件只保留 /util/loading 启动加载分支；原脚本首页/会员/弹窗等无条件删除逻辑已去掉。

const url = $request.url;
if (!$response.body) $done({});
let obj = JSON.parse($response.body);

if (url.includes("/loading") && obj && obj.data) {
  delete obj.data;
}

$done({ body: JSON.stringify(obj) });
