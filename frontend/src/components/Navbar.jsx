import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Ledger' },
  { to: '/add-pet', label: 'Intake' },
  { to: '/adopt', label: 'Adopt' },
  { to: '/requests', label: 'Requests' },
  { to: '/reports', label: 'Reports' }
];

export default function Navbar() {
  return (
    <div className="topbar">
      <div className="brand">
        <span className="brand-mark">PetFinder</span>
        <span className="brand-sub">Shelter Records Office</span>
      </div>
      <div className="tabs">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
