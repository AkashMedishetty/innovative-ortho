import { extractFilterOptions } from "@/lib/extractFilterOptions";
import { Innovation } from "@/types";

const makeInnovation = (
  overrides: Partial<Innovation> = {}
): Innovation => ({
  id: "test-001",
  name: "Test Innovation",
  description: "A test innovation",
  innovator: "Dr. Test",
  department: "Test Dept",
  category: "Instruments",
  specifications: {},
  images: ["/placeholder.jpg"],
  ...overrides,
});

describe("extractFilterOptions", () => {
  it("returns empty arrays for an empty dataset", () => {
    const result = extractFilterOptions([]);
    expect(result).toEqual({
      categories: [],
      departments: [],
      innovators: [],
    });
  });

  it("extracts unique categories from innovations", () => {
    const innovations = [
      makeInnovation({ category: "Instruments" }),
      makeInnovation({ category: "Techniques" }),
      makeInnovation({ category: "Instruments" }),
      makeInnovation({ category: "Research" }),
    ];
    const result = extractFilterOptions(innovations);
    expect(result.categories).toEqual(["Instruments", "Techniques", "Research"]);
  });

  it("extracts unique departments from innovations", () => {
    const innovations = [
      makeInnovation({ department: "Spine Surgery" }),
      makeInnovation({ department: "Sports Medicine" }),
      makeInnovation({ department: "Spine Surgery" }),
    ];
    const result = extractFilterOptions(innovations);
    expect(result.departments).toEqual(["Spine Surgery", "Sports Medicine"]);
  });

  it("extracts unique innovators from innovations", () => {
    const innovations = [
      makeInnovation({ innovator: "Dr. A" }),
      makeInnovation({ innovator: "Dr. B" }),
      makeInnovation({ innovator: "Dr. A" }),
    ];
    const result = extractFilterOptions(innovations);
    expect(result.innovators).toEqual(["Dr. A", "Dr. B"]);
  });

  it("handles a single innovation", () => {
    const innovations = [
      makeInnovation({
        category: "Implants",
        department: "Joint Replacement",
        innovator: "Dr. Solo",
      }),
    ];
    const result = extractFilterOptions(innovations);
    expect(result).toEqual({
      categories: ["Implants"],
      departments: ["Joint Replacement"],
      innovators: ["Dr. Solo"],
    });
  });
});
