import bg from "../../../../assets/img/cta-bg.png";
const CTA = () => {
  return (
    <div className="container">
      <div
        className="cta"
        style={{
          background: `url(${bg.src}) no-repeat center center / cover`,
        }}
      >
        <div className="position-relative">
          <h4>Private Walking Tours</h4>
          <div className="text">
            <small>2 Experiences</small>
          </div>
          <a
            href="https://www.boozebrothersphilly.com/"
            target="_blank"
            className="cta-btn"
          >
            View List
          </a>
        </div>
      </div>
    </div>
  );
};

export default CTA;
