interface Tool {
  title: string
  desc: string
  link: string
  icon: string
}

const tools: Tool[] = [
  {
    title: 'CLI',
    desc: 'Angular CLI 让你在一分钟内启动项目，并随项目成长提供所需的全部命令，直至部署到生产环境。',
    link: 'https://angular.dev/tools/cli',
    icon: '⌨️',
  },
  {
    title: 'DevTools',
    desc: 'Angular DevTools 内置于浏览器开发者工具中，帮助你调试并分析应用，包含组件树检查器、依赖注入树视图，以及自定义性能火焰图。',
    link: 'https://angular.dev/tools/devtools',
    icon: '🛠️',
  },
  {
    title: 'ng update',
    desc: "Angular CLI 的 ng update 会自动执行代码转换，处理常见的破坏性变更，大幅简化主版本升级。保持最新能让你的应用尽可能快且安全。",
    link: 'https://angular.dev/update',
    icon: '🔄',
  },
  {
    title: '语言服务',
    desc: 'Angular 的 IDE 语言服务提供代码补全、导航、重构以及在你常用编辑器中的实时诊断。',
    link: 'https://angular.dev/tools/language-service',
    icon: '🔤',
  },
]

function FasterDevelopment() {
  return (
    <section className="section section--alt" id="faster">
      <div className="section__head">
        <h2 className="section__title">比以往更快地开发应用</h2>
        <p className="section__lead">
          从脚手架到调试，再到升级，Angular 的工具链让日常工作流更加顺畅。
        </p>
      </div>
      <div className="grid grid--2">
        {tools.map((t) => (
          <a className="card card--row" key={t.title} href={t.link} target="_blank" rel="noreferrer">
            <span className="card__icon" aria-hidden="true">
              {t.icon}
            </span>
            <div className="card__body">
              <h3 className="card__title">{t.title}</h3>
              <p className="card__desc">{t.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default FasterDevelopment
