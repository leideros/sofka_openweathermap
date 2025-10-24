Feature: Weather API Information
  As a user, I want to get weather information from OpenWeatherMap API

  Scenario Outline: Get current weather by city name for different formats
    Given I want to know the weather for the city "Miami"
    When I request the current weather in "<format>" format
    Then the response status should be 200
    And the response should be in "<format>" format
    And the city name in the response should be "Miami"

    Examples:
      | format |
      | json   |
      | xml    |

  Scenario Outline: Get current weather by coordinates for different formats
    Given I have the coordinates for the city "Miami"
    When I request the current weather using the stored coordinates in "<format>" format
    Then the response status should be 200
    And the response should be in "<format>" format
    And the city name in the response should be "Miami"

    Examples:
      | format |
      | json   |
      | xml    |
