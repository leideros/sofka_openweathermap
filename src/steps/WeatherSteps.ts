import { Given, When, Then } from '@cucumber/cucumber';
import { APIResponse, expect } from '@playwright/test';
import { GetCurrentWeather } from '../tasks/GetCurrentWeather';
import { ResponseQuestions } from '../questions/ResponseQuestions';

let response: APIResponse;

Given('I want to know the weather for the city {string}', function (city: string) {
  this.featureContext.city = city;
});

Given('I have the coordinates for the city {string}', async function (city: string) {
  const weatherResponse = await GetCurrentWeather.byCityName(this.apiContext, city, 'json');
  await ResponseQuestions.shouldBeSuccessful(weatherResponse);
  const jsonResponse = await weatherResponse.json();
  this.featureContext.coords = jsonResponse.coord;
  expect(this.featureContext.coords, `Could not retrieve coordinates for city: ${city}`).toBeDefined();
});

When('I request the current weather in {string} format', async function (format: string) {
    response = await GetCurrentWeather.byCityName(this.apiContext, this.featureContext.city, format);
});

When('I request the current weather using the stored coordinates in {string} format', async function (format: string) {
  const { lat, lon } = this.featureContext.coords;
  response = await GetCurrentWeather.byCoordinates(this.apiContext, lat, lon, format);
});

Then('the response status should be {int}', async function (statusCode: number) {
  await ResponseQuestions.shouldHaveStatus(response, statusCode);
});

Then('the response should be in {string} format', async function (format: 'json' | 'xml') {
  await ResponseQuestions.shouldBeInFormat(response, format);
});

Then('the city name in the response should be {string}', async function (cityName: string) {
  await ResponseQuestions.bodyShouldContainCityName(response, cityName);
});