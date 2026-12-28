/**
 * 小红书去开屏广告（提取版）
 * @author fmz200
 * 原脚本：fmz200/wool_scripts Scripts/xiaohongshu/xiaohongshu.js
 * 上游：https://github.com/fmz200/wool_scripts/raw/main/Scripts/xiaohongshu/xiaohongshu.js
 * 本文件只保留 system_service/config 的 splash/loading_img 与 splash_config 开屏分支；
 * 原脚本搜索/信息流/去水印下载/评论区等分支及 Env 框架已去掉，config 中 app_theme/store 删除也已去掉。
 */

const url = $request.url;
if (!$response.body) $done({});
let obj = JSON.parse($response.body);

if (url.includes("/system_service/config?")) {
  // 整体配置中的开屏部分
  const item = ["loading_img", "splash"];
  if (obj.data) {
    for (let i of item) {
      delete obj.data[i];
    }
  }
}

if (url.includes("/system_service/splash_config")) {
  // 开屏广告
  if (obj?.data?.ads_groups?.length > 0) {
    for (let i of obj.data.ads_groups) {
      i.start_time = 3818332800; // Unix 时间戳 2090-12-31 00:00:00
      i.end_time = 3818419199; // Unix 时间戳 2090-12-31 23:59:59
      if (i?.ads?.length > 0) {
        for (let ii of i.ads) {
          ii.start_time = 3818332800; // Unix 时间戳 2090-12-31 00:00:00
          ii.end_time = 3818419199; // Unix 时间戳 2090-12-31 23:59:59
        }
      }
    }
  }
}

$done({ body: JSON.stringify(obj) });
