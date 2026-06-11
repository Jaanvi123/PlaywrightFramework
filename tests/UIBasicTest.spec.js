const {test, expect}= require('@playwright/test');

test('Browser Context playwright test', async({browser})=>
    {

      console.log("CONFIG LOADED:", JSON.stringify(test.info().config, null, 2));
       const context = await browser.newContext();
       const page =await context.newPage();
       await page.goto("https://katalon-demo-cura.herokuapp.com/");
       console.log(await page.title());
      await expect(page).toHaveTitle("CURA Healthcare Service");

      await page.locator("a#menu-toggle").click();
      await page.locator("nav#sidebar-wrapper").waitFor({ state: "visible" });
      await page.getByRole("link", { name: "Login" }).click();

      await expect(page).toHaveURL(/profile.php#login/);
      await page.locator("input#txt-username").fill("John Doe");
      await page.locator("input#txt-password").fill("ThisIsNotAPassword");
      await page.locator("button#btn-login").click();
      await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/#appointment");

      const dropdown = page.locator("select.form-control");
      await dropdown.selectOption("Hongkong CURA Healthcare Center");
      await page.locator(".checkbox-inline").click();
      await page.locator("input#radio_program_medicaid").click();
      await page.locator("input#txt_visit_date").click();
     await page.locator("#txt_visit_date").type("08/12/2026", { force: true });

      await page.locator("textarea#txt_comment").fill("This is a comment");
      await page.locator("button#btn-book-appointment").click();
      await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/appointment.php#summary");
      await page.getByRole("link", { name: "Go to Homepage" }).click();
      await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/");

});
