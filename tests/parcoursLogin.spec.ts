import {test,expect} from "@playwright/test"
import { LoginPage } from "../Pages/loginPom"
import { HomePage } from "../Pages/homePage"
let acc:HomePage
let cnx:LoginPage

test.beforeEach("setup init page", async ({page})=>{
    cnx = new LoginPage(page)
    acc =new HomePage (page) // un insatnce  pour acceder a un element de page 
    await page.goto("https://adjuge.thrundrz.fr/")

 
    
})

test("se logger", async ({page})=>{
   await acc.clickConnexion()
   await cnx.saisirEmail("membre1@adjuge.test")
   await cnx.saisirMdp("Password123!")
   await  cnx.clickSConncter()
   await expect(page).toHaveURL("https://adjuge.thrundrz.fr/")
   await expect(acc.buttonDecVisible()).toBeVisible()
   
   

})