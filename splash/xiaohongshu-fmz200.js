/**
 * 小红书去开屏广告（提取版，奶思版）
 * 源自 fmz200/wool_scripts 的 Scripts/xiaohongshu/xiaohongshu.js（作者奶思），
 * 2026-12-28 只提取 system_service/config 与 system_service/splash_config
 * 两个上游标注为开屏广告的分支。其余搜索/信息流/水印/下载限制代码未保留。
 * 无对外请求。
 */
(function () {
  "use strict";
  var url = ($request && $request.url) ? $request.url : "";
  if (!$response || !$response.body) {
    $done({});
    return;
  }
  var obj;
  try {
    obj = JSON.parse($response.body);
  } catch (e) {
    $done({});
    return;
  }
  var changed = false;
  if (url.includes("/system_service/config?")) {
    // 上游标注为开屏广告；原脚本删除 app_theme/loading_img/splash/store
    var item = ["app_theme", "loading_img", "splash", "store"];
    if (obj.data) {
      for (var i = 0; i < item.length; i++) {
        if (item[i] in obj.data) {
          delete obj.data[item[i]];
          changed = true;
        }
      }
    }
  }
  if (url.includes("/system_service/splash_config")) {
    // 开屏广告：广告组时间推迟到 2090 年
    if (obj && obj.data && obj.data.ads_groups && obj.data.ads_groups.length > 0) {
      for (var a = 0; a < obj.data.ads_groups.length; a++) {
        var group = obj.data.ads_groups[a];
        group.start_time = 3818332800; // 2090-12-31 00:00:00
        group.end_time = 3818419199; // 2090-12-31 23:59:59
        if (group.ads && group.ads.length > 0) {
          for (var b = 0; b < group.ads.length; b++) {
            group.ads[b].start_time = 3818332800;
            group.ads[b].end_time = 3818419199;
          }
        }
      }
      changed = true;
    }
  }
  $done(changed ? { body: JSON.stringify(obj) } : {});
})();
