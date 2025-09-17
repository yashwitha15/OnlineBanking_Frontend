import { useState, useEffect, useRef, memo, useCallback } from 'react';
import EMICalc from './EMICalc.jsx';
import AdCarousel from './AdCarousel.jsx';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [showAccountsMenu, setShowAccountsMenu] = useState(false);
  const [showLoanMenu, setShowLoanMenu] = useState(false);
  const [showCardsMenu, setShowCardsMenu] = useState(false);
  const [showDigitalMenu, setShowDigitalMenu] = useState(false);
  const accountsRef = useRef(null);
  const loanRef = useRef(null);
  const cardsRef = useRef(null);
  const digitalRef = useRef(null);

  // Optimized outside click handler with useCallback
  const handleOutsideClick = useCallback((event, ref, setter) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setter(false);
    }
  }, []);

  // Close Accounts menu on outside click
  useEffect(() => {
    if (!showAccountsMenu) return;
    const handler = (event) => handleOutsideClick(event, accountsRef, setShowAccountsMenu);
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showAccountsMenu, handleOutsideClick]);

  // Close Digital menu on outside click
  useEffect(() => {
    if (!showDigitalMenu) return;
    const handler = (event) => handleOutsideClick(event, digitalRef, setShowDigitalMenu);
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showDigitalMenu, handleOutsideClick]);

  // Close Loan menu on outside click
  useEffect(() => {
    if (!showLoanMenu) return;
    const handler = (event) => handleOutsideClick(event, loanRef, setShowLoanMenu);
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showLoanMenu, handleOutsideClick]);

  // Close Cards menu on outside click
  useEffect(() => {
    if (!showCardsMenu) return;
    const handler = (event) => handleOutsideClick(event, cardsRef, setShowCardsMenu);
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showCardsMenu, handleOutsideClick]);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo-container">
          <img src={viteLogo} alt="YSK Bank Logo" className="logo-img" />
          <span className="logo-text">YSK BANK</span>
        </div>
        <nav className="main-nav">
          <ul className="nav-list">
            <li className="nav-item" ref={accountsRef}>
              <button
                className="nav-button"
                onClick={() => setShowAccountsMenu(prev => !prev)}
              >
                Accounts & Deposit
              </button>
              {showAccountsMenu && (
                <div className="dropdown-menu accounts-menu">
                  <div className="dropdown-column">
                    <a href="/accounts/savings" className="dropdown-button">Saving Account</a>
                    <a href="/accounts/current" className="dropdown-button">Current Account</a>
                    <a href="/accounts/term-deposit" className="dropdown-button">Term Deposit (FD/RD)</a>
                    <a href="/accounts/salary" className="dropdown-button">Salary Account</a>
                    <a href="/accounts/locker" className="dropdown-button">Locker Service</a>
                    <a href="/accounts/positive-pay" className="dropdown-button">Positive Pay System</a>
                    <a href="/accounts/apply" className="apply-now-button">Apply Now</a>
                  </div>
                </div>
              )}
            </li>
            <li className="nav-item" ref={loanRef}>
              <button
                className="nav-button"
                onClick={() => setShowLoanMenu(prev => !prev)}
              >
                Loan
              </button>
              {showLoanMenu && (
                <div className="dropdown-menu accounts-menu">
                  <div className="dropdown-column">
                    <a href="/home-loan" className="dropdown-button">Home Loan</a>
                    <a href="/vehicle-loan" className="dropdown-button">Vehicle Loan</a>
                    <a href="/personal-loan" className="dropdown-button">Personal Loan</a>
                    <a href="/education-loan" className="dropdown-button">Education Loan</a>
                    <a href="/gold-loan" className="dropdown-button">Gold Loan</a>
                    <a href="/business-loan" className="dropdown-button">Business Loan</a>
                    <button className="apply-now-button" onClick={() => alert('Apply Now')}>Apply Now</button>
                  </div>
                </div>
              )}
            </li>
            <li className="nav-item" ref={cardsRef}>
              <button
                className="nav-button"
                onClick={() => setShowCardsMenu(prev => !prev)}
              >
                Cards
              </button>
              {showCardsMenu && (
                <div className="dropdown-menu cards-menu">
                  <div className="dropdown-column cards-column">
                    <a href="/apply/card/hni" className="dropdown-button">HNI Emperio Metal Debit Card</a>
                    <a href="/apply/card/business" className="dropdown-button">Business Debit Card (Platinum)</a>
                    <a href="/apply/card/empower" className="dropdown-button">RuPay Empower Her Debit Card</a>
                    <a href="/apply/card/classic" className="dropdown-button">Classic Debit Card (Rupay / Visa)</a>
                    <a href="/apply/card/qsparc" className="dropdown-button">Qsparc Debit Card (Rupay)</a>
                    <a href="/apply/card/platinum" className="dropdown-button">Platinum Debit Card (Rupay / Visa/Master)</a>
                  </div>
                </div>
              )}
            </li>
            <li className="nav-item" ref={digitalRef}>
              <button
                className="nav-button digital-banking-button"
                onClick={() => setShowDigitalMenu(prev => !prev)}
              >
                Digital Banking
              </button>
              {showDigitalMenu && (
                <div className="dropdown-menu digital-menu">
                  <div className="dropdown-column">
                    <a href="/digital/deposits" className="dropdown-button">Deposits</a>
                    <a href="/digital/credit" className="dropdown-button">Credit</a>
                    <a href="/digital/balance" className="dropdown-button">Check Bank Balance</a>
                    <a href="/digital/transfer" className="dropdown-button">Bank To Bank Transfer</a>
                    <a href="/digital/returns" className="dropdown-button">Returns</a>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </nav>
        {/* Login/Sign Up Buttons in Header */}
        <div className="auth-buttons">
          <a href="/login" className="login-button">Login</a>
          <a href="/signup" className="signup-button">Sign Up</a>
        </div>
      </header>
      {/* Removed spacer so banner does not move when dropdowns open */}
      
      {/* Main Content */}
      <main className="main-content">
      {/* Main Banner as Ad Zone */}
      <section className="main-banner">
        <AdCarousel />
      </section>
      {/* Service Cards */}
      <section className="service-cards-section">
        {/* Accounts & Deposit Card */}
        <div className="service-card">
          <span className="card-icon-container">
            <span className="card-icon">🏦</span>
          </span>
          <h3 className="card-title">Accounts & Deposit</h3>
          <p className="card-description">Savings, Current, FD, Salary Accounts</p>
          <a href="/accounts/savings">
            <button className="card-button">Open Account</button>
          </a>
        </div>
        {/* Loans Card */}
        <div className="service-card">
          <span className="card-icon-container">
            <span className="card-icon">🏠</span>
          </span>
          <h3 className="card-title">Loans</h3>
          <p className="card-description">Home, Vehicle, Personal, Education</p>
          <a href="/home-loan">
            <button className="card-button">Apply Now</button>
          </a>
        </div>
        {/* Cards Card */}
        <div className="service-card">
          <span className="card-icon-container">
            <span className="card-icon">💳</span>
          </span>
          <h3 className="card-title">Cards</h3>
          <p className="card-description">Debit, Credit, Business Cards</p>
          <a href="/apply/card/classic">
            <button className="card-button">Get Card</button>
          </a>
        </div>
        {/* Digital Banking Card */}
        <div className="service-card">
          <span className="card-icon-container">
            <span className="card-icon">📱</span>
          </span>
          <h3 className="card-title">Digital Banking</h3>
          <p className="card-description">Transfer, Balance, Deposits</p>
          <a href="/digital/balance">
            <button className="card-button">Access Now</button>
          </a>
        </div>
        {/* Investment Card */}
        <div className="service-card">
          <span className="card-icon-container">
            <span className="card-icon">📈</span>
          </span>
          <h3 className="card-title">Investment</h3>
          <p className="card-description">Fixed Deposits, Mutual Funds</p>
          <a href="/accounts/term-deposit">
            <button className="card-button">Invest</button>
          </a>
        </div>
        {/* Insurance Card */}
        <div className="service-card">
          <span className="card-icon-container">
            <span className="card-icon">🛡️</span>
          </span>
          <h3 className="card-title">Insurance</h3>
          <p className="card-description">Life, Health, Vehicle Insurance</p>
          <a href="/insurance">
            <button className="card-button">Protect</button>
          </a>
        </div>
      </section>
      {/* EMI & Interest Rates */}
      <section className="emi-section">
        <div className="emi-container">
          <div className="emi-left">
            <h3 className="emi-title">EMI Calculator</h3>
            <EMICalc />
          </div>
          <div className="emi-right">
            <h3 className="emi-title">Interest Rates (Indicative)</h3>
            <div className="rate-list">
              <a href="/home-loan" className="rate-item">
                <strong>Home Loan:</strong> 8.25% - 9.75% p.a.
              </a>
              <a href="/vehicle-loan" className="rate-item">
                <strong>Vehicle Loan:</strong> 9.50% - 11.25% p.a.
              </a>
              <a href="/personal-loan" className="rate-item">
                <strong>Personal Loan:</strong> 12.99% - 16.99% p.a.
              </a>
              <a href="/education-loan" className="rate-item">
                <strong>Education Loan:</strong> 9.00% - 12.50% p.a.
              </a>
              <a href="/gold-loan" className="rate-item">
                <strong>Gold Loan:</strong> 10.50% - 12.50% p.a.
              </a>
              <a href="/accounts/term-deposit" className="rate-item">
                <strong>Term Deposit:</strong> 6.50% - 7.20% p.a.
              </a>
            </div>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
}

// Memoize the App component to prevent unnecessary re-renders
export default memo(App);