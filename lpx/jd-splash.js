// 京东去开屏广告（提取版）
// 原脚本：fmz200/wool_scripts Scripts/jingdong/jingdong.js
// 上游：https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/jingdong/jingdong.js
// 本文件只保留 functionId=start 开屏广告分支；物流/订单/个人页/welcomeHome 首页配置等分支已去掉。

const url = $request.url;
if (!$response.body) $done({});
let obj = JSON.parse($response.body);

if (url.includes("functionId=start")) {
  // 开屏广告
  if (obj?.images?.length > 0) {
    obj.images = [];
  }
  if (obj?.showTimesDaily) {
    obj.showTimesDaily = 0;
  }
  // Hey JDPure start 分支补充：data 数组一并清空
  if (Array.isArray(obj?.data) && obj.data.length) {
    obj.data = [];
  }
}

$done({ body: JSON.stringify(obj) });
