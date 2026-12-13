import { getSelectTitle } from "./selectTitle";

const options = [
  { value: "start", title: "Start" },
  { value: "", title: "Middle" },
  { value: "end", title: "End" },
];

describe("getSelectTitle", () => {
  it("shows the title of an option whose value is the empty string", () => {
    // Regression: a truthiness check here made "" options unselectable in the
    // UI -- picking them displayed the placeholder, so the control looked
    // like it had not applied.
    expect(getSelectTitle("", options, "Placeholder")).toBe("Middle");
  });

  it("shows the matching title for ordinary values", () => {
    expect(getSelectTitle("start", options, "Placeholder")).toBe("Start");
    expect(getSelectTitle("end", options, "Placeholder")).toBe("End");
  });

  it("falls back to the placeholder when the value is unset", () => {
    expect(getSelectTitle(undefined, options, "Placeholder")).toBe(
      "Placeholder",
    );
    expect(getSelectTitle(null, options, "Placeholder")).toBe("Placeholder");
  });

  it("falls back to the placeholder when no option matches", () => {
    expect(getSelectTitle("nope", options, "Placeholder")).toBe("Placeholder");
  });

  it("shows the default option when the value is unset and there is no placeholder", () => {
    expect(getSelectTitle(undefined, options, undefined)).toBe("Middle");
    expect(getSelectTitle(null, options, undefined)).toBe("Middle");
  });

  it("shows the default option when no option matches and there is no placeholder", () => {
    expect(getSelectTitle("nope", options, undefined)).toBe("Middle");
  });

  it("lets the placeholder override the default option", () => {
    expect(getSelectTitle(undefined, options, "Pick one")).toBe("Pick one");
    expect(getSelectTitle(undefined, options, "")).toBe("");
  });

  it("shows nothing when there is neither a default option nor a placeholder", () => {
    expect(
      getSelectTitle(undefined, [{ value: "a", title: "A" }], undefined),
    ).toBeUndefined();
  });

  it("still uses the placeholder when there is no empty-valued option", () => {
    expect(
      getSelectTitle("", [{ value: "a", title: "A" }], "Placeholder"),
    ).toBe("Placeholder");
  });
});
