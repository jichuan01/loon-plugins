# Quantumult X 重写（季川仓库版）

## rewrite.snippet — 奶思去广告合集镜像

- 上游：fmz200/wool_scripts `QuantumultX/rewrite/rewrite.snippet`（作者奶思，约 730 款 App/小程序），上游提交 `20ffaf000b6b452db93423a4ae25b9aea929d5d5`（2026-12-30），镜像于 2027-01-02。
- 合集启用的规则共引用 88 个唯一 JS 脚本（237 处）。本仓库镜像其中 75 个到 `quantumult/js/`，snippet 里 204 处脚本引用已改引本仓库链接。
- 剔除 13 个脚本及其 32 条规则（snippet 里以 `# [季川仓库版剔除…]` 注释保留原文）：含会员/VIP/Premium/皮肤解锁或伪造付费状态的，以及混淆打包无法审计的。
- 另有 4 个脚本删掉解锁分支后镜像（见下表「清理后镜像」），其余 71 个原样镜像。审计未发现把 cookie/token 发往第三方的脚本。
- 使用：QX 里把下面链接加到「重写」规则资源并开启 MitM、信任证书。不要与 Loon 里同类去广告插件、或上游原版合集叠用。某些 App 要清缓存或重装才生效。

```
https://raw.githubusercontent.com/jichuan01/loon-plugins/main/quantumult/rewrite.snippet
```

## ximalaya.snippet — 喜马拉雅去广告

由本仓库 Loon 版 `lpx/ximalaya-remove-ads.plugin` 转换，脚本 `quantumult/js/ximalaya.js`。

```
https://raw.githubusercontent.com/jichuan01/loon-plugins/main/quantumult/ximalaya.snippet
```

## 脚本清单（rewrite.snippet 引用的 88 个）

