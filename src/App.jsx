import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [showAccountsMenu, setShowAccountsMenu] = useState(false);
  const [showLoanMenu, setShowLoanMenu] = useState(false);
  const [showCardsMenu, setShowCardsMenu] = useState(false);
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f5f6fa', minHeight: '100vh', minWidth: '100vw', width: '100vw', height: '100vh', boxSizing: 'border-box' }}>
      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e3e3e3', padding: '16px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginRight: 32 }}>
          <img src={viteLogo} alt="Bharat Bank Logo" style={{ height: 40, marginRight: 12 }} />
          <span style={{ fontSize: 24, fontWeight: 700, color: '#d32f2f', letterSpacing: 1 }}>Bharat Bank</span>
        </div>
        <nav style={{ marginLeft: 32 }}>
          <ul style={{ display: 'flex', gap: '12px', listStyle: 'none', margin: 0, padding: 0, justifyContent: 'center', alignItems: 'center' }}>
            <li style={{ position: 'relative' }}>
              <button
                style={{ background: '#1976d2', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 18, padding: '6px 14px', fontSize: 15, cursor: 'pointer', minWidth: 120 }}
                onMouseEnter={() => setShowAccountsMenu(true)}
                onMouseLeave={() => setTimeout(() => setShowAccountsMenu(false), 300)}
                onFocus={() => setShowAccountsMenu(true)}
              >
                Accounts & Deposit
              </button>
              {showAccountsMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: 56,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#e3f2fd',
                    borderRadius: 16,
                    boxShadow: '0 2px 16px #bdbdbd',
                    padding: '24px 32px',
                    minWidth: 400,
                    maxWidth: '90vw',
                    zIndex: 10,
                    display: 'flex',
                    gap: '32px',
                    overflowX: 'auto',
                  }}
                  onMouseEnter={() => setShowAccountsMenu(true)}
                  onMouseLeave={() => setShowAccountsMenu(false)}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Saving Account</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Current Account</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Term Deposit</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Salary Account</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Locker Service</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Positive Pay System</a>
                    <button style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 24, padding: '8px 20px', fontWeight: 600, marginTop: 8, cursor: 'pointer' }}>Apply Now</button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Sb High Networth Customers (SBHNI)</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Special Sb Schemes Variant - I (Sb Premium) SBPRE</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>SBHNI Prime</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Union Digital Savings Account</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Union Muskaan (SBMUS)</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Savings Bank Account For Pensioners (SBPEN)</div>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8, alignSelf: 'flex-end' }}>View All Products</a>
                  </div>
                </div>
              )}
            </li>
            <li style={{ position: 'relative' }}>
              <button
                style={{ background: '#1976d2', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 18, padding: '6px 14px', fontSize: 15, cursor: 'pointer', minWidth: 120 }}
                onMouseEnter={() => setShowLoanMenu(true)}
                onMouseLeave={() => setTimeout(() => setShowLoanMenu(false), 300)}
                onFocus={() => setShowLoanMenu(true)}
              >
                Loan
              </button>
              {showLoanMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: 56,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#e3f2fd',
                    borderRadius: 16,
                    boxShadow: '0 2px 16px #bdbdbd',
                    padding: '24px 32px',
                    minWidth: 700,
                    maxWidth: '90vw',
                    zIndex: 10,
                    display: 'flex',
                    gap: '32px',
                    overflowX: 'auto',
                  }}
                  onMouseEnter={() => setShowLoanMenu(true)}
                  onMouseLeave={() => setShowLoanMenu(false)}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 180 }}>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Retail Loan</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>MSME Loan</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Agri Business</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Gold Loan</a>
                    <button style={{ background: 'linear-gradient(90deg,#1976d2 60%,#d32f2f 100%)', color: '#fff', border: 'none', borderRadius: 24, padding: '8px 20px', fontWeight: 600, marginTop: 8, cursor: 'pointer' }}>Apply Now</button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 220 }}>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 700, color: '#1976d2', marginBottom: 8 }}>Home Loan</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Union Green Home</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Union Home</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Union Awas</div>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8 }}>More &gt;</a>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 220 }}>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 700, color: '#1976d2', marginBottom: 8 }}>Union Vehicle</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Union Vehicle</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Union Green Vehicle Loan</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Vehicle Loan Documents required</div>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8 }}>More &gt;</a>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 220 }}>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 700, color: '#1976d2', marginBottom: 8 }}>Education Loan</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>UNION EDUCATION SCHEME - PRADHAN MANTRI VIDYALAXMI (PM-Vidyalaxmi) SCHEME</div>
                    <div style={{ color: '#333', fontWeight: 500 }}>Special Union Education Loan Schemes for Premier Institute Abroad Studies</div>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8 }}>More &gt;</a>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minWidth: 120 }}>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8, alignSelf: 'flex-end' }}>View All List</a>
                  </div>
                </div>
              )}
            </li>
            <li style={{ position: 'relative' }}>
              <button
                style={{ background: '#1976d2', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 18, padding: '6px 14px', fontSize: 15, cursor: 'pointer', minWidth: 120 }}
                onMouseEnter={() => setShowCardsMenu(true)}
                onMouseLeave={() => setTimeout(() => setShowCardsMenu(false), 300)}
                onFocus={() => setShowCardsMenu(true)}
              >
                Cards
              </button>
              {showCardsMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: 56,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#e3f2fd',
                    borderRadius: 16,
                    boxShadow: '0 2px 16px #bdbdbd',
                    padding: '24px 32px',
                    minWidth: 700,
                    maxWidth: '90vw',
                    zIndex: 10,
                    display: 'flex',
                    gap: '32px',
                    overflowX: 'auto',
                  }}
                  onMouseEnter={() => setShowCardsMenu(true)}
                  onMouseLeave={() => setShowCardsMenu(false)}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 180 }}>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Debit Cards</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Credit Cards</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Gift Cards</a>
                    <a href="#" style={{ color: '#1976d2', fontWeight: 600, textDecoration: 'none' }}>Rewards and offers</a>
                    <button style={{ background: 'linear-gradient(90deg,#1976d2 60%,#d32f2f 100%)', color: '#fff', border: 'none', borderRadius: 24, padding: '8px 20px', fontWeight: 600, marginTop: 8, cursor: 'pointer' }}>Apply Now</button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 220 }}>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>HNI Emperio Metal Debit Card</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>RuPay Empower Her Debit Card</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Qsparc Debit Card (Rupay)</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 220 }}>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Business Debit Card (Platinum)</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Classic Debit Card (Rupay / Visa)</div>
                    <div style={{ background: '#fff', borderRadius: 8, padding: '12px 16px', fontWeight: 500, color: '#1976d2' }}>Platinum Debit Card (Rupay / Visa/Master)</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minWidth: 120 }}>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8, alignSelf: 'flex-end' }}>View All Products</a>
                    <a href="#" style={{ color: '#d32f2f', fontWeight: 600, textDecoration: 'none', marginTop: 8, alignSelf: 'flex-end' }}>View All List</a>
                  </div>
                </div>
              )}
            </li>
            {/* Removed duplicate Cards link */}
            <li><a href="#" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 600, borderRadius: 18, padding: '6px 14px', fontSize: 15, minWidth: 120, background: '#fff' }}>Digital Banking</a></li>
            <li><a href="#" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 600, borderRadius: 18, padding: '6px 14px', fontSize: 15, minWidth: 120, background: '#fff' }}>Invest & Insure</a></li>
          </ul>
        </nav>
      </header>
      {/* Main Banner */}
      <section style={{ background: 'linear-gradient(90deg, #ff9800 60%, #fff 100%)', padding: '40px 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Pradhan Mantri Jan-Dhan Yojana</h2>
        <p style={{ fontSize: 22, color: '#fff', marginBottom: 8 }}>
          ₹26,00,00,00,000 deposited into Jan-Dhan accounts of the poor
        </p>
        <p style={{ fontSize: 16, color: '#fff', marginBottom: 0 }}>
          56+ crore accounts opened | 56% in the name of women | 2 out of every 3 accounts in rural/semi-urban areas
        </p>
      </section>
      {/* Service Cards */}
      <section style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: 40 }}>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', padding: 24, width: 200, textAlign: 'center' }}>
          <h3 style={{ color: '#1976d2', fontWeight: 700 }}>Accounts & Deposit</h3>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', padding: 24, width: 200, textAlign: 'center' }}>
          <h3 style={{ color: '#1976d2', fontWeight: 700 }}>Retail Loan</h3>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', padding: 24, width: 200, textAlign: 'center' }}>
          <h3 style={{ color: '#1976d2', fontWeight: 700 }}>MSME Loan</h3>
        </div>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', padding: 24, width: 200, textAlign: 'center' }}>
          <h3 style={{ color: '#1976d2', fontWeight: 700 }}>Gold Loan</h3>
        </div>
      </section>
      {/* Login/Sign Up Buttons - Top Right */}
      <div style={{ position: 'absolute', top: 16, right: 40, display: 'flex', gap: '10px', zIndex: 100, alignItems: 'center' }}>
        <a href="/login" style={{ textDecoration: 'none' }}>
          <button style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 18, padding: '6px 20px', fontWeight: 600, fontSize: 16, cursor: 'pointer', height: 40, display: 'flex', alignItems: 'center' }}>Login</button>
        </a>
        <a href="/signup" style={{ textDecoration: 'none' }}>
          <button style={{ background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 18, padding: '6px 20px', fontWeight: 600, fontSize: 16, cursor: 'pointer', height: 40, display: 'flex', alignItems: 'center' }}>Sign Up</button>
        </a>
      </div>
    </div>
  )
}

export default App
