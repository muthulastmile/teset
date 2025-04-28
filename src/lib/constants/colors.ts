export const colors = {
  primary: {
    from: '#4120a9',    // Deep purple
    to: '#37255b',      // Dark purple
  },
  orange: {
    from: '#FF8138',    // Vibrant orange
    to: '#FFB938',      // Warm yellow
    hover: {
      from: '#FF9852',  // Lighter orange
      to: '#FFC252',    // Lighter yellow
    },
    shadow: 'rgba(255, 129, 56, 0.2)'
  },
  button: {
    // Primary gradient (Modern indigo to purple)
    from: '#4F46E5',    // Rich indigo
    via: '#7C3AED',     // Vibrant purple
    to: '#6366F1',      // Bright indigo
    
    // Hover state colors
    hoverFrom: '#4338CA', // Deeper indigo
    hoverVia: '#6D28D9',  // Deep purple
    hoverTo: '#5558DD',   // Deep indigo
    
    // Accent colors for effects
    shine: 'rgba(255, 255, 255, 0.1)',
    glow: 'rgba(99, 102, 241, 0.15)',
  }
} as const;