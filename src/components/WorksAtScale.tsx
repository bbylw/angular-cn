interface ScaleItem {
  title: string
  desc: string
  link: string
  icon: string
}

const scaleItems: ScaleItem[] = [
  {
    title: '国际化支持，触达全球用户',
    desc: 'Angular 的国际化特性可处理消息翻译与格式化，包括对 Unicode 标准 ICU 语法的支持。',
    link: 'https://angular.dev/guide/i18n',
    icon: '🌐',
  },
  {
    title: '默认安全，保护你的用户',
    desc: 'Angular 与 Google 世界级的 security 工程师协作，致力于让开发在默认情况下就足够安全。内建的安全特性（包括 HTML 净化与受信任类型支持）帮助用户免受跨站脚本、跨站请求伪造等常见漏洞的威胁。',
    link: 'https://angular.dev/best-practices/security',
    icon: '🛡️',
  },
  {
    title: '借助 Vite 与 esbuild，让大型团队保持高效',
    desc: 'Angular CLI 包含基于 Vite 与 esbuild 的快速、现代化构建流水线。据开发者反馈，数十万行代码的项目也能在一分钟内完成构建。',
    link: 'https://angular.dev/tools/cli/build-system-migration',
    icon: '⚡',
  },
]

function WorksAtScale() {
  return (
    <section className="section section--alt" id="scale">
      <div className="section__head">
        <h2 className="section__title">在任何规模下都能胜任</h2>
        <p className="section__lead">
          从国际化到安全性，再到大型代码库的高效构建，Angular 为规模化而设计。
        </p>
      </div>

      <div className="grid grid--3">
        {scaleItems.map((s) => (
          <a className="card" key={s.title} href={s.link} target="_blank" rel="noreferrer">
            <span className="card__icon" aria-hidden="true">
              {s.icon}
            </span>
            <h3 className="card__title">{s.title}</h3>
            <p className="card__desc">{s.desc}</p>
            <span className="card__link">了解更多 →</span>
          </a>
        ))}
      </div>

      <div className="callout">
        <h3 className="callout__title">已在 Google 一些最大的 Web 应用中得到验证</h3>
        <p className="callout__desc">
          从 <a href="https://fonts.google.com/" target="_blank" rel="noreferrer">Google Fonts</a> 到{' '}
          <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer">
            Google Cloud
          </a>
          ，众多大型 Google 产品都构建在 Angular 架构之上，并持续推动新特性的开发，进一步提升了 Angular 的可扩展性。
        </p>
      </div>
    </section>
  )
}

export default WorksAtScale
