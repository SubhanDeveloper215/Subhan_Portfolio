import Icon from "./Icon.jsx";
import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="footer">
      <svg className="footer__hills" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150 130 70l90 60 150-110 120 95 110-60 160 105 130-85 120 70 150-120 130 100 150-65v200H0Z" />
        <path d="M0 200 160 130l130 55 170-85 150 80 180-60 140 65 170-90 160 85 180-50v130H0Z" />
        <path d="M0 225c200-50 380-40 560-15s380 20 560-10 240-20 320-5v65H0Z" />
      </svg>
      <div className="footer__row">
        <span>{profile.name}</span>
        <a href="#top">
          Back to the top <Icon name="up" size={16} />
        </a>
      </div>
    </footer>
  );
}
