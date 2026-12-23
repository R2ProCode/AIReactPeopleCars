import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { post } from '../components/api';
import Icon from '../components/Icon';
import { ErrorMessage, Loading } from '../components/Feedback';
import usePersonCars from '../components/usePersonCars';

export default function AddCar() {
    const { id } = useParams();
    const { person, loading, error: loadError } = usePersonCars(id);
    const [make, setMake] = useState('');
    const [model, setModel] = useState('');
    const [year, setYear] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();
    async function submit(e) {
        e.preventDefault();
        if (!make.trim() || !model.trim()) { setError('Enter a make and model.'); return; }
        setSaving(true); setError('');
        try { await post(`/people/${encodeURIComponent(id)}/cars`, { make: make.trim(), model: model.trim(), year: Number(year) }); navigate('/'); }
        catch (err) { setError(err.message); setSaving(false); }
    }
    return (
        <div className="form-page">
            <Link className="back-link" to="/"><Icon name="back" /> People directory</Link>
            <div className="eyebrow"><span className="eyebrow-line" /> VEHICLES</div>
            <h1>Add car</h1>
            {loading ? <Loading /> : loadError ? <ErrorMessage error={loadError} /> : person && <>
                <p className="page-description">Add a vehicle to {person.firstName} {person.lastName}’s list.</p>
                <form className="panel form-panel" onSubmit={submit}>
                    <h2>Vehicle details</h2>
                    <label className="form-label" htmlFor="make">Make</label>
                    <input id="make" className="form-control" value={make} onChange={e => setMake(e.target.value)} placeholder="e.g. Toyota" required maxLength={80} />
                    <label className="form-label" htmlFor="model">Model</label>
                    <input id="model" className="form-control" value={model} onChange={e => setModel(e.target.value)} placeholder="e.g. Camry" required maxLength={80} />
                    <label className="form-label" htmlFor="year">Year</label>
                    <input id="year" className="form-control" type="number" min="1886" max="2100" step="1" value={year} onChange={e => setYear(e.target.value)} placeholder="e.g. 2024" required />
                    <ErrorMessage error={error} />
                    <div className="form-actions"><button className="btn btn-primary action-button" disabled={saving}>{saving ? 'Saving…' : 'Add car'}</button><Link className="btn btn-outline-secondary" to="/">Cancel</Link></div>
                </form>
            </>}
        </div>
    );
}
