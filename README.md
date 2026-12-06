# RustMesh 官网

用 Rust 生态的静态站点生成器 [Zola](https://www.getzola.org/) 构建的多语言营销网站，通过 GitHub Actions 自动部署到 GitHub Pages。

- 英文：`/`
- 中文：`/zh/`
- 越南语：`/vi/`
- 印尼语：`/id/`
- 阿拉伯语：`/ar/`

浏览器语言会打开对应版本。访客在页头手动选过语言之后，以后都用他选的语言。搜索引擎爬虫不会被跳转。

## 项目结构

```
config.toml              技术配置：域名、语言、WhatsApp 号码、Google Ads / GA4 ID
data/
  en/ zh/ vi/ id/ ar/    各语言内容（每个页面区块一个文件，结构相同）
  languages.toml         语言开关上的名称、文字方向和 hreflang
    site.toml            导航、首屏、统计数字、承诺、联系表单、页脚
    cases.toml           案例
    testimonials.toml    客户评价
    pricing.toml         价格套餐
    services.toml / why.toml / stack.toml / architecture.toml / process.toml / faq.toml
content/                 Markdown 页面（首页占位、隐私政策）
templates/
  base.html              公共布局（head、SEO、页头、页脚、WhatsApp 悬浮按钮）
  index.html             首页：按 AIDA 营销漏斗排列各区块
  partials/              每个区块一个模板
static/
  css/main.css           设计系统（颜色、字体等变量在文件顶部）
  js/                    交互：WhatsApp 链接、需求表单、统计埋点、导航、滚动动画
  img/cases/             案例截图（1200×750 JPG）
.github/workflows/       自动构建与部署
```

分层原则：**内容**（`data/`）、**展示**（`templates/` + `css/`）、**行为**（`js/`）、**配置**（`config.toml`）互不混杂。改文案只动 `data/`，改样式只动 `main.css`。

## 常见修改

| 想改什么 | 改哪里 |
| --- | --- |
| WhatsApp 号码 | `config.toml` → `whatsapp_phone` / `whatsapp_display` |
| 开启 Google Ads 转化追踪 | `config.toml` → `google_ads_id`、`conversion_label_*` |
| 新增案例 | `data/en/cases.toml` 和 `data/zh/cases.toml` 各加一个 `[[items]]`，截图放进 `static/img/cases/` |
| 价格 | `data/*/pricing.toml` |
| 主题色 | `static/css/main.css` 顶部 `--accent` |

## 本地预览

```powershell
winget install getzola.zola   # 首次安装
zola serve                    # 打开 http://127.0.0.1:1111
```

## 部署

1. GitHub 仓库 → Settings → Pages → Build and deployment → Source 选 **GitHub Actions**（只需设置一次）。
2. 推送到 `main` 分支后会自动构建和发布。
3. 绑定自定义域名后，无需修改 `config.toml`：工作流会自动使用 Pages 的实际地址。

## 注意

数据文件必须保存为 **UTF-8（无 BOM）** 编码，否则 Zola 会报 `stream did not contain valid UTF-8`。
