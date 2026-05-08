import { Injectable } from '@nestjs/common';
import translations from './translations';

@Injectable()
export class I18nService {
  private currentLanguage = 'fr';

  setLanguage(language: string): void {
    this.currentLanguage = language;
  }

  getLanguage(): string {
    return this.currentLanguage;
  }

  t(key: string, params?: Record<string, any>): string {
    const translation = translations[this.currentLanguage]?.[key] || key;
    
    if (params) {
      return this.interpolate(translation, params);
    }
    
    return translation;
  }

  private interpolate(text: string, params: Record<string, any>): string {
    return text.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return params[key] !== undefined ? params[key] : match;
    });
  }
}

