interface FooterLink {
  label: string
  href: string
}

const socialMedia: FooterLink[] = [
  { label: '博客', href: 'https://blog.angular.dev/' },
  { label: 'X（原 Twitter）', href: 'https://x.com/angular' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/angular.dev' },
  { label: 'YouTube', href: 'https://www.youtube.com/angular' },
  { label: 'Discord', href: 'https://discord.gg/angular' },
  { label: 'GitHub', href: 'https://github.com/angular/angular' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/questions/tagged/angular' },
]

const community: FooterLink[] = [
  { label: '贡献代码', href: 'https://github.com/angular/angular/blob/main/CONTRIBUTING.md' },
  {
    label: '行为准则',
    href: 'https://github.com/angular/code-of-conduct/blob/main/CODE_OF_CONDUCT.md',
  },
  { label: '报告问题', href: 'https://github.com/angular/angular/issues' },
  {
    label: "Google's DevLibrary",
    href: 'https://devlibrary.withgoogle.com/products/angular?sort=updated',
  },
  {
    label: 'Angular GDEs',
    href: 'https://developers.google.com/community/experts/directory?specialization=angular',
  },
]

const resources: FooterLink[] = [
  { label: '新闻资料包', href: 'https://angular.dev/press-kit' },
  { label: '路线图', href: 'https://angular.dev/roadmap' },
]

const translations: FooterLink[] = [
  { label: 'Azərbaycanca', href: 'https://angular.az/' },
  { label: 'Español', href: 'https://docs.angular.lat/' },
  { label: 'Français', href: 'https://docs.angulardevs.fr/' },
  { label: 'Oʻzbekcha', href: 'https://ilyoskhuja.github.io/angular-uz/' },
  { label: 'Türkçe', href: 'https://angular-docs.tr/' },
  { label: 'Русский', href: 'https://angular-docs.ru/' },
  { label: '한국어', href: 'https://angular.kr/' },
  { label: '日本語版', href: 'https://angular.jp/' },
  { label: '简体中文版', href: 'https://angular.cn/' },
  { label: '正體中文版', href: 'https://dev.angular.tw/' },
]

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <svg className="footer__logo" viewBox="0 0 250 250" width="40" height="40" aria-hidden="true">
            <path fill="currentColor" d="M125 30L31.9 63.2l14.2 123.1L125 230l78.9-43.7 14.2-123.1z" />
            <path
              fill="#fff"
              d="M125 52.1L50.9 170.6h19.3l12.6-22.3h63.7l12.6 22.3h19.3L125 52.1zm0 32.9l20.4 36.3H104.6l20.4-36.3z"
            />
          </svg>
          <span>Angular 概览</span>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4 className="footer__col-title">社交媒体</h4>
            <ul>
              {socialMedia.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">社区</h4>
            <ul>
              {community.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">资源</h4>
            <ul>
              {resources.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col footer__col--translations">
            <h4 className="footer__col-title">社区翻译版本</h4>
            <ul>
              {translations.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer__note">
          本页面内容翻译自{' '}
          <a href="https://angular.dev/overview" target="_blank" rel="noreferrer">
            angular.dev/overview
          </a>
          ，仅供学习参考。Angular 及其相关商标归 Google 所有。
        </p>

        <p className="footer__copy">
          Super-powered by Google ©2010–{year}. 代码基于{' '}
          <a href="https://angular.dev/license" target="_blank" rel="noreferrer">
            MIT 风格许可证
          </a>{' '}
          授权，文档基于{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>{' '}
          授权。由 Angular 在 v22.3.4 构建（sha-91ccfbe）。
        </p>
      </div>
    </footer>
  )
}

export default Footer
