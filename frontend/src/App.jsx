import React from 'react';
import './index.css';

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero bg-white">
        <div className="container">
          <div className="logo-container">
            <img src="/logo.png" alt="Claims Intelligence System Logo" />
          </div>
          <h1 className="headline">Smarter Decisions. <br/>Lower Claim Costs.</h1>
          <p className="subheadline">
            An intelligent decision and orchestration system designed to reduce property claim costs through earlier, smarter action.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray">
        <div className="container">
          <div className="content-block">
            <h2>What is CIS?</h2>
            <p>
              Claims Intelligence System (CIS) is an intelligent decision and orchestration platform for Property & Casualty claims that analyzes FNOL data from the insured, internal carrier and policy information, and external online data from the moment a loss is reported.
            </p>
            <p>
              CIS applies proprietary claim intelligence, decision logic, and automated orchestration methods to determine what needs to happen next and independently initiate the appropriate actions. It reduces or eliminates unnecessary IA (independent adjuster) assignments when no repairs are needed, or when repairs have already been completed and the insured has submitted sufficient estimates and photographs for the claim to be evaluated without a field inspection.
            </p>
            <p>
              CIS also uses its proprietary <strong>Coverage Probability Score™</strong> to independently initiate immediate mitigation on water and fire/water claims when established thresholds are met. Rather than simply flagging the claim, generating an alert, or recommending action for someone else to take, CIS automatically initiates the mitigation process through prescreened local contractors and notifies the insured by email within the first seconds of the claim, helping prevent further deterioration and contamination while reducing claim severity.
            </p>
            <p>
              <strong>The result:</strong> faster, smarter claim decisions, an estimated 2–2.5% reduction in claim costs, better outcomes, and a better customer experience.
            </p>
          </div>
        </div>
      </section>

      {/* Development Status Section */}
      <section className="bg-white">
        <div className="container">
          <div className="content-block">
            <h2>Current Development Status</h2>
            <p>
              CIS is currently in the pre-development stage, with the system architecture, core decision logic, workflows, data requirements, and principal cost-saving mechanisms defined.
            </p>
            <p>
              Key proprietary components and patentable decision points have been identified, including the Coverage Probability Score™ and automated claim-action orchestration. Intellectual property protection is currently being developed around these core mechanisms.
            </p>
            <p>
              The next stage is development of a functional prototype, followed by validation using real-world claims data and a carrier pilot to measure performance and quantify actual cost savings.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray contact-section">
        <div className="container">
          <h2>Get in Touch</h2>
          <div className="contact-info">
            <hr className="contact-divider" />
            <h3>Michael Priv</h3>
            <div className="title">Founder, Claims Intelligence System</div>
            <div className="subtitle">Construction & Property Claims Professional</div>
            
            <a href="mailto:michael@claimsintelligencesystem.com" className="contact-link">
              <svg viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              michael@claimsintelligencesystem.com
            </a>
            
            <a href="https://www.linkedin.com/in/michaelpriv/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <svg viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-1.85 0-2.58 1.15-2.58 1.15v-1H10v9.4h3.1v-4.9c0-1.11.89-2 2-2s2 .89 2 2v4.9h3.4zM6 8.56a1.56 1.56 0 1 0 0-3.12 1.56 1.56 0 0 0 0 3.12zm1.5 9.94V9h-3v9.5h3z"/>
              </svg>
              linkedin.com/in/michaelpriv
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
