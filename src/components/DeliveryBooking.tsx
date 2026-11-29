import React, { useState } from 'react';

export const DeliveryBooking: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Chakwal & Twin Cities',
    frequency: 'weekly',
    packType: 'pack-500-6'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 4500);
  };

  return (
    <section className="delivery-service-section" id="delivery">
      <div className="delivery-container">
        {/* Left column: fleet showcase */}
        <div className="delivery-fleet-card">
          <div className="fleet-badge-tag">
            <span className="live-pulse"></span>
            Direct Cold-Chain Logistics
          </div>
          <h2 className="delivery-headline">
            Chilled To 4°C.<br />Delivered To Your Door.
          </h2>
          <p className="delivery-subhead">
            Our climate-neutral, all-electric courier fleet delivers pristine natural mineral water directly from our Chakwal bottling facility into your residence, office, or dining cellar in under 2 hours.
          </p>

          <div className="delivery-truck-visual">
            <img 
              src="/images/38_warehouse_truck.webp" 
              alt="ZAHH Electric Delivery Fleet at Distribution Hub"
              className="delivery-truck-img"
              loading="lazy"
            />
            <div className="delivery-truck-glow"></div>
          </div>

          <div className="delivery-stats-strip">
            <div className="stat-pill">
              <span className="stat-val">100%</span>
              <span className="stat-lbl">Electric EV Fleet</span>
            </div>
            <div className="stat-pill">
              <span className="stat-val">&lt; 2h</span>
              <span className="stat-lbl">Express Dispatch</span>
            </div>
            <div className="stat-pill">
              <span className="stat-val">4.2°C</span>
              <span className="stat-lbl">Chamber Thermo</span>
            </div>
            <div className="stat-pill">
              <span className="stat-val">0 g</span>
              <span className="stat-lbl">Net CO₂ Output</span>
            </div>
          </div>
        </div>

        {/* Right column: Quick reservation form */}
        <div className="delivery-form-card">
          <div className="form-badge">Priority Dispatch</div>
          <h3 className="form-title">Quick Delivery Reservation</h3>
          <p className="form-subtext">
            Schedule your recurring pure reserve or arrange single VIP crate dispatch.
          </p>

          {submitted ? (
            <div className="booking-success-card">
              <div className="check-icon">✓</div>
              <h4>Reservation Confirmed</h4>
              <p>Our concierge will verify your dispatch schedule via phone/SMS/WhatsApp shortly.</p>
              <div className="dispatch-eta">Estimated Delivery: Today, within 120 mins</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="delivery-form">
              <div className="form-row">
                <label className="form-label">
                  Recipient Name
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Khan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </label>
              </div>

              <div className="form-row">
                <label className="form-label">
                  Mobile / WhatsApp Contact
                  <input
                    type="tel"
                    required
                    placeholder="0371 1353951 / 0313 5655252"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-input"
                  />
                </label>
              </div>

              <div className="form-row-2col">
                <label className="form-label">
                  Delivery Region
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="form-select"
                  >
                    <option value="Chakwal & Twin Cities">Chakwal &amp; Surrounding Districts</option>
                    <option value="Islamabad / Rawalpindi">Islamabad &amp; Rawalpindi</option>
                    <option value="Lahore">Lahore Division</option>
                    <option value="Peshawar / KPK">Peshawar &amp; KPK</option>
                    <option value="Karachi / Sindh">Karachi &amp; Sindh</option>
                    <option value="Nationwide VIP">Nationwide Express Dispatch</option>
                  </select>
                </label>

                <label className="form-label">
                  Frequency
                  <select
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="form-select"
                  >
                    <option value="onetime">One-Time VIP Crate</option>
                    <option value="weekly">Weekly Reserve (Save 15%)</option>
                    <option value="biweekly">Fortnightly Dispatch</option>
                    <option value="monthly">Monthly Cellar Pallet</option>
                  </select>
                </label>
              </div>

              <div className="form-row">
                <label className="form-label">
                  Format Choice
                  <select
                    value={formData.packType}
                    onChange={(e) => setFormData({ ...formData, packType: e.target.value })}
                    className="form-select"
                  >
                    <option value="pack-500-6">500ml 6-Pack Crate (3.0L) — Request for Quote</option>
                    <option value="pack-500-8">500ml 8-Pack Executive Case (4.0L) — Request for Quote</option>
                    <option value="pack-500-10">500ml 10-Pack Sommelier Reserve (5.0L) — Request for Quote</option>
                    <option value="pack-1500-6">1500ml 6-Pack Magnum Crate (9.0L) — Request for Quote</option>
                    <option value="pack-1500-8">1500ml 8-Pack Reserve Case (12.0L) — Request for Quote</option>
                    <option value="pack-1500-10">1500ml 10-Pack Estate Reserve (15.0L) — Request for Quote</option>
                  </select>
                </label>
              </div>

              <button type="submit" className="submit-reservation-btn">
                <span>Request Quote &amp; Delivery</span>
                <span className="btn-arrow">→</span>
              </button>
            </form>
          )}

          <div className="concierge-phone-line" style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.86rem' }}>
            <div>Prefer direct dispatch? Main / WhatsApp: <a href="tel:+923711353951">0371 1353951</a></div>
            <div>Direct Contact: <a href="tel:+923135655252">0313 5655252 (Syed Haider Ali)</a></div>
          </div>
        </div>
      </div>
    </section>
  );
};
