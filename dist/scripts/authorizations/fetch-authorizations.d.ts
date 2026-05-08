type AppAuthorization = {
    enable: boolean;
    label: string;
    actions: string[];
};
declare function fetchAuthorizations(): Promise<AppAuthorization[]>;
export { fetchAuthorizations };
