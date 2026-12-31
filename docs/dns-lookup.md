# Clash 开着，浏览器提示 DNS 解析失败，怎么查？

我会先记下报错里的域名属于哪一类。**下载订阅的服务器、节点主机和网页是三个不同的查询对象。** 订阅能更新，不能说明网页域名一定能解析。

## NXDOMAIN、SERVFAIL 和超时有什么区别？

| 结果 | 现在知道了什么 | 还要看什么 |
| --- | --- | --- |
| NXDOMAIN | 收到了“名称不存在”的响应 | 核对拼写、当前网络和回答请求的解析器。留意旧的否定响应可能被缓存。 |
| SERVFAIL | 服务器未能完成这次查询 | 记录时间，看其他域名是否同时受影响。不能只凭它断定域名不存在。 |
| timeout | 在等待时间内没有拿到可用应答 | 确认网络是否需要登录，再核对 DNS 路径。 |
| 有响应但没有 A 记录 | 没拿到所查的 IPv4 地址 | 再看查询类型和 IPv6 的 AAAA 结果，别直接归为 NXDOMAIN。 |

## Windows 能解析，浏览器为什么打不开？

在允许做网络查询的 Windows 设备上，可以用 PowerShell 查询公开示例域名。命令可能向解析器发送这个名称，不要代入订阅地址或内部域名。

~~~powershell
Resolve-DnsName example.com -Type A -DnsOnly
~~~

有返回值时，我会在浏览器设置中查看是否使用独立的安全 DNS（DoH），再对照请求时间和客户端规则。这个命令只针对示例域名，结果可能来自缓存。它无法替浏览器测试所有域名。

macOS 可在「系统设置 → 网络 → 当前网络服务 → 详细信息 → DNS」查看配置。使用 systemd-resolved 的 Linux 可运行 `resolvectl status` 查看链路。两者都只在本机核对，避免公开内部地址。

## Fake-IP 返回虚拟地址，说明 DNS 错了吗？

启用了 Mihomo 的 fake-ip 模式时，收到虚拟地址可能符合当前配置。先核对增强模式和地址范围，再看同一时刻的连接是否被正确处理。只凭一个地址就关掉 Fake-IP，容易丢掉排查线索。

我会把下一步分成两条。只在开 TUN 后异常，查[虚拟网卡接管的流量](./clash-verge-rev-tun.md)。已经有解析结果但节点仍超时，查[测速请求和真实连接](./node-timeout.md)。

## 参考

[RFC 1035 的响应码](https://www.rfc-editor.org/rfc/rfc1035.html#section-4.1.1) · [Mihomo DNS 配置](https://wiki.metacubex.one/config/dns/) · [微软命令说明](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) · [Apple 的 DNS 设置](https://support.apple.com/zh-cn/guide/mac-help/mh14127/mac) · [resolvectl](https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html)
