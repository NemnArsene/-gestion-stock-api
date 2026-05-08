import winston from "winston";
export declare const winstonLoggerConfig: winston.Logger;
export declare const morganOption: {
    stream: {
        write: (message: string) => void;
    };
};
