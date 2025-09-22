export default function SoftwareMockup() {
  return (
    <div className="mockup-monitor">
      <div className="mockup-monitor__screen">
        <div className="dashboard">
          <div className="dashboard__header">
            <span>System Dashboard</span>
            <div className="dashboard__stats">
              <span>12,430</span>
              <span>1,203</span>
              <span>65%</span>
            </div>
          </div>
          <div className="dashboard__content">
            <div className="dashboard__left">
              <div className="dashboard__chart">
                <svg width="180" height="60" viewBox="0 0 180 60">
                  <path
                    d="M10,45 Q40,15 80,25 Q120,35 170,20"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="dashboard__revenue">
                <span>Revenue Growth</span>
                <span>$16,332</span>
              </div>
            </div>
            <div className="dashboard__right">
              <div className="dashboard__activity">
                <span>Recent Activity</span>
                <div className="activity-list">
                  <div className="activity-item" />
                  <div className="activity-item" />
                  <div className="activity-item" />
                  <div className="activity-item" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mockup-monitor__stand" />
    </div>
  );
}
