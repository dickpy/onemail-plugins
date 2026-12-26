# onemail plugins

onemail 插件市场的数据源仓库。应用会从本仓库的 `main` 分支自动同步插件目录。

## 目录结构

```
market.json              插件目录（市场里展示的全部插件）
plugins/<id>/plugin.json 插件清单
plugins/<id>/index.html  插件页面入口
```

## 提交新插件

1. 在 `plugins/<id>/` 下放置 `plugin.json` 和 `index.html`（可带其他静态资源）。
2. 在 `market.json` 的 `plugins` 数组里追加一条记录，`id` 与目录名一致。
3. 提交 PR，合并到 `main` 后，onemail 会在下次同步时自动拉取。

### plugin.json

```json
{
  "id": "my-plugin",
  "name": "插件名称",
  "nameEn": "Plugin name",
  "desc": "一句话介绍",
  "descEn": "One-line description",
  "author": "作者",
  "authorEn": "Author",
  "version": "1.0.0",
  "entry": "index.html",
  "permissions": ["mail.read", "storage", "ui"]
}
```

### 可用权限

- `mail.read`：搜索、读取邮件和附件（`onemail.mail.search / list / read`）
- `storage`：插件自己的本地存储（`onemail.storage.get / set / remove`）
- `ui`：通知与打开邮件（`onemail.ui.notify / openMail`）

### 宿主 SDK

插件页面会自动获得全局对象 `window.onemail`：

```js
const mails = await window.onemail.mail.search('发票', { limit: 30 })
await window.onemail.storage.set('lastScan', Date.now())
await window.onemail.ui.notify('扫描完成')
await window.onemail.ui.openMail(mails[0].id)
```

插件页面运行在沙箱 iframe 中，不能访问文件系统，也不能直接联网。
