import { describe, expect, it } from "vitest";
import { dict, langs } from "@/i18n/dict";
import { menu, menuCategories } from "./menu";

describe("localized menu", () => {
  it.each(langs)("provides localized items and categories in %s", lang => {
    for (const item of menu) {
      expect(dict[lang].menu.items[item.id]).toBeTruthy();
      expect(dict[lang].menu.items[item.id]).not.toContain(" / ");
    }
    for (const category of menuCategories) expect(dict[lang].menu.cats[category]).toBeTruthy();
  });
  it("has unique IDs and confirmed positive prices", () => {
    expect(new Set(menu.map(item => item.id)).size).toBe(menu.length);
    expect(menu).toHaveLength(65);
    expect(menu.every(item => item.price > 0)).toBe(true);
  });
  it("preserves supplied corrections and size variants", () => {
    expect(menu.find(item => item.id === "red_bull")?.price).toBe(370);
    expect(menu.find(item => item.id === "ultra_energy")?.price).toBe(250);
    expect(menu.find(item => item.id === "cedevita")?.price).toBe(240);
    expect(menu.find(item => item.id === "amstel_033")).toMatchObject({ price: 270, size: 0.33 });
    expect(menu.find(item => item.id === "amstel_05")).toMatchObject({ price: 290, size: 0.5 });
    expect(dict.hu.event.kicker).toBe("Szórakozás");
  });
});
