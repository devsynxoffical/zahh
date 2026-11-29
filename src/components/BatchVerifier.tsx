import React, { useState } from 'react';

interface BatchCert {
  code: string;
  bottledDate: string;
  sourceElevation: string;
  tdsPpm: number;
  phValue: number;
  nitrates: string;
  microplastics: string;
  certNumber: string;
  labOfficer: string;
}

const knownBatches: Record<string, BatchCert> = {
  'ZH-2026-A09': {
    code: 'ZH-2026-A09',
    bottledDate: 'September 2, 2026 • 04:18 PKT',
    sourceElevation: 'Chakwal Artesian Spring Vault • Punjab',
    tdsPpm: 210,
    phValue: 7.82,
    nitrates: '< 0.04 mg/L (Purity Benchmark)',
    microplastics: '0.00 particles / Liter (Detection Limit: 0.01)',
    certNumber: 'PK-CKW-99418-AQ',
    labOfficer: 'Dr. Tariq Mahmood, Chief Hydrologist'
  },
  'ZH-2026-B12': {
    code: 'ZH-2026-B12',
    bottledDate: 'August 28, 2026 • 11:32 PKT',
    sourceElevation: 'Chakwal Artesian Spring Vault • Punjab',
    tdsPpm: 211,
    phValue: 7.80,
    nitrates: '< 0.03 mg/L',
    microplastics: '0.00 particles / Liter',
    certNumber: 'PK-CKW-98102-AQ',
    labOfficer: 'Syed Haider Ali, Quality & Operations Lead'
  },
  'ZH-2026-C04': {
    code: 'ZH-2026-C04',
    bottledDate: 'September 5, 2026 • 08:44 PKT',
    sourceElevation: 'Chakwal Artesian Spring Vault • Punjab',
    tdsPpm: 209,
    phValue: 7.84,
    nitrates: '< 0.02 mg/L',
    microplastics: '0.00 particles / Liter',
    certNumber: 'PK-CKW-99931-AQ',
    labOfficer: 'Dr. Tariq Mahmood, Chief Hydrologist'
  }
};

export const BatchVerifier: React.FC = () => {
  const [inputCode, setInputCode] = useState('ZH-2026-A09');
  const [activeCert, setActiveCert] = useState<BatchCert | null>(knownBatches['ZH-2026-A09']);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = (codeToVerify?: string) => {
    const query = (codeToVerify || inputCode).trim().toUpperCase();
    if (knownBatches[query]) {
      setActiveCert(knownBatches[query]);
      setError(null);
    } else {
      setActiveCert(null);
      setError(`Batch "${query}" not found in current Registry. Try sample batches: ZH-2026-A09, ZH-2026-B12, or ZH-2026-C04.`);
    }
  };

  return (
    <section className="batch-verifier-section" id="certification">
      <div className="section-header text-center">
        <div className="section-kicker">Digital Provenance & Trust</div>
        <h2 className="section-title">Batch Laboratory Verification</h2>
        <p className="section-subtitle">
          Every bottle of ZAHH is laser-etched on its shoulder with a unique production batch ID. Verify its certified laboratory report.
        </p>
      </div>

      <div className="verifier-container">
        {/* Input bar */}
        <div className="verifier-input-bar">
          <div className="input-prefix">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>Laser Etch ID</span>
          </div>
          <input
            type="text"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Enter batch code, e.g. ZH-2026-A09"
            className="verifier-input"
          />
          <button className="verifier-btn" onClick={() => handleLookup()}>
            Verify Certificate
          </button>
        </div>

        {/* Preset quick buttons */}
        <div className="sample-batch-pills">
          <span className="sample-label">Inspect recent certified bottling runs:</span>
          {Object.keys(knownBatches).map((code) => (
            <button
              key={code}
              type="button"
              className={`sample-pill ${activeCert?.code === code ? 'active' : ''}`}
              onClick={() => {
                setInputCode(code);
                handleLookup(code);
              }}
            >
              {code}
            </button>
          ))}
        </div>

        {error && (
          <div className="batch-error-box">
            {error}
          </div>
        )}

        {/* Certificate Display Card */}
        {activeCert && (
          <div className="certificate-sheet">
            <div className="cert-watermark">CONFIRMED PURE</div>
            <div className="cert-header">
              <div className="cert-seal">
                <span className="seal-star">✦</span>
                <span>CERTIFIED</span>
              </div>
              <div className="cert-title-block">
                <h3>Hydrological &amp; Purity Compliance Certificate</h3>
                <span className="cert-id">Protocol ID: {activeCert.certNumber}</span>
              </div>
              <div className="cert-status-badge">
                <span className="cert-dot"></span>
                Passed All 84 Quality Thresholds
              </div>
            </div>

            <div className="cert-grid">
              <div className="cert-cell">
                <span className="cell-lbl">Laser Batch ID</span>
                <span className="cell-val code-font">{activeCert.code}</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Bottling Timestamp</span>
                <span className="cell-val">{activeCert.bottledDate}</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Origin & Location</span>
                <span className="cell-val">{activeCert.sourceElevation}</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Total Dissolved Solids</span>
                <span className="cell-val bold">{activeCert.tdsPpm} mg/L (Perfect Balance)</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Equilibrium pH</span>
                <span className="cell-val bold">{activeCert.phValue} (Naturally Alkaline)</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Nitrates (NO₃⁻)</span>
                <span className="cell-val success">{activeCert.nitrates}</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Microplastics Analysis</span>
                <span className="cell-val success">{activeCert.microplastics}</span>
              </div>
              <div className="cert-cell">
                <span className="cell-lbl">Authorizing Analytical Officer</span>
                <span className="cell-val">{activeCert.labOfficer}</span>
              </div>
            </div>

            <div className="cert-footer">
              <span>Standard: PSQCA Bottled Mineral Water Directives &amp; ISO 22000 Food Safety Standards.</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
