// 12306 去开屏广告（整份镜像）
// 原脚本：kokoryh/Script js/12306.js，经 fmz200/wool_scripts 12306.lpx 引用
// 上游：https://raw.githubusercontent.com/kokoryh/Script/master/js/12306.js
// 按 placementNo 广告位返回无广告/极短跳过。
!function(){let e,a=JSON.parse($request.body);e="0007"===a.placementNo?'{"materialsList":[{"billMaterialsId":"255","filePath":"h","creativeType":1}],"advertParam":{"skipTime":1}}':"G0054"===a.placementNo?'{"code":"00","materialsList":[{}]}':'{"code":"00","message":"无广告返回"}';"undefined"!=typeof $task?$done({body:e}):$done({response:{body:e}})}();
