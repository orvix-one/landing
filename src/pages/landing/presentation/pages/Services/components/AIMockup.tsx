export default function AIMockup() {
  return (
    <div className="mockup-device">
      <div className="mockup-device__screen">
        <div className="mockup-device__header">
          <span>AI Assistant</span>
        </div>
        <div className="mockup-device__content">
          <div className="mockup-device__waveform">
            <div className="waveform-circle">
              <div className="waveform-inner" />
            </div>
          </div>
          <div className="mockup-device__controls">
            <button>🎤</button>
            <button>🔇</button>
            <button>✖</button>
          </div>
        </div>
      </div>
    </div>
  );
}
