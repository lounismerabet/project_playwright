import { Page } from "@playwright/test";
export class LoginPage {

   readonly page: Page;

   constructor(page: Page) {
      this.page = page;
   }
   elements = {
      seconncterBtn: () => this.page.getByRole("button", { name: "Se Connecter" }),
      email: () => this.page.getByRole("textbox", { name: "EMAIL" }),
      mdp: () => this.page.getByRole("textbox", { name: "MOT DE PASSE" }),
      msgerr: () => this.page.getByTestId('message-erreur-texte')


   }


   async saisirEmail(em: string) {

      await this.elements.email().fill(em)

   }

   async saisirMdp(mdp: string) {
      await this.elements.mdp().fill(mdp)
   }

   async clickSConncter() {
      await this.elements.seconncterBtn().click()
   }
   getMsgError() {
      return this.elements.msgerr()
   }


}
