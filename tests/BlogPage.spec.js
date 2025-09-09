const {test, expect} = require('@playwright/test');
const { constrainedMemory } = require('process');

test.beforeEach("Navigation to Blog Page", async ({page}) => {

    const context = await page.context(page);
    await page.goto("https://www.blink22.com/");
    await page.locator("nav li [href$='/blog/']").click();
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveURL("https://www.blink22.com/blog/");
    

});

test("Extract placeholder", async ({page}) => {

 const fullNamePlaceHolder = await page.getAttribute("#fullname", "placeholder");
 console.log(fullNamePlaceHolder);
 expect(fullNamePlaceHolder).toContain("Type your name");

 const emailPlaceHolder = await page.getAttribute("#email", "placeholder");
 console.log(emailPlaceHolder);
 expect(emailPlaceHolder).toContain("Your email"); 

});


test("Submission with empty fields", async ({page}) => {

    
    await page.locator("._submit").click();
    await page.waitForLoadState("networkidle");
    const nameErrorMessage = page.locator("#fullname + div._error._below")
    await expect(nameErrorMessage).toHaveText("This field is required.");
    const emailErrorMessage = page.locator("#email + div._error._below")
    await expect(emailErrorMessage).toHaveText("This field is required.");
});

test ("Invalid email submission", async ({page}) => {
    const name = page.locator("#fullname");
    await name.fill("John Smith");
    const email = page.locator("#email");
    await email.fill("johnsmith.com");
    await page.locator("._submit").click();
    await page.waitForLoadState("networkidle");
    const errorMessage = page.locator('#email + div._error._below');
    await expect(errorMessage).toHaveText("Enter a valid email address.");
});

test ("Valid submission", async ({page}) => {
    const name = page.locator("#fullname");
    await name.fill("John Smith");
    const email = page.locator("#email");
    await email.fill("test@test.com");
    await page.locator("._submit").click();
    await page.waitForLoadState("networkidle");
    const successMessage = page.locator("._form-thank-you");
    await expect(successMessage).toHaveText("Thanks for signing up! Check your inbox for your Welcome package!");
})