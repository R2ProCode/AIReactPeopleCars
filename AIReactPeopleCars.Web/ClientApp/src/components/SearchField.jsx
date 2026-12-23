import Icon from './Icon';

export default function SearchField({ value, onChange, label, placeholder }) {
    return (
        <div className="search-field">
            <Icon name="search" />
            <input type="search" aria-label={label} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
            <button type="button" className="clear-button" onClick={() => onChange('')} disabled={!value}>Clear</button>
        </div>
    );
}
