
import './App.css';
import GroupMaster from './Pages/Group';
import RoleMaster from './Pages/Role';
import CategoryTableMaster from './Pages/CategoryTable';
import CategoryTypeMaster from './Pages/CategoryType';
import Header from './Components/Header';
import Sidebar from './Components/Sidebar';
import Breadcrumbs from './Components/Breadcrumbs';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />

      <div className="app-body">
        <Sidebar />

        <main className="app-content">
          <Breadcrumbs />
          <Routes>
            <Route path="/" element={<GroupMaster />} />
            {/* Placeholder routes for future masters - components implemented where available */}
            <Route path="/role" element={<RoleMaster />} />
            <Route path="/category-type" element={<CategoryTypeMaster />} />
            <Route path="/category-table" element={<CategoryTableMaster />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}


export default App;
