/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface MarketplaceFiltersProps {
  onSearch: (search: string) => void;
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  type: string;
  grade: string;
  caratRange: string;
  sort: string;
}

function MarketplaceFilters({ onSearch, onFilterChange }: MarketplaceFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    type: 'all',
    grade: 'all',
    caratRange: 'all',
    sort: 'latest'
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const applyFilters = () => {
    onFilterChange(filters);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-heading font-bold text-foreground">
          Gemstone <span className="text-primary">Marketplace</span>
        </h2>
        <div className="flex space-x-4">
          <form onSubmit={handleSearch} className="relative">
            <Input
              type="text"
              placeholder="Search gemstones..."
              className="pl-10 pr-4 py-2 bg-secondary border-secondary focus:border-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          </form>
          <Button
            variant="outline"
            className="hidden md:flex items-center border-secondary hover:border-primary"
          >
            <Filter className="mr-2 h-4 w-4 text-primary" />
            <span>Filter</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Select
          value={filters.type}
          onValueChange={(value) => handleFilterChange('type', value)}
        >
          <SelectTrigger className="bg-secondary border-secondary">
            <SelectValue placeholder="All Gemstones" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Gemstones</SelectItem>
            <SelectItem value="diamond">Diamonds</SelectItem>
            <SelectItem value="sapphire">Sapphires</SelectItem>
            <SelectItem value="ruby">Rubies</SelectItem>
            <SelectItem value="emerald">Emeralds</SelectItem>
            <SelectItem value="amethyst">Amethysts</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.grade}
          onValueChange={(value) => handleFilterChange('grade', value)}
        >
          <SelectTrigger className="bg-secondary border-secondary">
            <SelectValue placeholder="All Grades" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Grades</SelectItem>
            <SelectItem value="AAA">AAA</SelectItem>
            <SelectItem value="AA">AA</SelectItem>
            <SelectItem value="A">A</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.caratRange}
          onValueChange={(value) => handleFilterChange('caratRange', value)}
        >
          <SelectTrigger className="bg-secondary border-secondary">
            <SelectValue placeholder="All Carats" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Carats</SelectItem>
            <SelectItem value="lt1">&lt; 1 carat</SelectItem>
            <SelectItem value="1-3">1-3 carats</SelectItem>
            <SelectItem value="3-5">3-5 carats</SelectItem>
            <SelectItem value="gt5">&gt; 5 carats</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.sort}
          onValueChange={(value) => handleFilterChange('sort', value)}
        >
          <SelectTrigger className="bg-secondary border-secondary">
            <SelectValue placeholder="Latest Added" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="latest">Latest Added</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="popular">Most Popular</SelectItem>
          </SelectContent>
        </Select>

        <Button 
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={applyFilters}
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
}

export default MarketplaceFilters;
