import { test as base } from 'playwright-bdd';
import {BpBOnlinePage} from '../pages/loginPage'

export const test = base.extend({
 bpBOnlinePage: async ({ page }, use) => {
    await use(new BpBOnlinePage(page));
  }
});