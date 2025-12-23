import { NavLink, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <header className='site-header'>
        <nav className='nav'>
          <NavLink
            to='/'
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to='/todo-list'
            state={{ from: 'homePage' }}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Туду Ліст
          </NavLink>
          <NavLink
            to='/about'
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Про застосунок
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className='site-footer'>All rights 2025</footer>
    </>
  );
};

export default Layout;
