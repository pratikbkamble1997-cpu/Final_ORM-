#Positive 

Feature: Authentication 

Scenario: Login with Valid Creds

Given user navigates to app url 
When user enter valid username
And enter valid password 
And user click Login button
Then user should be sucessfully naviagted to dasboard page


Scenario: Login with blank fields as Creds
Given user navigates to app url 
When user enter blank username
And enter blank password 
And user click Login button
Then user should not be able to login and should see error messages "Username cannot be empty" and "Password cannot be empty"
