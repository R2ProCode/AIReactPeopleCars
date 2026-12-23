import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { post } from '../components/api';
import Icon from '../components/Icon';
import { ErrorMessage } from '../components/Feedback';

export default function AddPerson() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();
    async function submit(e) {
        e.preventDefault();
        if (!firstName.trim() || !lastName.trim() || age === '' || !Number.isInteger(Number(age)) || Number(age) < 0 || Number(age) > 120) {
            setError('Enter a first name, last name, and a whole-number age between 0 and 120.');
            return;
        }
        setSaving(true); setError('');
        try { await post('/people', { firstName: firstName.trim(), lastName: lastName.trim(), age: Number(age) }); navigate('/'); }
        catch (err) { setError(err.message); setSaving(false); }
    }
    return (
        <div className="form-page">
            <Link className="back-link" to="/"><Icon name="back" /> People directory</Link>
            <div className="eyebrow"><span className="eyebrow-line" /> DIRECTORY</div>
            <h1>Add person</h1>
            <p className="page-description">Create a person to associate cars with.</p>
            <form className="panel form-panel" onSubmit={submit}>
                <h2>Person details</h2>
                <label className="form-label" htmlFor="firstName">First name</label>
                <input id="firstName" className="form-control" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Enter first name" required maxLength={120} />
                <label className="form-label" htmlFor="lastName">Last name</label>
                <input id="lastName" className="form-control" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Enter last name" required maxLength={120} />
                <label className="form-label" htmlFor="age">Age</label>
                <input id="age" className="form-control" type="number" min="0" max="120" step="1" value={age} onChange={e => setAge(e.target.value)} placeholder="Enter age" required />
                <ErrorMessage error={error} />
                <div className="form-actions"><button className="btn btn-primary action-button" disabled={saving}>{saving ? 'Saving…' : 'Add person'}</button><Link className="btn btn-outline-secondary" to="/">Cancel</Link></div>
            </form>
        </div>
    );
}
