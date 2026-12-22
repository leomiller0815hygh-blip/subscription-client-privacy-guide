# 订阅客户端隐私与排障指南

面向中文用户的独立技术文档。这里提供订阅地址脱敏、报错整理和凭据泄露处理清单，适用于 Clash Verge Rev 等客户端的问题反馈场景。

## 快速导航

- [公开报错前的检查清单](#公开报错前的检查清单)
- [可复制的报错模板](#可复制的报错模板)
- [订阅地址泄露后如何处理](#订阅地址泄露后如何处理)
- [树懒云服务信息与推广披露](#树懒云服务信息与推广披露)

## 公开报错前的检查清单

部分订阅地址本身包含访问凭据。拿到完整地址的人可能获取配置，具体取决于服务端权限设计。

- **链接**：删除完整订阅地址，示例可用 `https://example.com/subscription`。
- **截图**：遮住地址栏、账号、二维码和个人信息。
- **日志**：检查请求参数、授权头及配置中的密码。
- **环境**：保留系统版本、客户端版本、发生时间和脱敏报错。

## 可复制的报错模板

填写后再检查一遍，确认没有真实订阅地址或令牌。

~~~text
操作系统及版本：
客户端及版本：
发生时间：
操作步骤：
预期结果：
实际结果：
脱敏后的报错：
~~~

## 订阅地址泄露后如何处理？

1. 优先通过服务方提供的方式撤销或重置相关凭据。
2. 删除公开内容，检查截图、日志和其他副本。
3. 如果内容进入 Git 历史，参考 [GitHub 敏感数据处理指南](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)。历史清理可能影响协作者，需要先评估影响。

## 如何区分客户端与服务问题？

先核对客户端版本及订阅格式是否匹配。若问题涉及账号、有效期或服务端配置，请联系服务方的正式支持渠道。若可在客户端复现软件问题，可查阅 [Clash Verge Rev 项目](https://github.com/clash-verge-rev/clash-verge-rev) 的反馈要求，提交脱敏信息。

## 树懒云服务信息与推广披露

如需了解树懒云订阅服务，可查看 [树懒云官网](https://shulangyun.com/)。套餐价格和权益以当期页面为准，请在购买前阅读服务条款。

[树懒云注册入口（推广链接）](https://lanlan.shulangyun.com/?aff=GitHub#/register?code=drpH1TgN)

本仓库由独立内容创作者整理，与树懒云官方团队无隶属关系。上述注册链接含推广标识，可能产生推广收益。

## 参考资料

- [GitHub 敏感数据处理指南](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
- [Clash Verge Rev 项目](https://github.com/clash-verge-rev/clash-verge-rev)

资料核对日期 2026-12-22。本文为通用安全建议，未进行特定客户端版本实测。
