import React, { useState, useRef } from 'react';

export const CinemaTheatre: React.FC = () => {
  // Mode: 'direct' (displays Video 2 and Video 3 simultaneously) vs 'turntable' (Video 1)
  const [activeMode, setActiveMode] = useState<'direct' | 'turntable'>('direct');

  // Video 2 state (Push-In)
  const [v2Playing, setV2Playing] = useState(true);
  const [v2Muted, setV2Muted] = useState(true);
  const v2Ref = useRef<HTMLVideoElement>(null);

  // Video 3 state (Condensation)
  const [v3Playing, setV3Playing] = useState(true);
  const [v3Muted, setV3Muted] = useState(true);
  const v3Ref = useRef<HTMLVideoElement>(null);

  // Video 1 state (Turntable)
  const [v1Playing, setV1Playing] = useState(true);
  const [v1Muted, setV1Muted] = useState(true);
  const v1Ref = useRef<HTMLVideoElement>(null);

  const toggleVideo = (
    ref: React.RefObject<HTMLVideoElement | null>,
    isPlaying: boolean,
    setPlaying: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    if (ref.current) {
      if (ref.current.paused) {
        ref.current.play().catch(() => {});
        setPlaying(true);
      } else {
        ref.current.pause();
        setPlaying(false);
      }
    }
  };

  const toggleMute = (
    ref: React.RefObject<HTMLVideoElement | null>,
    isMuted: boolean,
    setMuted: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    if (ref.current) {
      ref.current.muted = !ref.current.muted;
      setMuted(ref.current.muted);
    }
  };

  const requestFullscreen = (ref: React.RefObject<HTMLVideoElement | null>) => {
    if (ref.current) {
      if (ref.current.requestFullscreen) {
        ref.current.requestFullscreen();
      }
    }
  };

  return (
    <section className="cinema-section" id="cinema">
      <div className="container">
        <div className="cinema-header text-center">
          <span className="section-tag">Cinematic Motion</span>
          <h2 className="section-title">Sub-Zero Ozonized Precision in Motion</h2>
          <p className="section-desc">
            Directly inspect our high-speed dynamic push-in reveal through pristine mountain snow alongside the vertical 4°C micro-condensation capture.
          </p>

          {/* Mode Switcher */}
          <div className="cinema-view-toggle">
            <button
              className={`cinema-mode-btn ${activeMode === 'direct' ? 'active' : ''}`}
              onClick={() => setActiveMode('direct')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="9" height="18" rx="2"></rect>
                <rect x="13" y="3" width="9" height="18" rx="2"></rect>
              </svg>
              <span>Direct Motion (Video 2 &amp; Video 3)</span>
            </button>

            <button
              className={`cinema-mode-btn ${activeMode === 'turntable' ? 'active' : ''}`}
              onClick={() => setActiveMode('turntable')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor"></polygon>
              </svg>
              <span>360° Studio Turntable (Video 1)</span>
            </button>
          </div>
        </div>

        {/* Mode 1: DIRECT DISPLAY OF VIDEO 2 AND VIDEO 3 */}
        {activeMode === 'direct' && (
          <div className="direct-video-grid">
            {/* VIDEO 2: 16:9 Dynamic Push-In Reveal */}
            <div className="direct-video-card">
              <div className="direct-video-media landscape">
                <video
                  ref={v2Ref}
                  className="direct-video-element"
                  src="/images/vid_22_hero_pushin_16x9.mp4"
                  autoPlay
                  loop
                  muted={v2Muted}
                  playsInline
                ></video>

                <div className="direct-video-overlay-bar">
                  <span className="direct-video-badge">16:9 4K Cinema • Fluid Optics</span>
                  <div className="direct-controls-row">
                    <button
                      className="direct-ctrl-btn"
                      onClick={() => toggleVideo(v2Ref, v2Playing, setV2Playing)}
                      aria-label="Toggle Play"
                    >
                      {v2Playing ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <rect x="6" y="4" width="4" height="16"></rect>
                          <rect x="14" y="4" width="4" height="16"></rect>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                      )}
                    </button>

                    <button
                      className="direct-ctrl-btn"
                      onClick={() => toggleMute(v2Ref, v2Muted, setV2Muted)}
                      aria-label="Toggle Mute"
                    >
                      {v2Muted ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                          <line x1="23" y1="9" x2="17" y2="15"></line>
                          <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      )}
                    </button>

                    <button
                      className="direct-ctrl-btn"
                      onClick={() => requestFullscreen(v2Ref)}
                      aria-label="Fullscreen"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="direct-video-body">
                <h3 className="direct-video-title">Dynamic Push-In &amp; Refraction Reveal</h3>
                <p className="direct-video-desc">
                  Precision dolly track through pristine snow revealing subterranean crystal clarity, pristine meniscus, and natural directional reflection along the flint glass body.
                </p>
                <div className="direct-video-meta-tags">
                  <span>Resolution: 3840 x 2160 (4K)</span>
                  <span>Frame Rate: 60 FPS</span>
                  <span>Audio: Chilled Ozonized Ambient</span>
                </div>
              </div>
            </div>

            {/* VIDEO 3: 9:16 Micro-Condensation & Sub-Zero Chill */}
            <div className="direct-video-card">
              <div className="direct-video-media portrait">
                <video
                  ref={v3Ref}
                  className="direct-video-element"
                  src="/images/vid_23_macro_condensation_9x16.mp4"
                  autoPlay
                  loop
                  muted={v3Muted}
                  playsInline
                ></video>

                <div className="direct-video-overlay-bar">
                  <span className="direct-video-badge">9:16 Vertical Macro • 120 FPS</span>
                  <div className="direct-controls-row">
                    <button
                      className="direct-ctrl-btn"
                      onClick={() => toggleVideo(v3Ref, v3Playing, setV3Playing)}
                      aria-label="Toggle Play"
                    >
                      {v3Playing ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <rect x="6" y="4" width="4" height="16"></rect>
                          <rect x="14" y="4" width="4" height="16"></rect>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                      )}
                    </button>

                    <button
                      className="direct-ctrl-btn"
                      onClick={() => toggleMute(v3Ref, v3Muted, setV3Muted)}
                      aria-label="Toggle Mute"
                    >
                      {v3Muted ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                          <line x1="23" y1="9" x2="17" y2="15"></line>
                          <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                      )}
                    </button>

                    <button
                      className="direct-ctrl-btn"
                      onClick={() => requestFullscreen(v3Ref)}
                      aria-label="Fullscreen"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="direct-video-body">
                <h3 className="direct-video-title">Micro-Condensation &amp; Sub-Zero Chill</h3>
                <p className="direct-video-desc">
                  Ultra high-speed optical capture of icy condensation beads descending across the fluted flint surface at the optimal 4.0°C serving temperature.
                </p>
                <div className="direct-video-meta-tags">
                  <span>Aspect: 9:16 Vertical</span>
                  <span>Frame Rate: 120 FPS High-Speed</span>
                  <span>Serving Temp: 4.0°C</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: VIDEO 1 TURNTABLE FULL VIEW */}
        {activeMode === 'turntable' && (
          <div className="turntable-solo-card">
            <div className="turntable-player-box">
              <video
                ref={v1Ref}
                className="turntable-video-el"
                src="/images/vid_21_turntable_16x9.mp4"
                autoPlay
                loop
                muted={v1Muted}
                playsInline
              ></video>

              <div className="direct-video-overlay-bar">
                <span className="direct-video-badge">16:9 4K Cinema • 360° Studio Spin</span>
                <div className="direct-controls-row">
                  <button
                    className="direct-ctrl-btn"
                    onClick={() => toggleVideo(v1Ref, v1Playing, setV1Playing)}
                    aria-label="Toggle Play"
                  >
                    {v1Playing ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="6" y="4" width="4" height="16"></rect>
                        <rect x="14" y="4" width="4" height="16"></rect>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    )}
                  </button>

                  <button
                    className="direct-ctrl-btn"
                    onClick={() => toggleMute(v1Ref, v1Muted, setV1Muted)}
                    aria-label="Toggle Mute"
                  >
                    {v1Muted ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                        <line x1="23" y1="9" x2="17" y2="15"></line>
                        <line x1="17" y1="9" x2="23" y2="15"></line>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                      </svg>
                    )}
                  </button>

                  <button
                    className="direct-ctrl-btn"
                    onClick={() => requestFullscreen(v1Ref)}
                    aria-label="Fullscreen"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="direct-video-body">
              <h3 className="direct-video-title">360° Studio Turntable Rotation</h3>
              <p className="direct-video-desc">
                High-contrast European studio illumination capturing light refraction across the fluted flint glass contours and borosilicate cap seal.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
