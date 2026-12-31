export const blog='Leo 的网络笔记'
export const author='Leo'
export const date='2026-12-30'
export const library='https://github.com/leomiller0815hygh-blip/awesome-clash-troubleshooting'
export const posts=[
 ['node-timeout','节点排查','Clash 订阅更新成功，为什么节点全部超时？','我会把订阅下载、延迟测试和网页访问分开看。用一条连接记录，分清是测速超时，还是节点真的连不上。','节点全部超时，','网页却能打开？'],
 ['subscription-url','订阅入门','机场订阅链接、节点链接和 Clash YAML 有什么区别？','同样是复制链接，为什么有的能更新，有的只导入一个节点？','订阅、节点和 YAML','到底差在哪？'],
 ['getting-started','订阅入门','Clash Verge Rev 怎么导入订阅？导入后没有节点怎么办？','从配置选中状态、代理组筛选到远程集合，找出空列表出现在哪一步。','导入了订阅，','节点去哪了？'],
 ['subscription-update-feedback','节点排查','Clash Verge Rev 订阅更新失败，403、429 和超时分别怎么查？','旧节点还能用，我会先保留配置，再区分首次导入、手动更新和自动更新。','订阅更新失败，','先读第一条错误'],
 ['multi-device','节点排查','同一个机场订阅，手机能用，电脑为什么连不上？','用一张双设备对照表，排除网络、配置版本和应用代理设置的差异。','同一个订阅，','手机行、电脑不行？'],
 ['dns-lookup','DNS 与 TUN','Clash 开着，浏览器提示 DNS 解析失败，怎么查？','把 NXDOMAIN、SERVFAIL 和超时分开看，再核对浏览器安全 DNS 和 Fake-IP。','DNS 解析失败，','先查哪个域名？'],
 ['clash-verge-rev-tun','DNS 与 TUN','Windows 11 上 Clash Verge Rev 一开 TUN 就断网，系统代理却能用？','只改变一个开关，看看故障发生在虚拟网卡启动时，还是切换网络之后。','开 TUN 就断网，','系统代理却正常？'],
 ['privacy','订阅隐私','订阅链接泄露怎么办？Clash 日志和二维码怎么打码？','完整链接可能带有凭据。分享截图前要遮住什么，发出去了又该先做什么？','订阅链接泄露，','先处理哪一步？'],
 ['shulangyun','订阅入门','机场订阅怎么选？以树懒云为例，算算两台设备的流量','手机和电脑共用 100 GB 够吗？用每月流量计算器试算，再核对倍率、重置日和设备限制。','两台设备共用，','100 GB 够吗？']
].map(([slug,topic,title,summary,first,end])=>({slug,topic,title,summary,first,end}))
