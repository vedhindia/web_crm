import { Eye, Lock, Mail, Phone, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Register = ({ onAuthed }) => {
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
          <div className="crmAuth__welcome">Create Account</div>
          <div className="crmAuth__welcomeSub">
            Join us today and streamline your business operations effortlessly.
          </div>

          <div className="crmAuth__illus crmAuth__illus--signup" aria-hidden="true">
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
          <div className="crmAuth__formTitle">Sign Up</div>
          <div className="crmAuth__formSub">Create your account and start managing your business.</div>

          <div className="crmAuth__form">
            <label className="crmField">
              <span className="crmField__label">Full Name</span>
              <div className="crmControlIcon">
                <User className="crmControlIcon__icon" size={16} strokeWidth={2} />
                <input className="crmControl crmControl--padLeft" placeholder="Enter your full name" />
              </div>
            </label>

            <label className="crmField">
              <span className="crmField__label">Email Address</span>
              <div className="crmControlIcon">
                <Mail className="crmControlIcon__icon" size={16} strokeWidth={2} />
                <input className="crmControl crmControl--padLeft" placeholder="Enter your email" />
              </div>
            </label>

            <label className="crmField">
              <span className="crmField__label">Phone Number</span>
              <div className="crmControlIcon">
                <Phone className="crmControlIcon__icon" size={16} strokeWidth={2} />
                <input className="crmControl crmControl--padLeft" placeholder="Enter your phone number" />
              </div>
            </label>

            <label className="crmField">
              <span className="crmField__label">Password</span>
              <div className="crmAuth__pw">
                <div className="crmControlIcon">
                  <Lock className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" type="password" placeholder="Create a password" />
                </div>
                <Eye className="crmAuth__pwEye" size={16} strokeWidth={2} aria-hidden="true" />
              </div>
            </label>

            <label className="crmField">
              <span className="crmField__label">Confirm Password</span>
              <div className="crmAuth__pw">
                <div className="crmControlIcon">
                  <Lock className="crmControlIcon__icon" size={16} strokeWidth={2} />
                  <input className="crmControl crmControl--padLeft" type="password" placeholder="Confirm your password" />
                </div>
                <Eye className="crmAuth__pwEye" size={16} strokeWidth={2} aria-hidden="true" />
              </div>
            </label>

            <label className="crmAuth__remember">
              <input type="checkbox" />
              <span>
                I agree to the <span className="crmAuth__terms">Terms &amp; Conditions</span>
              </span>
            </label>

            <button
              type="button"
              className="crmAuth__primaryBtn"
              onClick={() => {
                onAuthed();
                navigate("/", { replace: true });
              }}
            >
              Create Account
            </button>

            <div className="crmAuth__or">OR</div>

            <button type="button" className="crmAuth__googleBtn">
              <span className="crmAuth__googleMark" aria-hidden="true">
                G
              </span>
              Sign up with Google
            </button>

            <div className="crmAuth__switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
