export const CAT_COLORS: Record<string, { fg: string; bg: string; ring: string; solid: string; label: string }> = {
  nutrition:  { fg: 'text-[#3a5130]', bg: 'bg-[#e1ead6]', ring: 'ring-[#c9d8b9]', solid: 'bg-[#5a7a48]', label: 'Nutrition' },
  sport:      { fg: 'text-[#7a4d1f]', bg: 'bg-[#f6dccd]', ring: 'ring-[#ecb9a0]', solid: 'bg-[#cf9a4a]', label: 'Sport' },
  maternite:  { fg: 'text-[#84293a]', bg: 'bg-[#f5dfdb]', ring: 'ring-[#ebbfb8]', solid: 'bg-[#b8543a]', label: 'Maternité' },
  mental:     { fg: 'text-[#22324b]', bg: 'bg-[#dfe3ee]', ring: 'ring-[#c0c8dc]', solid: 'bg-[#4e5f87]', label: 'Santé mentale' },
  prevention: { fg: 'text-[#2e3c5b]', bg: 'bg-[#dfe3ee]', ring: 'ring-[#c0c8dc]', solid: 'bg-[#22324b]', label: 'Prévention' },
  tradition:  { fg: 'text-[#5c3a19]', bg: 'bg-[#f4e8cb]', ring: 'ring-[#ead09c]', solid: 'bg-[#dfb56f]', label: 'Tradition' },
};

export const cat = (id: string) => CAT_COLORS[id] ?? CAT_COLORS.prevention;
