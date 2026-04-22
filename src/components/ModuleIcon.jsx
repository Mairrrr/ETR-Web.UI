function ModuleIcon({ type }) {
  switch (type) {
    case 'analytics':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19.5V5.5" />
          <path d="M9 19.5V10.5" />
          <path d="M14 19.5V13.5" />
          <path d="M19 19.5V8.5" />
          <path d="M3.5 19.5H20.5" />
        </svg>
      );
    case 'people':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="8" cy="8" r="2.5" />
          <circle cx="16" cy="9" r="2.5" />
          <path d="M4.5 18.5V16.5C4.5 14.8431 5.84315 13.5 7.5 13.5H8.5C10.1569 13.5 11.5 14.8431 11.5 16.5V18.5" />
          <path d="M12.5 18.5V17C12.5 15.6193 13.6193 14.5 15 14.5H17C18.3807 14.5 19.5 15.6193 19.5 17V18.5" />
        </svg>
      );
    case 'inventory':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 4.5H14L18 8.5V19.5H6V4.5Z" />
          <path d="M14 4.5V8.5H18" />
          <path d="M9 13L11 15L15.5 10.5" />
        </svg>
      );
    case 'wallet':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 7.5V5.5L17 5.5" />
          <path d="M5 8.5H18.5V18.5H5.5C4.67157 18.5 4 17.8284 4 17V10C4 9.17157 4.67157 8.5 5.5 8.5H5Z" />
          <path d="M14.5 13.5H19.5V10.5H14.5C13.6716 10.5 13 11.1716 13 12C13 12.8284 13.6716 13.5 14.5 13.5Z" />
        </svg>
      );
    case 'cashflow':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 6.5H7C5.34315 6.5 4 7.84315 4 9.5V14.5C4 16.1569 5.34315 17.5 7 17.5H10" />
          <path d="M8 4.5L4 8.5L8 12.5" />
          <path d="M14 17.5H17C18.6569 17.5 20 16.1569 20 14.5V9.5C20 7.84315 18.6569 6.5 17 6.5H14" />
          <path d="M16 11.5L20 15.5L16 19.5" />
        </svg>
      );
    case 'calculator':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
          <path d="M8 7.5H16" />
          <path d="M8 11.5H10" />
          <path d="M12 11.5H14" />
          <path d="M16 11.5H16.01" />
          <path d="M8 15.5H10" />
          <path d="M12 15.5H14" />
          <path d="M16 15.5H16.01" />
          <path d="M8 19.5H10" />
          <path d="M12 19.5H14" />
          <path d="M16 19.5H16.01" />
        </svg>
      );
    case 'truck':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 6.5H13V16.5H4V6.5Z" />
          <path d="M13 9.5H17L20 12.5V16.5H13V9.5Z" />
          <circle cx="8" cy="17.5" r="1.8" />
          <circle cx="17" cy="17.5" r="1.8" />
        </svg>
      );
    case 'team':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="7" r="2.5" />
          <circle cx="6.5" cy="10" r="2" />
          <circle cx="17.5" cy="10" r="2" />
          <path d="M8.5 18.5V16.5C8.5 14.8431 9.84315 13.5 11.5 13.5H12.5C14.1569 13.5 15.5 14.8431 15.5 16.5V18.5" />
          <path d="M2.8 18.5V17.3C2.8 15.9193 3.91929 14.8 5.3 14.8H7" />
          <path d="M21.2 18.5V17.3C21.2 15.9193 20.0807 14.8 18.7 14.8H17" />
        </svg>
      );
    default:
      return null;
  }
}

export default ModuleIcon;
