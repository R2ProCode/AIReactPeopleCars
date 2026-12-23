import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import AddPerson from './Pages/AddPerson';
import AddCar from './Pages/AddCar';
import DeleteCars from './Pages/DeleteCars';
import './Styles/app.css';

export default function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/people/add" element={<AddPerson />} />
                <Route path="/people/:id/cars/add" element={<AddCar />} />
                <Route path="/people/:id/cars/delete" element={<DeleteCars />} />
                <Route path="*" element={<p>Page not found.</p>} />
            </Routes>
        </Layout>
    );
}