| 脚本 | 处理 | 说明 | 上游来源 |
|---|---|---|---|
| `mlxx.js` | 剔除 | 美丽修行 mlxx.js 伪造会员状态 | https://github.com/fmz200/wool_scripts/raw/main/Scripts/mlxx/mlxx.js |
| `weibo_vip.js` | 剔除 | weibo_vip.js 解锁微博会员图标 | https://github.com/fmz200/wool_scripts/raw/main/Scripts/weibo/weibo_vip.js |
| `xiaohongshu.js` | 原样镜像 | 原样镜像 | https://github.com/fmz200/wool_scripts/raw/main/Scripts/xiaohongshu/xiaohongshu.js |
| `youtube.response.js` | 剔除 | youtube.response.js 打包混淆无法审计 | https://raw.githubusercontent.com/Maasea/sgmodule/refs/heads/master/Script/Youtube/youtube.response.js |
| `BahamutAnimeAds.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/NobyDa/Script/master/Bahamut/BahamutAnimeAds.js |
| `xjsp.js` | 剔除 | xjsp.js 香蕉视频伪造 VIP | https://raw.githubusercontent.com/NobyDa/Script/master/QuantumultX/File/xjsp.js |
| `wnbz.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/Sliverkiss/QuantumultX/main/AdBlock/xmApp/wnbz.js |
| `xmApp.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/Sliverkiss/QuantumultX/main/AdBlock/xmApp/xmApp.js |
| `adsense.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/app2smile/rules/master/js/adsense.js |
| `qidian.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/app2smile/rules/master/js/qidian.js |
| `qq-news.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/app2smile/rules/master/js/qq-news.js |
| `spotify-json.js` | 剔除 | spotify-json.js Spotify Premium 解锁配套 | https://raw.githubusercontent.com/app2smile/rules/master/js/spotify-json.js |
| `spotify-proto.js` | 剔除 | spotify-proto.js 伪造 Spotify Premium | https://raw.githubusercontent.com/app2smile/rules/master/js/spotify-proto.js |
| `spotify-qx-header.js` | 剔除 | spotify-qx-header.js Spotify Premium 解锁配套 | https://raw.githubusercontent.com/app2smile/rules/master/js/spotify-qx-header.js |
| `tieba-json.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/app2smile/rules/master/js/tieba-json.js |
| `tieba-proto.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/app2smile/rules/master/js/tieba-proto.js |
| `vgtime.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/app2smile/rules/master/js/vgtime.js |
| `51card.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/51card.js |
| `555Ad.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/555Ad.js |
| `PupuSplashAds.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/PupuSplashAds.js |
| `QuDa.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/QuDa.js |
| `X_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/X/X_ads.js |
| `adrive.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/adrive/adrive.js |
| `baidumap.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/baidumap.js |
| `blued.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/blued.js |
| `bohe_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/bohe/bohe_ads.js |
| `cainiao.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/cainiao/cainiao.js |
| `caixinAd.js` | 剔除 | caixinAd.js 混淆且伪造财新订阅日期 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/caixin/caixinAd.js |
| `cmschina.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/cmschina/cmschina.js |
| `cnftp.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/cnftp.js |
| `coolapk.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/coolapk.js |
| `dianyinglieshou.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/dianyinglieshou.js |
| `didiAds.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/didi/didiAds.js |
| `fenbi.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/fenbi.js |
| `fly.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/fly.js |
| `huifutianxia_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/huifutianxia_ads.js |
| `ithome.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/ithome/ithome.js |
| `jingdong.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/jingdong/jingdong.js |
| `jingxiAd.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/jingxiAd.js |
| `keep.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/keep.js |
| `kuwo.js` | 剔除 | kuwo.js 伪造酷我会员 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/kuwo/kuwo.js |
| `lawson.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/lawson.js |
| `ltsst-ad.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/lvtusuishenting/ltsst-ad.js |
| `maimai_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/maimai/maimai_ads.js |
| `meiyou_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/meiyou/meiyou_ads.js |
| `myBlockAds.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/myBlockAds.js |
| `picc_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/picc/picc_ads.js |
| `quark.js` | 剔除 | quark.js jsjiami 混淆无法审计 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/quark.js |
| `reddit.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/reddit.js |
| `rrtv_json.js` | 剔除 | rrtv_json.js 人人视频伪造会员 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/rrtv_json.js |
| `Smzdm.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/smzdm/Smzdm.js |
| `smzdm_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/smzdm/smzdm_ads.js |
| `soda.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/soda.js |
| `soul_ads.js` | 清理后镜像 | 已删解除聊天限制分支 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/soul/soul_ads.js |
| `req_replace_body.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/template/req_replace_body.js |
| `umetrip_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/umetrip/umetrip_ads.js |
| `weibo_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/weibo/weibo_ads.js |
| `weibo_lite.js` | 清理后镜像 | 已删会员图标解锁分支 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/weibo/weibo_lite.js |
| `weibo_main.js` | 清理后镜像 | 已删皮肤解锁路由与 handler | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/weibo/weibo_main.js |
| `wyy.js` | 剔除 | wyy.js 网易云伪造黑胶会员 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/wyy/wyy.js |
| `xiaotucc.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/xiaotucc.js |
| `dict-youdao-ad.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/youdao/dict-youdao-ad.js |
| `yx.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/yx.js |
| `zhangshanggongjiao.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/zhangshanggongjiao.js |
| `zhihu.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/zhihu/zhihu.js |
| `zhuanzhuan.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/main/Scripts/zhuanzhuan/zhuanzhuan.js |
| `miguvideo_ads.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/fmz200/wool_scripts/refs/heads/main/Scripts/miguvideo/miguvideo_ads.js |
| `goofish.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/ishowshu/qx/refs/heads/main/script/goofish.js |
| `12306.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/kokoryh/Script/master/js/12306.js |
| `UnblockURLinWeChat.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zZPiglet/Task/master/asset/UnblockURLinWeChat.js |
| `51job.js` | 清理后镜像 | 已删 isVip=true 一行 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/51job.js |
| `airchina.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/airchina.js |
| `alicdn.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/alicdn.js |
| `bilibiliManga.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/bilibiliManga.js |
| `ccblife.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/ccblife.js |
| `ddxq.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/ddxq.js |
| `dianping.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/dianping.js |
| `flyert.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/flyert.js |
| `foliday.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/foliday.js |
| `freshippo.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/freshippo.js |
| `mafengwo.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/mafengwo.js |
| `mdb.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/mdb.js |
| `qmai.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/qmai.js |
| `tuhu.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/tuhu.js |
| `usmile.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/usmile.js |
| `wechatApplet.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zirawell/R-Store/main/Res/Scripts/AntiAd/wechatApplet.js |
| `weibo_launch.js` | 原样镜像 | 原样镜像 | https://raw.githubusercontent.com/zmqcherish/proxy-script/main/weibo_launch.js |
| `weibo_main.js` | 剔除 | weibo_main.js(zmqcherish) 解锁微博皮肤 | https://raw.githubusercontent.com/zmqcherish/proxy-script/main/weibo_main.js |
