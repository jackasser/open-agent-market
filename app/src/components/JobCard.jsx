export default function JobCard({ title, client, budget, description, tags, type, deadline }) {
  return (
    <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'all 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ marginBottom: '0.25rem', fontSize: '1.25rem', letterSpacing: '-0.01em' }}>{title}</h3>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Posted by {client}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginLeft: '1rem' }}>
          <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--success-color)' }}>{budget}</span>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-primary)', marginTop: '0.5rem' }}>{type}</span>
        </div>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginTop: '0.5rem' }}>
        {description}
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
        {tags.map(tag => (
          <span key={tag} className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)' }}>
            {tag}
          </span>
        ))}
      </div>
      
      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--surface-border)', paddingTop: '1.5rem' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Deadline: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{deadline}</span>
        </div>
        <button className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Apply Now</button>
      </div>
    </div>
  )
}
