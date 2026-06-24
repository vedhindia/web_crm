import { LogIn, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="crmLanding">
      <div className="crmLanding__bg" aria-hidden="true" />

      <div className="crmLanding__content">
        <div className="crmLanding__logoWrap" aria-hidden="true">
          <div className="crmLanding__logoMark">
            <span className="crmLanding__logoV">V</span>
            <span className="crmLanding__logoI">I</span>
          </div>
        </div>

        <div className="crmLanding__brand">
          <span className="crmLanding__brandA">VEDH</span>{" "}
          <span className="crmLanding__brandB">INDIA</span>
        </div>
        <div className="crmLanding__tagline">INNOVATE • INTEGRATE • ELEVATE</div>
        <div className="crmLanding__subtitle">Smart Solutions. Stronger Businesses.</div>

        <div className="crmLanding__actions">
          <button
            type="button"
            className="crmLanding__btn crmLanding__btn--login"
            onClick={() => navigate("/login")}
          >
            <LogIn size={18} strokeWidth={2} />
            <span>LOGIN</span>
          </button>
          <button
            type="button"
            className="crmLanding__btn crmLanding__btn--register"
            onClick={() => navigate("/register")}
          >
            <UserPlus size={18} strokeWidth={2} />
            <span>REGISTER</span>
          </button>
        </div>

        <div className="crmLanding__footer">© 2026 Vedh India. All rights reserved.</div>
      </div>
    </div>
  );
};

export default Landing;
