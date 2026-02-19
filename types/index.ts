export interface Innovation {
  id: string;
  name: string;
  description: string;
  innovator: string;
  department: string;
  category: string;
  specifications: Record<string, string>;
  images: string[];
}

export interface ActiveFilters {
  categories: string[];
  departments: string[];
  innovators: string[];
}

export interface FilterOptions {
  categories: string[];
  departments: string[];
  innovators: string[];
}

export interface CatalogState {
  searchQuery: string;
  activeFilters: ActiveFilters;
  viewMode: "grid" | "list";
}
