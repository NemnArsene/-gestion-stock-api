export declare class I18nService {
    private currentLanguage;
    setLanguage(language: string): void;
    getLanguage(): string;
    t(key: string, params?: Record<string, any>): string;
    private interpolate;
}
