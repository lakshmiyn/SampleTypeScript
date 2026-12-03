import {type Page, Locator} from '@playwright/test'

export class promptAlerts {
    private readonly prompt:Locator
  
    constructor(page:Page){
        this.prompt=  page.getByRole('button', { name: 'Prompt Alert' })
    }
async clickOnPromptAlert():Promise<void>
{
    await this.prompt.click();
}

}