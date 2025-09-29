"use client"

interface PriceRange {
  min: number
  max: number
}

interface PriceFilterProps {
  priceRange: PriceRange
  onPriceChange: (range: PriceRange) => void
}

export function PriceFilter({ priceRange, onPriceChange }: PriceFilterProps) {
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-text-dark mb-3">Rango de Precio</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-text-medium mb-1">Mínimo</label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={priceRange.min}
              onChange={(e) => onPriceChange({ ...priceRange, min: Number(e.target.value) })}
              className="w-full p-2 border border-border rounded-lg focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-text-medium mb-1">Máximo</label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={priceRange.max}
              onChange={(e) => onPriceChange({ ...priceRange, max: Number(e.target.value) })}
              className="w-full p-2 border border-border rounded-lg focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Quick Price Filters */}
        <div className="space-y-2">
          <button
            onClick={() => onPriceChange({ min: 0, max: 5 })}
            className="w-full text-left p-2 text-sm text-text-medium hover:text-primary hover:bg-light-green rounded-lg transition-colors"
          >
            Menos de $5
          </button>
          <button
            onClick={() => onPriceChange({ min: 5, max: 15 })}
            className="w-full text-left p-2 text-sm text-text-medium hover:text-primary hover:bg-light-green rounded-lg transition-colors"
          >
            $5 - $15
          </button>
          <button
            onClick={() => onPriceChange({ min: 15, max: 50 })}
            className="w-full text-left p-2 text-sm text-text-medium hover:text-primary hover:bg-light-green rounded-lg transition-colors"
          >
            Más de $15
          </button>
        </div>
      </div>
    </div>
  )
}
