export const generateInitials = (name) => {
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return '--'; // Default for empty/invalid name
    }
  
    const nameParts = name.trim().split(' ').filter(part => part.length > 0); // Split and remove empty parts
  
    if (nameParts.length === 0) {
        return '--';
    }
  
    if (nameParts.length === 1) {
      // Use first two letters if only one name part
      return nameParts[0].substring(0, 2).toUpperCase();
    }
  
    // Use first letter of the first part and first letter of the last part
    const firstInitial = nameParts[0][0];
    const lastInitial = nameParts[nameParts.length - 1][0];
    return `${firstInitial}${lastInitial}`.toUpperCase();
  };
  
  export const getDeterministicColor = (name) => {
    // Palette of Tailwind background colors (choose colors that contrast well with white text)
    const colorPalette = [
      'bg-red-500',
      'bg-orange-500',
      'bg-amber-500',
      'bg-emerald-500',
      'bg-teal-500',
      'bg-cyan-500',
      'bg-sky-500',
      'bg-blue-600',
      'bg-indigo-500',
      'bg-violet-600',
      'bg-purple-600',
      'bg-fuchsia-600',
      'bg-pink-600',
      'bg-rose-500',
      'bg-green-600', // Added Riskinn primary vicinity
      'bg-[#00906D]', // Added exact Riskinn primary
      'bg-lime-600',
    ];
  
    if (!name || name.trim().length === 0) {
      return colorPalette[0]; // Default color for empty name
    }
  
    // Simple deterministic hash: sum character codes
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
      hash = hash & hash; // Convert to 32bit integer
    }
  
    const index = Math.abs(hash) % colorPalette.length;
    return colorPalette[index];
  };