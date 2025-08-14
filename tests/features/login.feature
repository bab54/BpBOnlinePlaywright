Feature: Login

    As auser of Online BpPractice website
    i want to login 
    So i can buy stuff on the website

    Scenario: Valid login
    Given  i navigate to BpBOnline practice website "https://practice.bpbonline.com/"
    And  i click on my account
    And i enter my email address "qwerty@yahoo.com"
    And I enter my password "qwerty"
    When  I click on sign in
    Then  i should be logged in successfully with the message "My Account Information"