'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Category } from '@/types/product';

interface FilterState {
  search: string;
  category: string;
  priceMin: string;
  priceMax: string;
}

interface ProductFiltersProps {
  categories?: Category[];
  onFilter?: (filters: FilterState) => void;
}

export default function ProductFilters({ 
  categories = [], 
  onFilter = () => {} 
}: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    priceMin: '',
    priceMax: ''
  });

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      onFilter(filters);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters, onFilter]);

  const handleSearchChange = (value: string) => {
    setFilters(prev => ({ ...prev, search: value }));
  };

  const handleCategoryChange = (value: string) => {
    setFilters(prev => ({ ...prev, category: value }));
  };

  const handlePriceMinChange = (value: string) => {
    // Validate price input
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setFilters(prev => ({ ...prev, priceMin: value }));
    }
  };

  const handlePriceMaxChange = (value: string) => {
    // Validate price input
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setFilters(prev => ({ ...prev, priceMax: value }));
    }
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
      
      {/* Search Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Search</label>
        <Input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Category Select */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Category</label>
        <Select value={filters.category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Price Range</label>
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Min price"
            value={filters.priceMin}
            onChange={(e) => handlePriceMinChange(e.target.value)}
            className="flex-1"
          />
          <Input
            type="text"
            placeholder="Max price"
            value={filters.priceMax}
            onChange={(e) => handlePriceMaxChange(e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
}