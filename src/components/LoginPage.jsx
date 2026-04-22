import ModuleIcon from './ModuleIcon';
import { modules } from '../data/modules';
import '../styles/login-page.css';

function LoginPage() {
  return (
    <main className="login-shell">
      <div className="background-strip background-strip-left" />
      <div className="background-strip background-strip-center" />
      <div className="background-strip background-strip-right" />

      <section className="login-card">
        <div className="info-panel">
          <h1>ETR BUSINESS SUITE</h1>

          <ul className="module-list">
            {modules.map((module) => (
              <li key={module.label}>
                <span className="module-icon">
                  <ModuleIcon type={module.icon} />
                </span>
                <span>{module.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sign-in-panel">
          <div className="sign-in-box">
            <h2>SIGN IN</h2>

            <form className="sign-in-form">
              <label className="input-wrap">
                <span>Email Address</span>
                <input type="email" defaultValue="rizalynbirung04@gmail.com" />
              </label>

              <label className="input-wrap">
                <span>Password</span>
                <input type="password" defaultValue="password" />
              </label>

              <button type="submit">Sign In</button>
            </form>

            <div className="account-links">
              <a href="#forgot-password">Forgot your password?</a>
              <a href="#sign-up">Sign Up</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
