"use client"

interface Category {
  id: string
  name: string
  icon: string
}

interface CategoryFilterProps {
  categories: Category[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function CategoryFilter({ categories, selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-text-dark mb-3">Categorías</h3>
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-300 ${
              selectedCategory === category.id
                ? "bg-primary text-white shadow-agrotech"
                : "bg-gray-50 text-text-dark hover:bg-light-green hover:-translate-y-1"
            }`}
          >
            <span className="text-lg">{category.icon}</span>
            <span className="font-medium">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
