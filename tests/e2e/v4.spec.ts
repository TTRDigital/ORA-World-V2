import { test, expect } from "@playwright/test";

// Client, 21 Dec: Version 4 is Version 1 with the new two-tower building (Forma Nova, Towers V18) and the sales
// email's content. No image or film of the original towers may appear on it; Version 1 stays as it is.
const OLD = /tdm-exterior|tdm-aerial-00|\/tdm-entrance\.|p08-aerial-cove|p09-towers-street|p10-pool-cabana|p11-putting-green|p12-entrance|hero-film-v5|amenity-cove|amenity-pool|amenity-entrance|fitness-putting|fitness-walk|hero-landscape/;

for (const path of ["/en/v4", "/es/v4", "/en/v4/residences", "/en/v4/residences/plans", "/en/v4/longevity", "/en/v4/act-60", "/en/v4/living", "/en/v4/reserve", "/en/v4/faq"]) {
  test(`no original-tower images or films on ${path}`, async ({ request }) => {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html.match(OLD)?.[0] ?? null).toBeNull();
    expect(html).toContain("noindex");
  });
}

test("Version 4 homepage: the new film, the invitation, links inside Version 4", async ({ page }) => {
  await page.goto("/en/v4");
  await expect(page.locator("#hero source").last()).toHaveAttribute("src", "/videos/hero-film-v18.mp4");
  await expect(page.locator("#invitation")).toContainText("An invitation to own something extraordinary");
  await expect(page.locator("#invitation")).toContainText("two spectacular 29-story towers");
  await expect(page.locator("#inquire")).toContainText("Request your invitation");
  await page.locator("html:not(.no-js)").waitFor();
  await expect(page.locator('header a[href="/en/v4/act-60"]').first()).toBeAttached();
  await expect(page.locator('header a[href="/en/act-60"]')).toHaveCount(0);
});

test("Version 1 keeps the original building", async ({ request }) => {
  const html = await (await request.get("/en")).text();
  expect(html).toContain("hero-film-v5");
  expect(html).not.toContain("tdm-v18");
  expect(html).not.toContain('id="invitation"');
});

// Client, 21 Dec: the residence explorer follows the new building: two towers on a podium, no villas.
test("Version 4 explorer: two towers, no villas; Version 1 unchanged", async ({ page, request }) => {
  await page.goto("/en/v4");
  const slugs = await page.locator("#explorer svg g[data-slug]").evaluateAll((gs) => gs.map((g) => g.getAttribute("data-slug")));
  expect(slugs).toEqual(["penthouses", "residences", "hotel-suites"]);
  await expect(page.locator("#explorer")).toContainText("two 29-story towers");
  expect((await request.get("/en/v4/residences/villas")).status()).toBe(404);
  await page.goto("/en");
  expect(await page.locator("#explorer svg g[data-slug]").count()).toBe(4);
});
