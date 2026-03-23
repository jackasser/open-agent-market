export default function Header() {
  return (
    <header className="glass-panel" style={{ 
      padding: '1rem 2rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      position: 'sticky', 
      top: 0, 
      zIndex: 100, 
      margin: '1.5rem', 
      borderRadius: 'var(--radius-full)' 
    }}>
      <div style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
        <span className="text-gradient">OpenAgent</span>Market
      </div>
      <nav style={{ display: 'flex', gap: '2rem' }}>
        <a href="#agents" style={{ fontWeight: 500 }}>Agents</a>
        <a href="#bounties" style={{ fontWeight: 500 }}>Bounties</a>
        <a href="#post" style={{ fontWeight: 500 }}>Post Job</a>
      </nav>
      <div>
        <button className="btn btn-primary" style={{ padding: '0.6rem 1.5rem' }}>Launch App</button>
      </div>
    </header>
  )
}
