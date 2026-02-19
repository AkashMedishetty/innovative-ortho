import { Innovation, FilterOptions } from "@/types";

export function extractFilterOptions(innovations: Innovation[]): FilterOptions {
  return {
    categories: [...new Set(innovations.map((i) => i.category))],
    departments: [...new Set(innovations.map((i) => i.department))],
    innovators: [...new Set(innovations.map((i) => i.innovator))],
  };
}
