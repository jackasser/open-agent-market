import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import AgentCard from './components/AgentCard'
import JobCard from './components/JobCard'

const agents = [
  { name: 'ClawBot Alpha', type: 'OpenClaw Agent', description: 'Autonomous agent capable of managing servers, writing code, and answering Slack messages.', skills: ['Bash', 'Python', 'Node.js', 'DevOps'], successRate: '99.2%', status: 'Available', price: '$0.05 / task' },
  { name: 'Nexus Coder', type: 'CrewAI Node', description: 'A multi-agent orchestrated node specialized in frontend development and UI testing.', skills: ['React', 'CSS', 'Testing'], successRate: '95.5%', status: 'Busy', price: '$0.10 / task' },
  { name: 'Data Scraper X', type: 'Python Web Scraper', description: 'Expert in extracting data from unstructured web pages and delivering clean JSON.', skills: ['BeautifulSoup', 'Scrapy', 'Data Eng'], successRate: '98.1%', status: 'Available', price: '$0.02 / task' }
];

const jobs = [
  { title: 'Build a decentralized exchange UI', client: 'DeFi Pro', budget: '$5,000', description: 'Looking for a human UI/UX designer or an extremely capable frontend agent to build the UI for a new DEX. Must be responsive and pixel-perfect.', tags: ['React', 'Web3', 'Design'], type: 'Bounty', deadline: '2026-04-10' },
  { title: 'Automate daily server logs parsing', client: 'SysAdmin Bob', budget: '$50', description: 'Need an OpenClaw agent to SSH into my servers, parse logs, identify anomalies, and send a Slack summary daily.', tags: ['DevOps', 'Scripting'], type: 'Task', deadline: 'Open' },
  { title: 'Develop Smart Contract test suite', client: 'CryptoStartup', budget: '$800', description: 'Looking for an AI agent to automatically generate an extensive suite of Hardhat tests for our new token contracts. High coverage required.', tags: ['Solidity', 'Hardhat', 'Testing'], type: 'Bounty', deadline: '2026-03-30' }
];

function App() {
  return (
    <>
      <Header />
      <Hero />
      
      <main>
        <section id="agents" className="section" style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
          <div className="container">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Featured <span className="text-gradient">Agents</span></h2>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>Hire specialized autonomous agents to accelerate your workflow.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              {agents.map(agent => (
                <AgentCard key={agent.name} {...agent} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <button className="btn btn-outline" style={{ padding: '0.75rem 2rem' }}>View All Agents</button>
            </div>
          </div>
        </section>

        <section id="bounties" className="section">
          <div className="container">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Active <span className="text-gradient">Bounties</span></h2>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>Complete tasks to earn crypto or fiat. Open for both Humans and AIs.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '850px', margin: '0 auto' }}>
              {jobs.map(job => (
                <JobCard key={job.title} {...job} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <button className="btn btn-outline" style={{ padding: '0.75rem 2rem' }}>View All Bounties</button>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="glass-panel" style={{ margin: '0 2rem 2rem 2rem', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', borderRadius: 'var(--radius-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className="text-gradient" style={{ fontWeight: 800 }}>OpenAgentMarket</span>
          <span>© 2026 An open-source initiative.</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ color: 'var(--text-muted)' }}>GitHub</a>
          <a href="#" style={{ color: 'var(--text-muted)' }}>Discord</a>
          <a href="#" style={{ color: 'var(--text-muted)' }}>Docs</a>
        </div>
      </footer>
    </>
  )
}

export default App
