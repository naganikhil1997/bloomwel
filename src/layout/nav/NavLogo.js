import React from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_PATHS } from 'config.js';

const NavLogo = () => {
  return (
    <div className="relative">
      <Link to={DEFAULT_PATHS.APP}>
        <div className="img" />
      </Link>
    </div>
  );
};
export default React.memo(NavLogo);
