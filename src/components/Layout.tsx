import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { House, PawPrint, Siren } from 'lucide-react';
import { useStore } from '../state/store';
import { Modal, useToast } from './ui';

export function Layout() {
  const { dispatch } = useStore();
  const toast = useToast();
  const nav = useNavigate();
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="logo" aria-label="PetCheck home">
            <span className="logo-mark">
              <PawPrint size={21} aria-hidden="true" />
            </span>
            PetCheck
          </Link>
          <nav className="nav" aria-label="Main">
            <NavLink to="/" end>
              <House size={18} aria-hidden="true" />
              <span className="label">Home</span>
            </NavLink>
            <NavLink to="/pets">
              <PawPrint size={18} aria-hidden="true" />
              <span className="label">My pets</span>
            </NavLink>
          </nav>
          <span className="spacer" />
          <Link to="/emergency" className="btn emergency-btn">
            <Siren size={19} aria-hidden="true" />
            <span className="label">Emergency</span>
          </Link>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <span>PetCheck prototype · SFWRENG 4HC3 · Clinics and pets are sample data.</span>
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(true)}>
            Reset demo data
          </button>
        </div>
      </footer>
      {confirmReset && (
        <Modal
          title="Reset demo data?"
          onClose={() => setConfirmReset(false)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  dispatch({ type: 'reset' });
                  setConfirmReset(false);
                  nav('/');
                  toast('Demo data reset');
                }}
              >
                Reset
              </button>
            </>
          }
        >
          <p>This brings back the sample pets (Max, Luna and Bobby) and deletes the pets, checks, log entries and reminders you added.</p>
        </Modal>
      )}
    </div>
  );
}
