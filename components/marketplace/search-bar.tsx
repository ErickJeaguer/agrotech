"use client"

interface SearchBarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  return (
    <div className="mb-8">
      <div className="relative">
        <input
          type="text"
          placeholder="Buscar productos, vendedores o categorías..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full p-4 pl-12 pr-4 border-2 border-border rounded-2xl text-lg focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10 transition-all duration-300"
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-light">
          <span className="text-xl">🔍</span>
        </div>
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-light hover:text-text-dark transition-colors"
          >
            <span className="text-xl">✕</span>
          </button>
        )}
      </div>
    </div>
  )
}
