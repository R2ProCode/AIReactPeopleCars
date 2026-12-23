export function Loading() {
    return <div className="feedback" role="status"><span className="spinner-border spinner-border-sm" /> Loading…</div>;
}

export function ErrorMessage({ error }) {
    return error ? <div className="error-message" role="alert">{error}</div> : null;
}
