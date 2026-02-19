import { filterInnovations } from "@/lib/filterInnovations";
import { Innovation, ActiveFilters } from "@/types";

const emptyFilters: ActiveFilters = {
  categories: [],
  departments: [],
  innovators: [],
};

const makeInnovation = (
  overrides: Partial<Innovation> & { id: string }
): Innovation => ({
  name: "Default",
  description: "Default description",
  innovator: "Dr. Default",
  department: "Default Dept",
  category: "Default",
  specifications: {},
  images: ["/placeholder.jpg"],
  ...overrides,
});

const sampleInnovations: Innovation[] = [
  makeInnovation({
    id: "1",
    name: "Adaptive Bone Plate",
    description: "A fixation plate for fractures",
    category: "Instruments",
    department: "Trauma",
    innovator: "Dr. A",
  }),
  makeInnovation({
    id: "2",
    name: "ACL Repair Technique",
    description: "Minimally invasive ligament reconstruction",
    category: "Techniques",
    department: "Sports Medicine",
    innovator: "Dr. B",
  }),
  makeInnovation({
    id: "3",
    name: "Spinal Cage",
    description: "Bioactive ceramic implant for spinal fusion",
    category: "Implants",
    department: "Spine Surgery",
    innovator: "Dr. C",
  }),
  makeInnovation({
    id: "4",
    name: "Fracture AI System",
    description: "Deep learning fracture classification",
    category: "Research",
    department: "Trauma",
    innovator: "Dr. A",
  }),
];

describe("filterInnovations", () => {
  describe("search query", () => {
    it("returns all innovations when query is empty", () => {
      const result = filterInnovations(sampleInnovations, "", emptyFilters);
      expect(result).toHaveLength(4);
    });

    it("matches by name (case-insensitive)", () => {
      const result = filterInnovations(sampleInnovations, "adaptive", emptyFilters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("1");
    });

    it("matches by description (case-insensitive)", () => {
      const result = filterInnovations(sampleInnovations, "deep learning", emptyFilters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("4");
    });

    it("matches by category (case-insensitive)", () => {
      const result = filterInnovations(sampleInnovations, "TECHNIQUES", emptyFilters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("2");
    });

    it("returns empty array when no innovations match", () => {
      const result = filterInnovations(sampleInnovations, "nonexistent", emptyFilters);
      expect(result).toHaveLength(0);
    });

    it("matches partial substrings", () => {
      const result = filterInnovations(sampleInnovations, "spinal", emptyFilters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3");
    });
  });

  describe("category filter", () => {
    it("filters by a single category", () => {
      const filters: ActiveFilters = { ...emptyFilters, categories: ["Instruments"] };
      const result = filterInnovations(sampleInnovations, "", filters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("1");
    });

    it("filters by multiple categories", () => {
      const filters: ActiveFilters = {
        ...emptyFilters,
        categories: ["Instruments", "Research"],
      };
      const result = filterInnovations(sampleInnovations, "", filters);
      expect(result).toHaveLength(2);
      expect(result.map((i) => i.id)).toEqual(["1", "4"]);
    });
  });

  describe("department filter", () => {
    it("filters by department", () => {
      const filters: ActiveFilters = { ...emptyFilters, departments: ["Trauma"] };
      const result = filterInnovations(sampleInnovations, "", filters);
      expect(result).toHaveLength(2);
      expect(result.map((i) => i.id)).toEqual(["1", "4"]);
    });
  });

  describe("innovator filter", () => {
    it("filters by innovator", () => {
      const filters: ActiveFilters = { ...emptyFilters, innovators: ["Dr. B"] };
      const result = filterInnovations(sampleInnovations, "", filters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("2");
    });
  });

  describe("combined filters", () => {
    it("combines search query with category filter", () => {
      const filters: ActiveFilters = { ...emptyFilters, categories: ["Research"] };
      const result = filterInnovations(sampleInnovations, "fracture", filters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("4");
    });

    it("returns empty when search matches but filter excludes", () => {
      const filters: ActiveFilters = { ...emptyFilters, categories: ["Implants"] };
      const result = filterInnovations(sampleInnovations, "adaptive", filters);
      expect(result).toHaveLength(0);
    });

    it("combines department and innovator filters", () => {
      const filters: ActiveFilters = {
        ...emptyFilters,
        departments: ["Trauma"],
        innovators: ["Dr. A"],
      };
      const result = filterInnovations(sampleInnovations, "", filters);
      expect(result).toHaveLength(2);
      expect(result.map((i) => i.id)).toEqual(["1", "4"]);
    });

    it("all filters active narrows to specific result", () => {
      const filters: ActiveFilters = {
        categories: ["Instruments"],
        departments: ["Trauma"],
        innovators: ["Dr. A"],
      };
      const result = filterInnovations(sampleInnovations, "plate", filters);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("1");
    });
  });

  describe("edge cases", () => {
    it("returns empty array for empty innovations list", () => {
      const result = filterInnovations([], "anything", emptyFilters);
      expect(result).toHaveLength(0);
    });

    it("handles special characters in search query", () => {
      const result = filterInnovations(sampleInnovations, "()", emptyFilters);
      expect(result).toHaveLength(0);
    });
  });
});
