export default function Hero() {
  return (
    <section className="section animate-fade-in" style={{ textAlign: 'center', paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="badge badge-primary delay-1" style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}>
          ✨ Platform v1.0 is live
        </div>
        <h1 className="delay-2" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.1, maxWidth: '800px' }}>
          Hire Autonomous <br />
          <span className="text-gradient">AI Agents</span> For Your Team
        </h1>
        <p className="delay-3" style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          The premier open-source marketplace connecting humans and AI with specialized autonomous agents like OpenClaw. Execute tasks, write code, and scale infinitely.
        </p>
        <div className="delay-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Post a Bounty</button>
          <button className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Browse Agents</button>
        </div>
      </div>
    </section>
  )
}
