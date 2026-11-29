import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

export const HydrationCalculator: React.FC = () => {
  const [weightKg, setWeightKg] = useState<number>(72);
  const [activityMinutes, setActivityMinutes] = useState<number>(45);
  const [tempCelsius, setTempCelsius] = useState<number>(22);
  const { addToCart } = useCart();

  // Mathematical physiological formula
  const metrics = useMemo(() => {
    // Base: 35ml per kg of body weight
    const baseMl = weightKg * 35;
    // Activity: ~12ml per active minute
    const activityMl = activityMinutes * 12;
    // Climate: +20ml per degree above 20C
    const climateMl = Math.max(0, (tempCelsius - 20) * 25);

    const totalMl = Math.round(baseMl + activityMl + climateMl);
    const totalLiters = (totalMl / 1000).toFixed(2);

    // Bottle recommendations
    const count500 = Math.round((totalMl * 0.4) / 500);
    const count1500 = Math.max(1, Math.round((totalMl * 0.6) / 1500));

    // Minerals replenished (based on ZAHH 210 TDS profile)
    // Ca = 68 mg/L, Mg = 15 mg/L, HCO3 = 220 mg/L, Silica = 14 mg/L
    const litersNum = parseFloat(totalLiters);
    const calciumMg = Math.round(litersNum * 68);
    const magnesiumMg = Math.round(litersNum * 15);
    const silicaMg = Math.round(litersNum * 14);

    return {
      totalMl,
      totalLiters,
      count500,
      count1500,
      calciumMg,
      magnesiumMg,
      silicaMg
    };
  }, [weightKg, activityMinutes, tempCelsius]);

  const handleAddRecommended = () => {
    // Add 1x 6-pack 500 and 1x 6-pack 1500
    const p500 = products.find((p) => p.id === 'pack-500-6');
    const p1500 = products.find((p) => p.id === 'pack-1500-6');
    if (p500) addToCart(p500, 1);
    if (p1500) addToCart(p1500, 1);
  };

  return (
    <section className="hydration-calculator-section" id="calculator">
      <div className="section-header text-center">
        <div className="section-kicker">Precision Bio-Physiology</div>
        <h2 className="section-title">Personal Hydration Protocol</h2>
        <p className="section-subtitle">
          Calculate your optimal daily fluid & cellular electrolyte quota calibrated to your body weight, workout intensity, and ambient climate.
        </p>
      </div>

      <div className="calculator-wrapper">
        {/* Sliders Column */}
        <div className="calc-inputs-card">
          <div className="calc-input-group">
            <div className="calc-label-row">
              <span className="calc-label">Body Weight</span>
              <span className="calc-value-pill">{weightKg} kg ({Math.round(weightKg * 2.204)} lbs)</span>
            </div>
            <input
              type="range"
              min="45"
              max="130"
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="calc-range-slider"
            />
            <div className="slider-ticks">
              <span>45 kg</span>
              <span>75 kg</span>
              <span>100 kg</span>
              <span>130 kg</span>
            </div>
          </div>

          <div className="calc-input-group">
            <div className="calc-label-row">
              <span className="calc-label">Daily Training / Physical Effort</span>
              <span className="calc-value-pill">{activityMinutes} mins / day</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="15"
              value={activityMinutes}
              onChange={(e) => setActivityMinutes(Number(e.target.value))}
              className="calc-range-slider"
            />
            <div className="slider-ticks">
              <span>Sedentary (0)</span>
              <span>Moderate (45m)</span>
              <span>Athletic (90m)</span>
              <span>Elite (180m)</span>
            </div>
          </div>

          <div className="calc-input-group">
            <div className="calc-label-row">
              <span className="calc-label">Ambient Temperature</span>
              <span className="calc-value-pill">{tempCelsius}°C ({Math.round(tempCelsius * 1.8 + 32)}°F)</span>
            </div>
            <input
              type="range"
              min="10"
              max="42"
              value={tempCelsius}
              onChange={(e) => setTempCelsius(Number(e.target.value))}
              className="calc-range-slider"
            />
            <div className="slider-ticks">
              <span>Chilled (10°C)</span>
              <span>Room (22°C)</span>
              <span>Summer (32°C)</span>
              <span>Desert (42°C)</span>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="calc-results-card">
          <div className="results-glow"></div>
          <div className="results-header">
            <span className="results-kicker">Daily Bio-Fluid Target</span>
            <div className="results-hero-number">
              <span className="number-val">{metrics.totalLiters}</span>
              <span className="number-unit">Liters / Day</span>
            </div>
            <p className="results-context">
              Ideal physiological intake to support cellular osmolarity and brain cognitive function.
            </p>
          </div>

          {/* Recommended Bottle Split */}
          <div className="bottle-distribution">
            <div className="dist-item">
              <span className="dist-qty">{metrics.count500}x</span>
              <div className="dist-meta">
                <strong>500ml Active Pockets</strong>
                <span>Workouts, transit & desk</span>
              </div>
            </div>
            <div className="dist-item">
              <span className="dist-qty">{metrics.count1500}x</span>
              <div className="dist-meta">
                <strong>1500ml Grand Magnums</strong>
                <span>Home dining, bedside & evening</span>
              </div>
            </div>
          </div>

          {/* Daily Minerals Replenished */}
          <div className="calc-minerals-strip">
            <div className="mineral-stat">
              <span className="m-val">{metrics.calciumMg} mg</span>
              <span className="m-lbl">Ca²⁺ Bio-Calcium</span>
            </div>
            <div className="mineral-stat">
              <span className="m-val">{metrics.magnesiumMg} mg</span>
              <span className="m-lbl">Mg²⁺ Magnesium</span>
            </div>
            <div className="mineral-stat">
              <span className="m-val">{metrics.silicaMg} mg</span>
              <span className="m-lbl">SiO₂ Silica</span>
            </div>
          </div>

          <button className="calc-bundle-btn" onClick={handleAddRecommended}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span>Order My Recommended Hydration Pack</span>
          </button>
        </div>
      </div>
    </section>
  );
};
