Feature: Ecommerce Validations 
@Validations
  Scenario: Placing the order
    Given a login to Ecommerce2 application with "tinarai@gmail.com" and "Pass@123"
    Then Verify Error message is displayed  

    