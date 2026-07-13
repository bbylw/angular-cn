interface Feature {
  title: string
  desc: string
  link: string
  icon: string
}

const features: Feature[] = [
  {
    title: '组件',
    desc: 'Angular 的组件机制让你可以轻松将代码拆分为封装良好的独立部分。',
    link: 'https://angular.dev/essentials/components',
    icon: '🧩',
  },
  {
    title: 'Angular Signals',
    desc: '细粒度的响应式模型，结合编译期优化，简化开发，并默认帮助你构建更快的应用。',
    link: 'https://angular.dev/essentials/signals',
    icon: '⚡',
  },
  {
    title: '服务端渲染',
    desc: 'Angular 同时支持服务端渲染（SSR）与静态站点生成（SSG），并提供完整的 DOM 水合（Hydration）。',
    link: 'https://angular.dev/guide/ssr',
    icon: '🖥️',
  },
  {
    title: '依赖注入',
    desc: '在整个应用中轻松实现代码的跨组件共享。',
    link: 'https://angular.dev/essentials/dependency-injection',
    icon: '💉',
  },
  {
    title: 'Angular 路由',
    desc: '提供功能丰富的导航工具集，包括路由守卫、数据解析、懒加载等更多能力。',
    link: 'https://angular.dev/guide/routing',
    icon: '🧭',
  },
  {
    title: 'Angular 表单',
    desc: '提供标准化的表单参与与校验体系。',
    link: 'https://angular.dev/guide/forms',
    icon: '📝',
  },
]

function Features() {
  return (
    <section className="section" id="features">
      <div className="section__head">
        <h2 className="section__title">驱动你开发的特性</h2>
        <p className="section__lead">
          Angular 将现代 Web 开发所需的方方面面，整合进一个内聚、一致的框架之中。
        </p>
      </div>
      <div className="grid grid--3">
        {features.map((f) => (
          <a className="card" key={f.title} href={f.link} target="_blank" rel="noreferrer">
            <span className="card__icon" aria-hidden="true">
              {f.icon}
            </span>
            <h3 className="card__title">{f.title}</h3>
            <p className="card__desc">{f.desc}</p>
            <span className="card__link">了解更多 →</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Features
