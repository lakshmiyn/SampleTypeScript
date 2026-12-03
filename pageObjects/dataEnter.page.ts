import type { Locator, Page } from '@playwright/test';

export class DataEnterPage {
  private readonly nameInput: Locator;
  private readonly phoneInput: Locator;
  private readonly emailInput: Locator;

  constructor(page: Page) {
    this.nameInput = page.getByPlaceholder('Enter Name');
    this.phoneInput = page.getByRole('textbox', { name: 'Enter Phone' });
    this.emailInput = page.getByRole('textbox', { name: 'Enter EMail' });
  }

  async enterName(): Promise<void> {
    await this.nameInput.fill("Prabhu");
  }

  async enterPhoneNumber(): Promise<void> {
    await this.phoneInput.fill('12345678');
  }

  async enterEmail(): Promise<void> {
    await this.emailInput.fill('abc@gmail.com');
  }
}