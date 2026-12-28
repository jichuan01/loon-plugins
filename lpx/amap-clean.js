// 高德地图精简（季川版 2026-12-29）：首页删下方瀑布流、我的页删猜你喜欢及以下卡片
(function () {
  var url = ($request && $request.url) || "";
  var body = $response && $response.body;
  if (!body) { $done({}); return; }
  try {
    var obj = JSON.parse(body);
    if (/info_bff\/contentFeed/.test(url)) {
      var mods = obj && obj.data && obj.data.modules;
      if (mods) {
        if (mods.waterfall && mods.waterfall.data) mods.waterfall.data.list = [];
        if (mods.list && mods.list.data) {
          if (Array.isArray(mods.list.data.list)) mods.list.data.list = [];
          if (Array.isArray(mods.list.data)) mods.list.data = [];
        }
        if (mods.banner) delete mods.banner;
      }
      if (obj.data && obj.data.regions) {
        delete obj.data.regions.waterfall;
        delete obj.data.regions.list;
        delete obj.data.regions.content;
      }
    } else if (/shield\/dsp\/profile\/index/.test(url)) {
      var cards = obj && obj.data && obj.data.cardList;
      if (Array.isArray(cards)) {
        var idx = cards.findIndex(function (c) {
          return c && (c.dataKey === "ContentCenterFeedCard" || c.dataType === "ContentCenterFeedCard");
        });
        if (idx >= 0) obj.data.cardList = cards.slice(0, idx);
      }
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) { $done({}); }
})();
