import { APIResponse } from '@playwright/test';
import { expect } from '@playwright/test';

export class ResponseQuestions {
  static async shouldBeSuccessful(response: APIResponse) {
    expect(response.status()).toBe(200);
  }

  static async shouldHaveStatus(response: APIResponse, statusCode: number) {
    expect(response.status()).toBe(statusCode);
  }

  static async shouldBeInFormat(response: APIResponse, format: 'json' | 'xml') {
    const contentType = response.headers()['content-type'];
    if (format === 'json') {
      expect(contentType).toContain('application/json');
    } else {
      expect(contentType).toContain('application/xml');
    }
  }

  static async bodyShouldContainCityName(response: APIResponse, cityName: string) {
    const contentType = response.headers()['content-type'];
    if (contentType.includes('application/json')) {
        const jsonResponse = await response.json();
        expect(jsonResponse.name).toBe(cityName);
    } else {
        const textResponse = await response.text();
        expect(textResponse).toContain(`<city id=`)
        expect(textResponse).toContain(`name="${cityName}"`);
    }
  }
}