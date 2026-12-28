/**
 * 华住会去开屏广告（提取版）
 * 源自 xingjiu29/H-Would-Group 的 H Would Group.js（作者杏九），2026-12-28 只提取
 * start/getAppStartPage 启动页分支：删除返回的 content。其余弹窗/页面精简、
 * 静态配置同步与本地缓存代码未保留。无对外请求。
 */
(function () {
  "use strict";
  var url = ($request && $request.url) ? $request.url : "";
  if (url.indexOf("/start/getAppStartPage") === -1 || !$response || !$response.body) {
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
  if (obj && obj.content !== undefined && obj.content !== null) {
    delete obj.content;
    $done({ body: JSON.stringify(obj) });
    return;
  }
  $done({});
})();
