import { Page, Locator } from '@playwright/test';
import { env } from '../../config/env';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async goto() {
    await this.page.goto(env.baseUrl, { waitUntil: 'domcontentloaded' });
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAsStandardUser() {
    await this.login(env.users.standard, env.users.password);
  }

  async loginAsLockedOutUser() {
    await this.login(env.users.lockedOut, env.users.password);
  }

  async loginAsProblemUser() {
    await this.login(env.users.problem, env.users.password);
  }

  async loginAsPerformanceGlitchUser() {
    await this.login(env.users.performanceGlitch, env.users.password);
  }

  async loginAsErrorUser() {
    await this.login(env.users.error, env.users.password);
  }

  async loginAsVisualUser() {
    await this.login(env.users.visual, env.users.password);
  }

  async getPageTitle() {
    return await this.page.title();
  }
}
