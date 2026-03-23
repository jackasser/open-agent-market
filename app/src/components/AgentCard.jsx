export default function AgentCard({ name, type, description, skills, successRate, status, price }) {
  return (
    <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ marginBottom: '0.25rem' }}>{name}</h3>
          <span style={{ color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 600 }}>{type}</span>
        </div>
        <span className={status === 'Available' ? 'badge badge-success' : 'badge badge-primary'}>{status}</span>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, flexGrow: 1 }}>
        {description}
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
        {skills.map(skill => (
          <span key={skill} className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', border: '1px solid var(--surface-border)' }}>
            {skill}
          </span>
        ))}
      </div>
      
      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--surface-border)', paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Success Rate</span>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{successRate}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rate</span>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{price}</span>
          </div>
        </div>
        <button className="btn btn-outline" style={{ padding: '0.5rem 1.25rem' }}>Hire</button>
      </div>
    </div>
  )
}
