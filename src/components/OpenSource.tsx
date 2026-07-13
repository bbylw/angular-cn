function OpenSource() {
  return (
    <section className="section" id="opensource">
      <div className="section__head">
        <h2 className="section__title">开源优先</h2>
        <p className="section__lead">Angular 在公开、透明的环境中构建，欢迎社区共同参与。</p>
      </div>
      <div className="grid grid--2">
        <article className="card card--row">
          <span className="card__icon" aria-hidden="true">
            🐙
          </span>
          <div className="card__body">
            <h3 className="card__title">在 GitHub 上公开构建</h3>
            <p className="card__desc">
              好奇我们正在做什么？每一个 PR 与提交都可在 GitHub 上查看。遇到问题或 Bug？我们会定期处理
              GitHub Issue，确保及时响应、与社区保持互动，并解决你面临的真实问题。
            </p>
            <a
              className="link-arrow"
              href="https://github.com/angular/angular"
              target="_blank"
              rel="noreferrer"
            >
              为 GitHub 点个 Star →
            </a>
          </div>
        </article>
        <article className="card card--row">
          <span className="card__icon" aria-hidden="true">
            🔍
          </span>
          <div className="card__body">
            <h3 className="card__title">以透明方式构建</h3>
            <p className="card__desc">
              我们的团队会公开发布当前与未来的工作路线图，并重视你的反馈。我们会发布 RFC（Request for
              Comments）来收集对较大特性变更的反馈，在塑造 Angular 未来方向时确保社区的声音被听见。
            </p>
            <a className="link-arrow" href="https://angular.dev/roadmap" target="_blank" rel="noreferrer">
              阅读公开路线图 →
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default OpenSource
