# 我的 Loon 插件

## 文件
- `特来电签到.lpx` + `teld-loon.js`：特来电小程序每日签到（Quantumult X 版转换适配 Loon，每日 08:25 自动签到）
- `ChinaMobilePure.lpx`：中国移动净化与签到（原作者 cloinhc，脚本仍引用原作者/Tag36 的远程地址）

## Loon 添加链接
在 Loon 插件页点右上角 ＋ → 从 URL 添加，粘贴链接：

- 特来电签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/%E7%89%B9%E6%9D%A5%E7%94%B5%E7%AD%BE%E5%88%B0.lpx`
- 中国移动净化与签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/ChinaMobilePure.lpx`

## 注意
- 公开仓库所有人可见，不要上传带 CK、token、订阅链接等个人信息的文件
- 特来电首次使用：小程序「我的 → 签到」选奖品开始打卡，再进签到页一次捕获 CK
- 中国移动首次使用：先打开中国移动 App 签到页抓取凭证，抓到后关获取 CK 开关；需开 MitM 并信任证书，不要与旧中国移动净化/签到插件叠用
- 以后修改文件后提交到 GitHub，在 Loon 里更新插件即可同步
