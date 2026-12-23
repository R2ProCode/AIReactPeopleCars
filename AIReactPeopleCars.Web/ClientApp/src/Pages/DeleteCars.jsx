import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../components/api';
import Icon from '../components/Icon';
import SearchField from '../components/SearchField';
import { ErrorMessage, Loading } from '../components/Feedback';
import usePersonCars from '../components/usePersonCars';

export default function DeleteCars() {
    const { id } = useParams();
    const { person, loading, error: loadError } = usePersonCars(id);
    const [search, setSearch] = useState('');
    const [error, setError] = useState('');
    const [deleting, setDeleting] = useState(false);
    const navigate = useNavigate();
    const term = search.trim().toLowerCase();
    const cars = (person?.cars ?? []).filter(car =>
        [car.make, car.model, String(car.year)].some(value => value.toLowerCase().includes(term)));
    async function deleteAll() {
        setDeleting(true); setError('');
        try {
            await api(`/people/${encodeURIComponent(id)}/cars`, { method: 'DELETE' });
            navigate('/');
        } catch (err) { setError(err.message); setDeleting(false); }
    }
    return (
        <div>
            <Link className="back-link" to="/"><Icon name="back" /> People directory</Link>
            <div className="eyebrow"><span className="eyebrow-line" /> VEHICLES</div>
            <h1>Delete cars</h1>
            {loading ? <Loading /> : loadError ? <ErrorMessage error={loadError} /> : person && <>
                <p className="page-description">Review the cars belonging to {person.firstName} {person.lastName}.</p>
                <section className="panel" aria-labelledby="cars-title">
                    <div className="panel-toolbar">
                        <div className="panel-title"><span className="section-icon"><Icon name="car" /></span>
                            <div><h2 id="cars-title">{person.firstName} {person.lastName}’s cars</h2><p>{person.cars.length} cars in total</p></div>
                        </div>
                        <SearchField value={search} onChange={setSearch} label="Search cars" placeholder="Search make, model or year" />
                    </div>
                    <div className="table-wrap">
                        <table className="directory-table">
                            <thead><tr><th scope="col">Make</th><th scope="col">Model</th><th scope="col">Year</th></tr></thead>
                            <tbody>{cars.map(car => <tr key={car.id}><td>{car.make}</td><td>{car.model}</td><td>{car.year}</td></tr>)}</tbody>
                        </table>
                        {cars.length === 0 && <div className="empty-state compact"><h3>{term ? 'No matching cars' : 'No cars yet'}</h3><p>{term ? 'Try another search or clear the search field.' : 'This person has no cars to delete.'}</p></div>}
                    </div>
                    <div className="panel-footer">Showing {cars.length} of {person.cars.length} cars</div>
                </section>
                <section className="confirm-panel">
                    <span className="confirm-icon"><Icon name="trash" /></span>
                    <div>
                        <h2>Are you sure you want to delete all cars?</h2>
                        <p>This will permanently delete all {person.cars.length} cars for {person.firstName} {person.lastName}, including cars outside the current search.</p>
                        <ErrorMessage error={error} />
                        <div className="form-actions">
                            <button className="btn btn-danger" onClick={deleteAll} disabled={deleting || person.cars.length === 0}>{deleting ? 'Deleting…' : 'Yes, delete all'}</button>
                            <Link className="btn btn-outline-secondary" to="/">No, cancel</Link>
                        </div>
                    </div>
                </section>
            </>}
        </div>
    );
}
