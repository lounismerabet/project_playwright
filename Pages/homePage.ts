import { expect, type Locator, type Page } from "@playwright/test"

export class HomePage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    element = {
        cnexionBtn: () => this.page.getByRole("link",{name:"Connexion"}),
        btnDeconnexion:()=> this.page.locator("#bouton-deconnexion")
       

    }
     

    async clickConnexion() {
        await this.element.cnexionBtn().click()
        
    }
     buttonDecVisible(){
        return this.element.btnDeconnexion()
    }
   

    // mÃ©thodes
    
}