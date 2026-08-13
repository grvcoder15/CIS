import React from 'react';
import './index.css';

export default function App() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ─────────────────────────────────────────
          HERO SECTION  –  light-blue background
      ───────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#d6e8f5',
          paddingTop: '64px',
          paddingBottom: '72px',
          textAlign: 'center',
        }}
      >
        {/* CIS Logo (kept from existing site) */}
        <div style={{ marginBottom: '32px' }}>
          <div
            style={{
              fontSize: '40px',
              fontWeight: '800',
              letterSpacing: '0.25em',
              color: '#1a3557',
              lineHeight: 1,
            }}
          >
            C I S
          </div>
          <div
            style={{
              fontSize: '10px',
              letterSpacing: '0.35em',
              color: '#5b82a0',
              textTransform: 'uppercase',
              marginTop: '6px',
              fontWeight: '500',
            }}
          >
            CLAIMS INTELLIGENCE SYSTEM
          </div>
          {/* thin divider line */}
          <div
            style={{
              width: '48px',
              height: '1px',
              backgroundColor: '#5b82a0',
              margin: '16px auto 0',
              opacity: 0.6,
            }}
          />
        </div>

        {/* Main Heading */}
        <h1
          style={{
            fontSize: 'clamp(34px, 5vw, 52px)',
            fontWeight: '800',
            color: '#1a3557',
            lineHeight: 1.15,
            marginBottom: '24px',
            maxWidth: '600px',
            margin: '0 auto 20px',
          }}
        >
          Smarter Decisions<br />
          Lower Claim Costs
        </h1>

        {/* Sub-heading */}
        <p
          style={{
            fontSize: '15px',
            color: '#4b6a82',
            maxWidth: '480px',
            margin: '0 auto',
            lineHeight: 1.65,
          }}
        >
          An intelligent decision and orchestration system designed to reduce property claim costs
          through earlier, smarter action
        </p>
      </section>

      {/* ─────────────────────────────────────────
          BODY COPY SECTION  –  white background
      ───────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#ffffff',
          padding: '72px 0',
        }}
      >
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            padding: '0 24px',
          }}
        >
          {/* Paragraph 1 */}
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#1f2937',
              marginBottom: '24px',
            }}
          >
            Claims Intelligence System (CIS) is an intelligent decision and orchestration platform for Property &amp; Casualty claims that
            analyzes FNOL data from the insured, internal carrier and policy information, and external online data from the moment a
            loss is reported.
          </p>

          {/* Paragraph 2 */}
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#1f2937',
              marginBottom: '24px',
            }}
          >
            CIS applies proprietary claim intelligence, decision logic, and automated orchestration methods to determine what needs
            to happen next and independently initiate the appropriate actions. It reduces or eliminates unnecessary IA assignments
            when no repairs are needed, or when repairs have already been completed and the insured has submitted sufficient
            estimates and photographs for the claim to be evaluated without a field inspection.
          </p>

          {/* Paragraph 3 */}
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#1f2937',
              marginBottom: '32px',
            }}
          >
            CIS also uses its proprietary Coverage Probability Score™ to independently initiate immediate mitigation on water and
            fire/water claims when established thresholds are met. Rather than simply flagging the claim, generating an alert, or
            recommending action for someone else to take, CIS automatically initiates the mitigation process through prescreened
            local contractors and notifies the insured by email within the first seconds of the claim, helping prevent further
            deterioration and contamination while reducing claim severity.
          </p>

          {/* Highlighted Blockquote */}
          <div
            style={{
              backgroundColor: '#d6e8f5',
              border: '1px solid #b5d0e8',
              borderRadius: '4px',
              padding: '24px 28px',
            }}
          >
            <p
              style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#1a3557',
                lineHeight: 1.7,
              }}
            >
              The result: faster, smarter claim decisions, an estimated 2–2.5% reduction in claim costs, better outcomes, and a
              better customer experience.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          CURRENT DEVELOPMENT STATUS  –  beige bg
      ───────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#f0ebe0',
          padding: '72px 0',
        }}
      >
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            padding: '0 24px',
          }}
        >
          <h2
            style={{
              fontSize: '22px',
              fontWeight: '800',
              color: '#1a3557',
              marginBottom: '20px',
            }}
          >
            Current Development Status
          </h2>

          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#1f2937',
              marginBottom: '20px',
            }}
          >
            CIS is currently in the pre-development stage, with the system architecture, core decision logic, workflows, data
            requirements, and principal cost-saving mechanisms defined.
          </p>

          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#1f2937',
              marginBottom: '20px',
            }}
          >
            Key proprietary components and patentable decision points have been identified, including the Coverage Probability
            Score™ and automated claim-action orchestration. Intellectual property protection is currently being developed around
            these core mechanisms.
          </p>

          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.8,
              color: '#1f2937',
            }}
          >
            The next stage is development of a functional prototype, followed by validation using real-world claims data and a carrier
            pilot to measure performance and quantify actual cost savings.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          CONTACT SECTION  –  white background
      ───────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: '#ffffff',
          padding: '72px 0 80px',
        }}
      >
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            padding: '0 24px',
          }}
        >
          <h2
            style={{
              fontSize: '22px',
              fontWeight: '800',
              color: '#1a3557',
              marginBottom: '20px',
            }}
          >
            Contact
          </h2>

          <p
            style={{
              fontSize: '14px',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '4px',
            }}
          >
            Michael Priv
          </p>
          <p
            style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '2px',
            }}
          >
            Founder, Claims Intelligence System
          </p>
          <p
            style={{
              fontSize: '14px',
              color: '#2563eb',
              marginBottom: '28px',
            }}
          >
            Construction &amp; Property Claims Professional
          </p>

          {/* Horizontal rule */}
          <hr
            style={{
              border: 'none',
              borderTop: '1px solid #d1d5db',
              marginBottom: '28px',
            }}
          />

          {/* Email row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '24px',
              marginBottom: '14px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#6b7280',
                fontWeight: '600',
                minWidth: '72px',
              }}
            >
              EMAIL
            </span>
            <a
              href="mailto:michael@claimsintelligencesystem.com"
              style={{
                fontSize: '14px',
                color: '#2563eb',
                textDecoration: 'none',
              }}
            >
              michael@claimsintelligencesystem.com
            </a>
          </div>

          {/* LinkedIn row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '24px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#6b7280',
                fontWeight: '600',
                minWidth: '72px',
              }}
            >
              LINKEDIN
            </span>
            <a
              href="https://www.linkedin.com/in/michaelpriv/"
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: '14px',
                color: '#2563eb',
                textDecoration: 'none',
              }}
            >
              https://www.linkedin.com/in/michaelpriv/
            </a>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          FOOTER  –  light-blue background
      ───────────────────────────────────────── */}
      <footer
        style={{
          backgroundColor: '#d6e8f5',
          padding: '24px 0',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontSize: '10px',
            letterSpacing: '0.35em',
            color: '#5b82a0',
            textTransform: 'uppercase',
            fontWeight: '500',
          }}
        >
          CLAIMS INTELLIGENCE SYSTEM
        </span>
      </footer>

    </div>
  );
}
