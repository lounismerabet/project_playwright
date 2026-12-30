import { test, expect } from "@playwright/test"
import { LoginPage } from "../Pages/loginPom"
import { HomePage } from "../Pages/homePage"
let acc: HomePage
let cnx: LoginPage

test.beforeEach("setup init page", async ({ page }) => {
    cnx = new LoginPage(page)
    acc = new HomePage(page) // un insatnce  pour acceder a un element de page 
    await page.goto("https://adjuge.thrundrz.fr/")



})

test(" login invalid", { tag: ['@inval', '@smoke', '@tnr'] }, async ({ page }) => {
    await acc.clickConnexion()
    await cnx.saisirEmail("membrde@test.com")
    await cnx.saisirMdp("Prd123!")
    await cnx.clickSConncter()

    await expect(cnx.getMsgError()).toBeVisible()



})