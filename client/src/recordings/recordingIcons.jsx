// Line icons for the recordings pages. They draw in currentColor, so they follow the light and dark themes.
const Icon = ({ children, className = 'recording-icon' }) => <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>;

export const PlayIcon = props => <Icon {...props}><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" /></Icon>;
export const ExternalIcon = props => <Icon {...props}><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Icon>;
export const CalendarIcon = props => <Icon {...props}><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></Icon>;
export const BackIcon = props => <Icon {...props}><path d="M15 6l-6 6 6 6" /></Icon>;
