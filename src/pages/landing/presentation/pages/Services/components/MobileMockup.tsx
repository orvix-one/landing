export default function MobileMockup() {
  return (
    <>
      <div className="mockup-mobile__title">
        Mobile
        <br />
        Apps
      </div>
      <div className="mockup-phone">
        <div className="mockup-phone__screen">
          <div className="mockup-phone__header">
            <span>Your Orders</span>
          </div>
          <div className="mockup-phone__content">
            <div className="mockup-phone__pizza">
              <div className="pizza-image" />
              <div className="pizza-info">
                <h3>Margherita</h3>
                <p>
                  Arriving in
                  <br />
                  10 min
                </p>
                <p>2nd Street</p>
              </div>
            </div>
            <button className="mockup-phone__button">Track Order</button>
          </div>
        </div>
      </div>
    </>
  );
}
