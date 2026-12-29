# 我的 Loon 插件

## 文件

- `特来电签到.lpx` + `teld-loon.js`：特来电小程序每日签到（Quantumult X 版转换适配 Loon，每日 08:25 自动签到）

- `ChinaMobilePure.lpx`：中国移动净化与签到（原作者 cloinhc，脚本仍引用原作者/Tag36 的远程地址，每日 08:11 签到）

- `qqmusic.plugin` + `qqmusic.js`：QQ音乐签到与全部金币任务（原作者 TG@ZenMoFiShi，Loon 适配 Omni-2n，镜像于本仓库，每小时整点运行一次）

- `ximalaya-remove-ads.plugin`：喜马拉雅去广告（原作者奶思，源自 fmz200/wool_scripts 的 Ximalaya.lpx，2026-12-17 版镜像于本仓库，无脚本，纯规则+重写；kelee 原版读不到，这是 GitHub 替代版，内容可能与 kelee 版不同）

- `ninebot.plugin` + `ninebot.js`：九号出行签到（原作者凉心，52Lxcloud/ScriptKit 镜像，每日 08:10 自动签到、自动开盲盒）

- `pdd-sign.plugin`：拼多多打卡签到（每日 08:20）

- `mixc-signin.plugin`：一点万象签到（每日 00:01）

- `tuhu-signin.plugin`：途虎养车积分签到（每日 08:40）

- `cainiao.plugin`：菜鸟去广告全面版（保留会员卡和首页小图标排）

- `netease.plugin` + `netease.js`：网易云音乐（奶思版，原脚本伪 VIP 段已删）

- `telecom-splash.plugin`：中国电信去开屏广告（网络广告已拦；App 内置启动页去不掉）

- `weibo.plugin`：微博全面去广告（奶思版，已去掉会员图标解锁条目）

## Loon 添加链接

在 Loon 插件页点右上角 ＋ → 从 URL 添加，粘贴链接：


- 特来电签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/%E7%89%B9%E6%9D%A5%E7%94%B5%E7%AD%BE%E5%88%B0.lpx`

- 中国移动净化与签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/ChinaMobilePure.lpx`

- QQ音乐签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/qqmusic.plugin`

- 喜马拉雅去广告：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/ximalaya-remove-ads.plugin`

- 拼多多打卡签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/pdd-sign.plugin`

- 一点万象签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/mixc-signin.plugin`

- 途虎养车积分签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/tuhu-signin.plugin`

- 菜鸟去广告（全面版，保留会员卡）：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/cainiao.plugin`

- 网易云音乐（奶思版，伪 VIP 段已删）：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/netease.plugin`

- 中国电信去开屏广告：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/telecom-splash.plugin`

- 微博全面去广告（奶思版，已去掉会员图标解锁条目）：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/weibo.plugin`

- 九号出行签到（凉心版）：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/ninebot.plugin`


## 注意

- 公开仓库所有人可见，不要上传带 CK、token、订阅链接等个人信息的文件

- 特来电首次使用：小程序「我的 → 签到」选奖品开始打卡，再进签到页一次捕获 CK

- 九号首次使用：开启插件和 MITM 后，打开九号 App 签到页抓取 Token；不要与旧九号签到插件叠用

- 中国移动首次使用：先打开中国移动 App 签到页抓取凭证，抓到后关获取 CK 开关；需开 MitM 并信任证书，不要与旧中国移动净化/签到插件叠用

- QQ音乐首次使用：开启插件和 MITM 后，打开一次 QQ音乐 金币签到页抓取登录材料；每小时整点自动跑签到/抽奖/金币任务

- 喜马拉雅去广告首次使用：需开 MITM 并信任证书；可能要清除喜马拉雅缓存或重装才生效；插件设置里可关「隐藏 VIP/SVIP 入口」；不要与旧的喜马拉雅去广告插件叠用

- 以后修改文件后提交到 GitHub，在 Loon 里更新插件即可同步

## 分流规则 rules/

- rules/WeChat.list 微信直连

- rules/Spotify.list

- rules/Telegram.list

- rules/TikTok.list

- rules/AI.list（OpenAI+Claude+Gemini 合并）

- rules/Speedtest.list

- rules/Lan.list

- rules/China.list

- rules/BlockiOSUpdate.list 屏蔽更新

- rules/AppleIntelligence.list

- rules/rejectAd.list 广告拦截

## 插件目录 lpx/

`lpx/` 目录放全部插件：之前的签到/去广告插件和 30 个只保留去开屏广告部分的插件都在这里（2026-12-28 从 Loon 
现有插件逐个审计提取，来源和原作者写在各文件头）。添加链接格式：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/lpx/<文件名>-splash.plugin`。不要与全场景去广告版叠用。
