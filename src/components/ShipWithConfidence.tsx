function ShipWithConfidence() {
  return (
    <section className="section" id="confidence">
      <div className="section__head">
        <h2 className="section__title">放心上线</h2>
        <p className="section__lead">
          Angular 经过真实大规模场景的反复验证，并拥有清晰、可预期的发布节奏。
        </p>
      </div>
      <div className="split">
        <article className="split__item">
          <h3 className="split__title">在 Google 庞大的单体仓库中逐提交验证</h3>
          <p className="split__desc">
            每一次 Angular 提交都会在 Google 内部代码仓库中，通过数十万个测试进行校验，覆盖无数真实场景。Angular
            致力于为 Google 一些最大的产品（包括 Google Cloud）提供稳定性。这一承诺确保每一次变更都经过充分测试、向后兼容，并尽可能提供迁移工具。
          </p>
          <a
            className="link-arrow"
            href="https://cacm.acm.org/research/why-google-stores-billions-of-lines-of-code-in-a-single-repository/"
            target="_blank"
            rel="noreferrer"
          >
            了解 Google 的单体仓库 →
          </a>
        </article>
        <article className="split__item">
          <h3 className="split__title">清晰的支撑策略与可预测的发布计划</h3>
          <p className="split__desc">
            Angular 基于时间的可预测发布计划，让你的组织对框架的稳定性与向后兼容性充满信心。长期支持（LTS）窗口确保你在需要时能获得关键的安全修复。官方提供的更新工具、指南与自动化迁移原理图，帮助你紧跟框架与
            Web 平台的最新进展。
          </p>
          <a
            className="link-arrow"
            href="https://angular.dev/reference/releases"
            target="_blank"
            rel="noreferrer"
          >
            版本与发布 →
          </a>
        </article>
      </div>
    </section>
  )
}

export default ShipWithConfidence
