# 我的 Loon 插件

## 文件
- `开屏广告合集.lpx`：只保留各 App 开屏广告拦截的合集（脚本引用原作者远程地址）
- `特来电签到.lpx` + `teld-loon.js`：特来电小程序每日签到（Quantumult X 版转换适配 Loon，每日 08:25 自动签到）

## Loon 添加链接
在 Loon 插件页点右上角 ＋ → 从 URL 添加，粘贴对应链接：

- 开屏广告合集：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/%E5%BC%80%E5%B1%8F%E5%B9%BF%E5%91%8A%E5%90%88%E9%9B%86.lpx`
- 特来电签到：`https://raw.githubusercontent.com/jichuan01/loon-plugins/main/%E7%89%B9%E6%9D%A5%E7%94%B5%E7%AD%BE%E5%88%B0.lpx`

## 注意
- 公开仓库所有人可见，不要上传带 CK、token、订阅链接等个人信息的文件
- 特来电首次使用：小程序「我的 → 签到」选奖品开始打卡，再进签到页一次捕获 CK
- 开屏合集启用后，禁用原来的去广告插件避免重复；脚本需 MITM 开启且证书已信任
- 以后修改文件后提交到 GitHub，在 Loon 里更新插件即可同步
