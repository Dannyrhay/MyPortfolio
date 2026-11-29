import { expect, test } from "@playwright/test"

test("the production site loads its assets and opens a featured project", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", error => errors.push(error.message))
  await page.goto("./")

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Daniel Oppong-Boah")
  const portrait = page.getByRole("img", { name: "Daniel Oppong-Boah", exact: true })
  await expect(portrait).toBeVisible()
  await expect.poll(() => portrait.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)

  await page.getByRole("link", { name: "Explore my work" }).click()
  await expect(page).toHaveURL(/\/preview\/#projects$/)
  await page.getByRole("button", { name: "View details for ONA Play" }).click()
  await expect(page.getByRole("dialog", { name: "ONA Play" })).toBeVisible()
  expect(errors).toEqual([])
})

test("a mobile visitor can open a section link and navigate to contact", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("./#testimonials")
  await expect(page.getByRole("heading", { name: "Testimonials" })).toBeInViewport()
  await page.getByRole("button", { name: "Open navigation" }).click()
  await page.getByRole("dialog").getByRole("link", { name: "Contact" }).click()
  await expect(page.getByRole("link", { name: "Gmail", exact: true })).toBeInViewport()
  await expect(page).toHaveURL(/\/preview\/#contact$/)
})
