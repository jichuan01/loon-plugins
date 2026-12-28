// 百度贴吧去开屏广告（提取版）
// 原脚本：app2smile/rules tieba-json.js（2025.08.28），经 fmz200/wool_scripts BaiduTieba.lpx 引用
// 上游：https://raw.githubusercontent.com/app2smile/rules/master/js/tieba-json.js
// 本文件只保留 getSplashAd 开屏分支与 sync 配置中的开屏开关部分，其余分支（信息流/直播/详情页等）已去掉。

const url = $request.url;
let body = JSON.parse($response.body);

if (url.includes("c/f/ad/getSplashAd")) {
    if (body.error_code === 0) {
        console.log(`去除开屏广告:${body.error_code}`);
        body.error_code = 2230209;
        body.data = null;
    } else {
        console.log(`无需处理开屏广告:${body.error_code}`);
    }
} else if (url.includes("c/s/sync")) {
    // sync 配置：禁止广告 SDK 初始化、关闭开屏广告开关
    if (body.config?.switch) {
        for (const item of body.config.switch) {
            // 穿山甲/广点通/快手/Ubix/百青藤/
            if (['platform_csj_init', 'platform_ks_init', 'platform_gdt_init',
                'platform_baidu_bqt_init', 'platform_jy_init', 'platform_ubix_init', 'platform_hw_init'].includes(item.name)) {
                if (item.type !== '0') {
                    item.type = '0';
                    console.log(`禁止初始化${item.name}`);
                }
            }
            if ('ad_baichuan_open' === item.name) {
                if (item.type !== '0') {
                    item.type = '0';
                    console.log(`关闭开屏广告`);
                }
            }
        }
    }
    // 开屏不展示小熊/序章广告
    if (body.screen_fill_data_result) {
        if (body.screen_fill_data_result.screen_fill_advertisement_bear_switch === "1") {
            body.screen_fill_data_result.screen_fill_advertisement_bear_switch = '0';
            console.log('开屏不展示小熊广告');
        }
        if (body.screen_fill_data_result.screen_fill_advertisement_plj_cpc_switch === "1") {
            body.screen_fill_data_result.screen_fill_advertisement_plj_cpc_switch = '0';
            console.log('开屏不展示序章CPC');
        }
        if (body.screen_fill_data_result.screen_fill_advertisement_plj_switch === "1") {
            body.screen_fill_data_result.screen_fill_advertisement_plj_switch = '0';
            console.log('开屏不展示序章');
        }
    }
}

$done({ body: JSON.stringify(body) });
