interface CommunityItem {
  title: string
  desc: string
  link: string
  icon: string
}

const communityItems: CommunityItem[] = [
  {
    title: '课程、博客与资源',
    desc: '我们的社区由才华横溢的开发者、作者、讲师、播客主等组成。Google for Developers 资源库只是面向新旧开发者的优质资源中的一小部分。',
    link: 'https://devlibrary.withgoogle.com/products/angular?sort=added',
    icon: '📚',
  },
  {
    title: '开源',
    desc: '我们感谢那些让 Angular 变得更好的开源贡献者。从修正文档中的错别字，到添加重大特性，我们鼓励任何感兴趣的人都从 GitHub 上开始参与。',
    link: 'https://github.com/angular/angular/blob/main/CONTRIBUTING.md',
    icon: '🤝',
  },
  {
    title: '社区伙伴',
    desc: '我们的团队与个人、教育者与企业在合作，确保持续为开发者提供支持。Angular Google Developer Experts（GDEs）代表全球各地的社区领袖，他们讲授、组织活动，并用 Angular 进行开发。企业级合作则确保 Angular 能良好地服务于科技行业领导者。',
    link: 'https://developers.google.com/community/experts/directory?specialization=angular',
    icon: '🌟',
  },
]

function Community() {
  return (
    <section className="section section--alt" id="community">
      <div className="section__head">
        <h2 className="section__title">活跃的社区</h2>
        <p className="section__lead">在开发者、贡献者与合作伙伴的共同推动下，Angular 持续向前。</p>
      </div>

      <div className="grid grid--3">
        {communityItems.map((c) => (
          <a className="card" key={c.title} href={c.link} target="_blank" rel="noreferrer">
            <span className="card__icon" aria-hidden="true">
              {c.icon}
            </span>
            <h3 className="card__title">{c.title}</h3>
            <p className="card__desc">{c.desc}</p>
            <span className="card__link">了解更多 →</span>
          </a>
        ))}
      </div>

      <div className="partners">
        <h3 className="partners__title">与 Google 其他技术携手合作</h3>
        <p className="partners__desc">
          Angular 与 Google 的其他技术与团队紧密合作，共同改进 Web。我们与 Chrome 的 Aurora
          团队持续合作，探索全 Web 范围内的用户体验改进，开发了如 <code>NgOptimizedImage</code>{' '}
          等内建性能优化，以及对 Angular Core Web Vitals 的提升。
        </p>
        <p className="partners__desc">
          我们也在与{' '}
          <a href="https://firebase.google.com/" target="_blank" rel="noreferrer">Firebase</a>、{' '}
          <a href="https://www.tensorflow.org/" target="_blank" rel="noreferrer">TensorFlow</a>、{' '}
          <a href="https://flutter.dev/" target="_blank" rel="noreferrer">Flutter</a>、{' '}
          <a href="https://m3.material.io/" target="_blank" rel="noreferrer">Material Design</a> 以及{' '}
          <a href="https://cloud.google.com/" target="_blank" rel="noreferrer">Google Cloud</a>{' '}
          协作，确保在整个开发工作流中提供有意义的集成。
        </p>
        <p className="partners__cta">加入这股浪潮吧！</p>
      </div>

      <section className="momentum">
        <h3 className="momentum__title">加入这股浪潮！</h3>
        <div className="momentum__links">
          <a className="momentum__link" href="https://angular.dev/roadmap" target="_blank" rel="noreferrer">
            阅读 Angular 路线图
          </a>
          <a className="momentum__link" href="https://angular.dev/playground" target="_blank" rel="noreferrer">
            试用 Playground
          </a>
          <a className="momentum__link" href="https://angular.dev/tutorials" target="_blank" rel="noreferrer">
            通过教程学习
          </a>
          <a
            className="momentum__link"
            href="https://youtube.com/playlist?list=PL1w1q3fL4pmj9k1FrJ3Pe91EPub2_h4jF"
            target="_blank"
            rel="noreferrer"
          >
            观看 YouTube 课程
          </a>
          <a className="momentum__link" href="https://angular.dev/api" target="_blank" rel="noreferrer">
            查阅 API 参考
          </a>
        </div>
      </section>
    </section>
  )
}

export default Community
