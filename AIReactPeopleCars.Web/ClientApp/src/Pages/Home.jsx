import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../components/api';
import Icon from '../components/Icon';
import SearchField from '../components/SearchField';
import { ErrorMessage, Loading } from '../components/Feedback';

export default function Home() {
    const [people, setPeople] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        api('/people', { signal: controller.signal }).then(setPeople)
            .catch(e => { if (e.name !== 'AbortError') setError(e.message); })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, []);
    const filtered = people.filter(p => `${p.firstName} ${p.lastName}`.toLowerCase().includes(search.trim().toLowerCase()));
    return (
        <>
            <div className="page-heading">
                <div>
                    <div className="eyebrow"><span className="eyebrow-line" /> DIRECTORY</div>
                    <h1>People</h1>
                    <p>Manage people and the vehicles associated with them.</p>
                </div>
                <Link to="/people/add" className="btn btn-primary action-button"><Icon name="plus" /> Add person</Link>
            </div>
            <section className="panel" aria-labelledby="directory-title">
                <div className="panel-toolbar">
                    <div className="panel-title"><span className="section-icon"><Icon name="people" /></span>
                        <div><h2 id="directory-title">People directory</h2><p>{loading ? 'Loading records' : `${people.length} people in directory`}</p></div>
                    </div>
                    <SearchField value={search} onChange={setSearch} label="Search people" placeholder="Search by name" />
                </div>
                <ErrorMessage error={error} />
                {loading ? <Loading /> : !error && (
                    <div className="table-wrap">
                        <table className="directory-table">
                            <thead><tr><th scope="col">Person</th><th scope="col">Age</th><th scope="col">Car count</th><th scope="col">Add car</th><th scope="col">Delete cars</th></tr></thead>
                            <tbody>
                                {filtered.map(person => (
                                    <tr key={person.id}>
                                        <td><div className="person-cell"><span className="avatar">{person.firstName.charAt(0).toUpperCase()}</span><span>{person.firstName} {person.lastName}</span></div></td>
                                        <td>{person.age}</td>
                                        <td><span className="count-badge"><Icon name="car" /> {person.carCount}</span></td>
                                        <td><Link className="table-action" to={`/people/${person.id}/cars/add`}><Icon name="plus" /> Add car</Link></td>
                                        <td><Link className="table-action danger-link" to={`/people/${person.id}/cars/delete`}><Icon name="trash" /> Delete cars</Link></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filtered.length === 0 && <div className="empty-state"><span className="empty-icon"><Icon name="people" /></span>
                            <h3>{search ? 'No matching people' : 'No people yet'}</h3>
                            <p>{search ? 'Try another name or clear your search.' : 'Add a person to start building your directory.'}</p>
                            {!search && <Link to="/people/add" className="btn btn-primary action-button"><Icon name="plus" /> Add person</Link>}
                        </div>}
                    </div>
                )}
                {!loading && !error && <div className="panel-footer">Showing {filtered.length} of {people.length} people</div>}
            </section>
        </>
    );
}
