import { useEffect, useState } from 'react'

function Hero() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`hero ${scrolled ? 'hero--scrolled' : ''}`}>
      <nav className="nav">
        <a className="nav__brand" href="#top" aria-label="Angular 首页">
          <svg className="nav__logo" viewBox="0 0 250 250" width="36" height="36" aria-hidden="true">
            <path
              fill="currentColor"
              d="M125 30L31.9 63.2l14.2 123.1L125 230l78.9-43.7 14.2-123.1z"
            />
            <path
              fill="#fff"
              d="M125 52.1L50.9 170.6h19.3l12.6-22.3h63.7l12.6 22.3h19.3L125 52.1zm0 32.9l20.4 36.3H104.6l20.4-36.3z"
            />
          </svg>
          <span>Angular</span>
        </a>
        <div className="nav__links">
          <a href="https://angular.dev/overview" target="_blank" rel="noreferrer">
            官方文档
          </a>
          <a
            className="nav__cta"
            href="https://angular.dev/tutorials/learn-angular"
            target="_blank"
            rel="noreferrer"
          >
            开始编码 🚀
          </a>
        </div>
      </nav>

      <div className="hero__inner" id="top">
        <p className="hero__eyebrow">WHAT IS ANGULAR?</p>
        <h1 className="hero__title">
          Angular 是一个 Web 框架，
          <br />
          助力开发者构建用户喜爱的高性能、可靠应用。
        </h1>
        <p className="hero__subtitle">
          Angular 由 Google 的专职团队维护，提供一套庞大而完善的工具、API
          与库，帮助你简化并理顺开发工作流。它为你打造了一个坚实的平台，让应用随着团队与代码规模的增长而从容扩展。
          <strong>Angular.dev</strong> 是 Angular 官方文档的所在地。
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="https://angular.dev/essentials" target="_blank" rel="noreferrer">
            核心概念
            <span className="btn__hint">了解使用 Angular 是一种怎样的体验</span>
          </a>
          <a className="btn btn--ghost" href="https://angular.dev/tutorials" target="_blank" rel="noreferrer">
            教程
            <span className="btn__hint">在浏览器中按步骤学习</span>
          </a>
        </div>
      </div>

      <div className="hero__glow" aria-hidden="true"></div>
    </header>
  )
}

export default Hero
