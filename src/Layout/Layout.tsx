import Header from './Header';
import { Outlet } from 'react-router';

const Layout = () => {
    return (
        <div>
            <Header />
            <main className="app-main">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
