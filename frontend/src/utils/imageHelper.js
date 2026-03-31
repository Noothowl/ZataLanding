const API_URL = import.meta.env.VITE_API_URL;

export const getImageUrl = (filename) => {
    if (!filename) return 'not-found.png';
    if (filename.startsWith('http://')) return filename;

    return `${API_URL}/media/${filename}`;
}