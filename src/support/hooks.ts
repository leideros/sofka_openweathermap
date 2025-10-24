import { BeforeAll, AfterAll, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { APIRequestContext, request } from '@playwright/test';

setDefaultTimeout(60 * 1000);

let apiContext: APIRequestContext;

BeforeAll(async () => {
  apiContext = await request.newContext();
});

AfterAll(async () => {
  await apiContext.dispose();
});

Before(function () {
  this.apiContext = apiContext;
  this.featureContext = {};
});
