import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
const { Given, When, Then } = createBdd(test);





Given('i navigate to BpBOnline practice website {string}', async ({ bpBOnlinePage}, url) => {
  // Step: Given i navigate to BpBOnline practice website "https://practice.bpbonline.com/"
  // From: tests\features\login.feature:8:5

  await bpBOnlinePage.navigateToWebsite(url)
});

Given('i click on my account', async ({ bpBOnlinePage}) => {
  // Step: And i click on my account
  // From: tests\features\login.feature:9:5
  await bpBOnlinePage.clickAccountButton()
});

Given('i enter my email address {string}', async ({ bpBOnlinePage}, email) => {
  // Step: And i enter my email address "qwerty@yahoo.com"
  // From: tests\features\login.feature:10:5
  await bpBOnlinePage.enterEmailField(email)
});

Given('I enter my password {string}', async ({ bpBOnlinePage}, password) => {
  // Step: And I enter my password "qwerty"
  // From: tests\features\login.feature:11:5
  await bpBOnlinePage.enterPassword(password)
});

When('I click on sign in', async ({ bpBOnlinePage}) => {
  // Step: When I click on sign in
  // From: tests\features\login.feature:12:5
  await bpBOnlinePage.clickSignInButton()
});

Then('i should be logged in successfully with the message {string}', async ({ bpBOnlinePage}, message) => {
  // Step: Then i should be logged in successfully with the message "My Account Information"
  // From: tests\features\login.feature:13:5
  await bpBOnlinePage.VerifyMessage(message)
 
});
