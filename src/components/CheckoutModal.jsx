import React, { useState } from 'react';
import { X, CheckCircle, ArrowLeft, ArrowRight, Printer, Sparkles, Truck } from 'lucide-react';
import IndianPayment from './IndianPayment';

export default function CheckoutModal({ isOpen, onClose, cart, totals, onClearCart }) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [shippingData, setShippingData] = useState({
    name: '', email: '', phone: '', address: '', city: '', state: '', pincode: ''
  });
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [orderId] = useState(() => 'EM' + Math.floor(Math.random() * 900000 + 100000));

  if (!isOpen) return null;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    // Indian Phone format check
    if (shippingData.phone.replace(/[^0-9]/g, '').length < 10) {
      alert('Please enter a valid 10-digit Indian Mobile Number.');
      return;
    }
    // Pin Code check
    if (shippingData.pincode.replace(/[^0-9]/g, '').length < 6) {
      alert('Please enter a valid 6-digit Indian PIN Code.');
      return;
    }
    setStep(2);
  };

  const handlePaymentSuccess = (paymentInfo) => {
    setPaymentDetails(paymentInfo);
    setStep(3);
  };

  const handleCompleteAndClose = () => {
    onClearCart();
    onClose();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1100,
      padding: '20px'
    }}
    onClick={onClose}
    >
      <div 
        className="animate-scale-up"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-lg)',
          border: '1px solid var(--border-color)',
          maxWidth: step === 3 ? '700px' : '620px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
          position: 'relative',
          padding: '32px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (Only if not completed) */}
        {step < 3 && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '16px',
            marginBottom: '24px'
          }}>
            <h2 className="font-serif" style={{ fontSize: '24px', color: 'var(--text-main)' }}>Secure Checkout</h2>
            <button 
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px'
              }}
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Stepper nodes (Only if not completed) */}
        {step < 3 && (
          <div className="stepper">
            <div className={`step-node ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <div className="step-circle">{step > 1 ? '✓' : '1'}</div>
              <div className="step-label">Shipping</div>
            </div>
            <div className={`step-node ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <div className="step-circle">{step > 2 ? '✓' : '2'}</div>
              <div className="step-label">Payment</div>
            </div>
            <div className={`step-node ${step >= 3 ? 'active' : ''}`}>
              <div className="step-circle">3</div>
              <div className="step-label">Receipt</div>
            </div>
          </div>
        )}

        {/* STEP 1: SHIPPING & DELIVERY FORM */}
        {step === 1 && (
          <form onSubmit={handleShippingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>
              Shipping Details
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Harish Sharma"
                  value={shippingData.name}
                  onChange={(e) => setShippingData({ ...shippingData, name: e.target.value })}
                  className="premium-input"
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Mobile Number
                </label>
                <input
                  type="tel"
                  maxLength="10"
                  placeholder="e.g. 9876543210"
                  value={shippingData.phone}
                  onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value.replace(/[^0-9]/g, '') })}
                  className="premium-input"
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Email Address
              </label>
              <input
                type="email"
                placeholder="e.g. harish@gmail.com"
                value={shippingData.email}
                onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                className="premium-input"
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Delivery Address
              </label>
              <textarea
                placeholder="Flat/House No, Building, Street, Area"
                value={shippingData.address}
                onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                className="premium-input"
                style={{ height: '70px', resize: 'none', fontFamily: 'inherit' }}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  City
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mumbai"
                  value={shippingData.city}
                  onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                  className="premium-input"
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  State
                </label>
                <input
                  type="text"
                  placeholder="e.g. Maharashtra"
                  value={shippingData.state}
                  onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                  className="premium-input"
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  PIN Code
                </label>
                <input
                  type="text"
                  maxLength="6"
                  placeholder="e.g. 400001"
                  value={shippingData.pincode}
                  onChange={(e) => setShippingData({ ...shippingData, pincode: e.target.value.replace(/[^0-9]/g, '') })}
                  className="premium-input"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '30px',
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '12px',
                transition: 'var(--transition-smooth)'
              }}
            >
              Continue to Payment <ArrowRight size={16} />
            </button>
          </form>
        )}

        {/* STEP 2: PAYMENT METHOD MOUNT */}
        {step === 2 && (
          <div>
            <button
              onClick={() => setStep(1)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary-color)',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                marginBottom: '16px'
              }}
            >
              <ArrowLeft size={14} /> Back to Shipping
            </button>

            <IndianPayment 
              grandTotal={totals.grandTotal} 
              onPaymentSuccess={handlePaymentSuccess} 
            />
          </div>
        )}

        {/* STEP 3: SUCCESS RECEIPT */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Success Animation Shield */}
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: '#E8F5E9',
              color: '#2E7D32',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px'
            }}>
              <CheckCircle size={44} />
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '30px',
              background: 'var(--accent-glow)',
              color: 'var(--accent-color)',
              fontSize: '13px',
              fontWeight: 600,
              marginBottom: '12px'
            }}>
              <Sparkles size={14} className="animate-pulse" />
              <span>Gourmet Delivery Booked!</span>
            </div>

            <h2 className="font-serif" style={{ fontSize: '32px', color: 'var(--primary-color)', marginBottom: '8px', textAlign: 'center' }}>
              Thank You for Your Order!
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px', textAlign: 'center', maxWidth: '440px' }}>
              Your transaction was verified successfully. A digital invoice copy has been sent to <strong>{shippingData.email}</strong>.
            </p>

            {/* Receipt Invoice Wrapper (Print Friendly) */}
            <div 
              id="invoice-receipt"
              style={{
                width: '100%',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius-md)',
                padding: '24px',
                backgroundColor: 'var(--bg-body)',
                marginBottom: '24px',
                textAlign: 'left',
                fontSize: '13px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '16px' }}>
                <div>
                  <h4 style={{ fontSize: '18px', color: 'var(--primary-color)' }} className="font-serif">Epicurean Market</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '2px' }}>Mumbai, Maharashtra, IN</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 700 }}>Invoice #: {orderId}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '2px' }}>Date: {new Date().toLocaleDateString('en-IN')}</p>
                </div>
              </div>

              {/* Delivery info & payment info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '16px' }}>
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--text-muted)', marginBottom: '4px', fontSize: '11px', textTransform: 'uppercase' }}>Delivery Address</p>
                  <p style={{ fontWeight: 600 }}>{shippingData.name}</p>
                  <p style={{ color: 'var(--text-muted)' }}>{shippingData.address}, {shippingData.city}, {shippingData.state} - {shippingData.pincode}</p>
                  <p style={{ color: 'var(--text-muted)' }}>Phone: {shippingData.phone}</p>
                </div>
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--text-muted)', marginBottom: '4px', fontSize: '11px', textTransform: 'uppercase' }}>Payment Mode</p>
                  <p style={{ fontWeight: 600 }}>{paymentDetails?.paymentMethod}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Txn ID: {paymentDetails?.transactionId}</p>
                  <p style={{ color: 'var(--success)', fontWeight: 700, marginTop: '4px' }}>✓ Transaction Verified</p>
                </div>
              </div>

              {/* Items Purchased List */}
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '16px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '11px', textAlign: 'left' }}>
                    <th style={{ padding: '8px 0' }}>Provision Item</th>
                    <th style={{ padding: '8px 0', textAlign: 'center' }}>Qty</th>
                    <th style={{ padding: '8px 0', textAlign: 'right' }}>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '8px 0', fontWeight: 500 }}>{item.name}</td>
                      <td style={{ padding: '8px 0', textAlign: 'center' }}>{item.qty}</td>
                      <td style={{ padding: '8px 0', textAlign: 'right' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pricing breakdown */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', width: '220px', marginLeft: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal:</span>
                  <span>₹{totals.subtotal.toLocaleString('en-IN')}</span>
                </div>
                {totals.discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2E7D32' }}>
                    <span>Discount ({totals.discount}%):</span>
                    <span>-₹{totals.discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Delivery Charges:</span>
                  <span>{totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Estimated GST (18%):</span>
                  <span>₹{totals.gst.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '14px', borderTop: '1px solid var(--border-color)', paddingTop: '6px', marginTop: '4px' }}>
                  <span>Grand Total:</span>
                  <span>₹{totals.grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Delivery Estimation Card */}
            <div style={{
              width: '100%',
              padding: '16px',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid #BBDEFB',
              backgroundColor: '#E3F2FD',
              color: '#0D47A1',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              marginBottom: '24px'
            }}>
              <Truck size={20} />
              <span>
                Estimate Delivery: <strong>Tomorrow, 3:00 PM</strong> (Expedited Cold-Chain Shipping to {shippingData.city})
              </span>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
              <button
                onClick={handlePrint}
                style={{
                  flexGrow: 1,
                  padding: '12px',
                  borderRadius: '30px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-main)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Printer size={16} /> Print Invoice
              </button>
              <button
                onClick={handleCompleteAndClose}
                style={{
                  flexGrow: 2,
                  padding: '12px',
                  borderRadius: '30px',
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Return to Shop
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #invoice-receipt, #invoice-receipt * {
            visibility: visible;
          }
          #invoice-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
