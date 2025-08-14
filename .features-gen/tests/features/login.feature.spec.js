// Generated from: tests\features\login.feature
import { test } from "../../../tests/fixtures/fixture.js";

test.describe('Login', () => {

  test('Valid login', async ({ Given, bpBOnlinePage, And, When, Then }) => { 
    await Given('i navigate to BpBOnline practice website "https://practice.bpbonline.com/"', null, { bpBOnlinePage }); 
    await And('i click on my account', null, { bpBOnlinePage }); 
    await And('i enter my email address "qwerty@yahoo.com"', null, { bpBOnlinePage }); 
    await And('I enter my password "qwerty"', null, { bpBOnlinePage }); 
    await When('I click on sign in', null, { bpBOnlinePage }); 
    await Then('i should be logged in successfully with the message "My Account Information"', null, { bpBOnlinePage }); 
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use('tests\\features\\login.feature'),
  $bddFileData: ({}, use) => use(bddFileData),
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given i navigate to BpBOnline practice website \"https://practice.bpbonline.com/\"","stepMatchArguments":[{"group":{"start":41,"value":"\"https://practice.bpbonline.com/\"","children":[{"start":42,"value":"https://practice.bpbonline.com/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And i click on my account","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And i enter my email address \"qwerty@yahoo.com\"","stepMatchArguments":[{"group":{"start":25,"value":"\"qwerty@yahoo.com\"","children":[{"start":26,"value":"qwerty@yahoo.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"And I enter my password \"qwerty\"","stepMatchArguments":[{"group":{"start":20,"value":"\"qwerty\"","children":[{"start":21,"value":"qwerty","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I click on sign in","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then i should be logged in successfully with the message \"My Account Information\"","stepMatchArguments":[{"group":{"start":52,"value":"\"My Account Information\"","children":[{"start":53,"value":"My Account Information","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end