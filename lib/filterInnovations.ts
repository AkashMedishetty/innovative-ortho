import { Innovation, ActiveFilters } from "@/types";

export function filterInnovations(
  innovations: Innovation[],
  query: string,
  filters: ActiveFilters
): Innovation[] {
  return innovations.filter((innovation) => {
    const matchesSearch =
      query === "" ||
      innovation.name.toLowerCase().includes(query.toLowerCase()) ||
      innovation.description.toLowerCase().includes(query.toLowerCase()) ||
      innovation.category.toLowerCase().includes(query.toLowerCase());

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(innovation.category);

    const matchesDepartment =
      filters.departments.length === 0 ||
      filters.departments.includes(innovation.department);

    const matchesInnovator =
      filters.innovators.length === 0 ||
      filters.innovators.includes(innovation.innovator);

    return matchesSearch && matchesCategory && matchesDepartment && matchesInnovator;
  });
}
