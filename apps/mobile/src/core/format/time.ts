const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' });

export const formatTime = (timestamp: number) => time.format(new Date(timestamp));
