import { APIRequestContext } from '@playwright/test';
import { environment } from '../config/environment';

export class GetCurrentWeather {
  static async byCityName(context: APIRequestContext, city: string, format?: string) {
    let url = `${environment.BASE_URL}/data/2.5/weather?q=${city}&appid=${environment.API_KEY}`;
    if (format) {
      url += `&mode=${format}`;
    }
    return await context.get(url);
  }

  static async byCoordinates(context: APIRequestContext, lat: number, lon: number, format?: string) {
    let url = `${environment.BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${environment.API_KEY}`;
    if (format) {
      url += `&mode=${format}`;
    }
    return await context.get(url);
  }
}