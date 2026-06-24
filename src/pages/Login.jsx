import { Eye, Lock, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Login = ({ onAuthed }) => {
  const navigate = useNavigate();

  return (
    <div className="crmAuth">
      <aside className="crmAuth__left">
        <div className="crmAuth__brand">
          <div className="crmAuth__brandMark" aria-hidden="true">
            VI
          </div>
          <div>
            <div className="crmAuth__brandTitle">Vedh India</div>
            <div className="crmAuth__brandSub">Advertising &amp; Marketing</div>
          </div>
        </div>

        <div className="crmAuth__leftMain">
          <div className="crmAuth__welcome">Welcome Back!</div>
          <div className="crmAuth__welcomeSub">
            Sign in to continue to your account and manage your business.
          </div>

          <div className="crmAuth__illus" aria-hidden="true">
            <div className="crmAuth__illusCard crmAuth__illusCard--a" />
            <div className="crmAuth__illusCard crmAuth__illusCard--b" />
            <div className="crmAuth__illusCard crmAuth__illusCard--c" />
          </div>

          <div className="crmAuth__featureList">
            <div className="crmAuth__feature">
              <div className="crmAuth__featureIcon" aria-hidden="true">
                02
              </div>
              <div>
                <div className="crmAuth__featureTitle">Manage Clients</div>
                <div className="crmAuth__featureSub">Keep your client information organized.</div>
              </div>
            </div>
            <div className="crmAuth__feature">
              <div className="crmAuth__featureIcon" aria-hidden="true">
                03
              </div>
              <div>
                <div className="crmAuth__featureTitle">Track Invoices</div>
                <div className="crmAuth__featureSub">Create, send, and track all your invoices.</div>
              </div>
            </div>
            <div className="crmAuth__feature">
              <div className="crmAuth__featureIcon" aria-hidden="true">
                04
              </div>
              <div>
                <div className="crmAuth__featureTitle">Business Insights</div>
                <div className="crmAuth__featureSub">Get reports and insights to grow your business.</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="crmAuth__right">
        <div className="crmAuth__formCard">
          <div className="crmAuth__formTitle">Sign In</div>
          <div className="crmAuth__formSub">Welcome back! Please enter your details to sign in.</div>

          <div className="crmAuth__form">
            <label className="crmField">
              <span className="crmField__label">Email Address</span>
              <div className="crmControlIcon">
                <Mail className="crmControlIcon__icon" size={16} strokeWidth={2} />
                <input className="crmControl crmControl--padLeft" placeholder="Enter your email" />
              </div>
            </label>

            <label className="crmField">
              <span className="crmField__label">Password</span>
              <div className="crmAuth__pw">
                <div className="crmControlIcon">
                  <Lock className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" type="password" placeholder="Enter your password" />
                </div>
                <Eye className="crmAuth__pwEye" size={16} strokeWidth={2} aria-hidden="true" />
              </div>
            </label>

            <div className="crmAuth__row">
              <label className="crmAuth__remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button type="button" className="crmAuth__linkBtn">
                Forgot password?
              </button>
            </div>

            <button
              type="button"
              className="crmAuth__primaryBtn"
              onClick={() => {
                onAuthed();
                navigate("/", { replace: true });
              }}
            >
              Sign In
            </button>

            <div className="crmAuth__or">OR</div>

            <button type="button" className="crmAuth__googleBtn">
              <span className="crmAuth__googleMark" aria-hidden="true">
                G
              </span>
              Continue with Google
            </button>

            <div className="crmAuth__switch">
              Don&apos;t have an account? <Link to="/register">Sign up</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
