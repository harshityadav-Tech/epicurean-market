import React, { useState, useEffect } from 'react';
import { QrCode, Smartphone, CreditCard, Landmark, CheckCircle, Loader2, Sparkles } from 'lucide-react';

export default function IndianPayment({ grandTotal, onPaymentSuccess }) {
  const [method, setMethod] = useState('upi-qr'); // upi-qr, upi-id, netbanking, card
  const [upiId, setUpiId] = useState('');
  const [upiRequestSent, setUpiRequestSent] = useState(false);
  const [selectedBank, setSelectedBank] = useState('');
  const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [processing, setProcessing] = useState(false);
  const [timerCount, setTimerCount] = useState(15); // Mock countdown for QR scanning

  // Simulates QR scan scanning detection
  useEffect(() => {
    let interval;
    if (method === 'upi-qr' && !processing) {
      interval = setInterval(() => {
        setTimerCount((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handlePaymentComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [method, processing]);

  const handlePaymentComplete = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onPaymentSuccess({
        paymentMethod: method === 'upi-qr' ? 'UPI (QR Code Scan)' : 
                       method === 'upi-id' ? `UPI Request (${upiId})` : 
                       method === 'netbanking' ? `NetBanking (${selectedBank})` : 'Card Payment',
        transactionId: 'TXN' + Math.floor(Math.random() * 9000000000 + 1000000000)
      });
    }, 2000);
  };

  const handleUpiIdSubmit = (e) => {
    e.preventDefault();
    if (!upiId.includes('@')) {
      alert('Please enter a valid UPI ID (e.g. username@upi or mobile@ybl)');
      return;
    }
    setUpiRequestSent(true);
    // Auto-approve mock request after 4 seconds
    setTimeout(() => {
      handlePaymentComplete();
    }, 4000);
  };

  const handleCardSubmit = (e) => {
    e.preventDefault();
    if (cardData.number.length < 16 || cardData.expiry.length < 5 || cardData.cvv.length < 3) {
      alert('Please fill out all Indian Card Details correctly.');
      return;
    }
    handlePaymentComplete();
  };

  const isRupay = cardData.number.startsWith('60') || cardData.number.startsWith('65') || cardData.number.startsWith('81');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h3 style={{ fontSize: '18px', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
        Secure Indian Gateway (Mocked)
      </h3>

      {/* Grid of payment options */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px'
      }}>
        {/* UPI Scan QR */}
        <div 
          onClick={() => { setMethod('upi-qr'); setUpiRequestSent(false); }}
          className={`payment-method-card ${method === 'upi-qr' ? 'selected' : ''}`}
        >
          <QrCode size={20} />
          <div>
            <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>UPI QR Scan</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Scan & Pay instantly</span>
          </div>
        </div>

        {/* UPI Mobile Request */}
        <div 
          onClick={() => { setMethod('upi-id'); }}
          className={`payment-method-card ${method === 'upi-id' ? 'selected' : ''}`}
        >
          <Smartphone size={20} />
          <div>
            <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>UPI ID Request</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Pay via GPay/Paytm</span>
          </div>
        </div>

        {/* NetBanking */}
        <div 
          onClick={() => { setMethod('netbanking'); setUpiRequestSent(false); }}
          className={`payment-method-card ${method === 'netbanking' ? 'selected' : ''}`}
        >
          <Landmark size={20} />
          <div>
            <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>Net Banking</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>All major Indian banks</span>
          </div>
        </div>

        {/* Debit/Credit Card */}
        <div 
          onClick={() => { setMethod('card'); setUpiRequestSent(false); }}
          className={`payment-method-card ${method === 'card' ? 'selected' : ''}`}
        >
          <CreditCard size={20} />
          <div>
            <span style={{ fontSize: '13px', fontWeight: 600, display: 'block' }}>Indian Cards</span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>RuPay, Visa, Mastercard</span>
          </div>
        </div>
      </div>

      {/* Active Panel Details */}
      <div style={{
        padding: '20px',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-md)',
        background: 'var(--bg-body)'
      }}>
        {processing ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '30px 10px',
            gap: '12px'
          }}>
            <Loader2 size={36} className="animate-spin" style={{ color: 'var(--primary-color)' }} />
            <p style={{ fontWeight: 600, fontSize: '15px' }}>Verifying payment with bank servers...</p>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Do not refresh this screen.</p>
          </div>
        ) : (
          <>
            {/* UPI QR SCANNING PANEL */}
            {method === 'upi-qr' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Scan this QR code with any UPI app (GPay, PhonePe, Paytm, BHIM) to pay
                </p>
                <div style={{ fontSize: '18px', fontWeight: 700, margin: '8px 0', color: 'var(--primary-color)' }}>
                  ₹{grandTotal.toLocaleString('en-IN')}
                </div>
                
                {/* Simulated QR Code box with scan-line animation */}
                <div className="qr-code-box">
                  <div className="qr-code-scan-line"></div>
                  {/* Styled block mimicking a detailed QR code */}
                  <svg width="100%" height="100%" viewBox="0 0 100 100" fill="var(--primary-color)">
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="var(--primary-color)" strokeWidth="6" />
                    <rect x="11" y="11" width="13" height="13" />
                    <rect x="70" y="5" width="25" height="25" fill="none" stroke="var(--primary-color)" strokeWidth="6" />
                    <rect x="76" y="11" width="13" height="13" />
                    <rect x="5" y="70" width="25" height="25" fill="none" stroke="var(--primary-color)" strokeWidth="6" />
                    <rect x="11" y="76" width="13" height="13" />
                    {/* Small dots */}
                    <rect x="40" y="10" width="8" height="8" />
                    <rect x="50" y="20" width="12" height="6" />
                    <rect x="45" y="35" width="16" height="8" />
                    <rect x="10" y="45" width="8" height="16" />
                    <rect x="75" y="40" width="15" height="8" />
                    <rect x="80" y="55" width="8" height="12" />
                    <rect x="40" y="60" width="10" height="30" />
                    <rect x="60" y="70" width="15" height="15" />
                  </svg>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  <Smartphone size={16} />
                  <span>Waiting for scan... Auto-completes in <strong>{timerCount}s</strong></span>
                </div>

                <button
                  onClick={handlePaymentComplete}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Simulate QR Scan Completed
                </button>
              </div>
            )}

            {/* UPI ID REQUEST PANEL */}
            {method === 'upi-id' && (
              <div>
                {upiRequestSent ? (
                  <div style={{ textAlign: 'center', padding: '16px 0' }}>
                    <Loader2 size={24} className="animate-spin" style={{ color: 'var(--primary-color)', margin: '0 auto 12px auto' }} />
                    <p style={{ fontWeight: 600, fontSize: '14px' }}>UPI payment request sent to {upiId}!</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '6px' }}>
                      Please open your UPI Mobile App (GPay/PhonePe) to approve the transaction of <strong>₹{grandTotal.toLocaleString('en-IN')}</strong>.
                    </p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '16px' }}>
                      Simulating auto-approval from mobile...
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleUpiIdSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                        Enter UPI ID (VPA)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. mobile@ybl or username@okaxis"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="premium-input"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      style={{
                        padding: '12px',
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Send UPI Request
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* NET BANKING PANEL */}
            {method === 'netbanking' && (
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  Select your Indian bank to authorize payment:
                </p>
                <div className="netbanking-grid">
                  {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'Punjab National Bank'].map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => setSelectedBank(bank)}
                      className={`bank-option-btn ${selectedBank === bank ? 'selected' : ''}`}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
                {selectedBank && (
                  <button
                    onClick={handlePaymentComplete}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      marginTop: '16px'
                    }}
                  >
                    Authenticate via {selectedBank} Secure NetBanking
                  </button>
                )}
              </div>
            )}

            {/* DEBIT / CREDIT CARD PANEL */}
            {method === 'card' && (
              <form onSubmit={handleCardSubmit} className="card-input-group">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Card Number
                    </label>
                    {isRupay && <span className="rupay-logo-badge">RuPay</span>}
                  </div>
                  <input
                    type="text"
                    maxLength="19"
                    placeholder="4000 1234 5678 9010 (RuPay/Visa/Master)"
                    value={cardData.number}
                    onChange={(e) => {
                      // Formatting card text spacing
                      const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                      const matches = v.match(/\d{4,16}/g);
                      const match = (matches && matches[0]) || '';
                      const parts = [];
                      for (let i = 0, len = match.length; i < len; i += 4) {
                        parts.push(match.substring(i, i + 4));
                      }
                      if (parts.length > 0) {
                        setCardData({ ...cardData, number: parts.join(' ') });
                      } else {
                        setCardData({ ...cardData, number: v });
                      }
                    }}
                    className="premium-input"
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Cardholder Name"
                    value={cardData.name}
                    onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                    className="premium-input"
                    required
                  />
                </div>

                <div className="card-row">
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      maxLength="5"
                      placeholder="MM/YY"
                      value={cardData.expiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/[^0-9]/g, '');
                        if (val.length >= 2) {
                          val = val.substring(0, 2) + '/' + val.substring(2, 4);
                        }
                        setCardData({ ...cardData, expiry: val });
                      }}
                      className="premium-input"
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                      CVV
                    </label>
                    <input
                      type="password"
                      maxLength="3"
                      placeholder="•••"
                      value={cardData.cvv}
                      onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/[^0-9]/g, '') })}
                      className="premium-input"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginTop: '8px'
                  }}
                >
                  Pay Securely ₹{grandTotal.toLocaleString('en-IN')}
                </button>
              </form>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
