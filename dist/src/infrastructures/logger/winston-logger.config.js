"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.morganOption = exports.winstonLoggerConfig = void 0;
const winston_1 = __importDefault(require("winston"));
const fs_1 = __importDefault(require("fs"));
const moment_1 = __importDefault(require("moment"));
const isEmpty_1 = __importDefault(require("lodash/isEmpty"));
const convict_config_1 = __importDefault(require("../../../convict-config"));
const fluent_logger_1 = __importDefault(require("fluent-logger"));
const nest_winston_1 = require("nest-winston");
const { format } = winston_1.default;
const { combine, timestamp, printf, metadata, colorize, errors } = format;
const fluentdLoggerOpts = {
    host: convict_config_1.default.get("fluentdHost"),
    port: 24224,
    timeout: 3000,
    reconnectInterval: 10,
    eventMode: "PackedForward",
    requireAckResponse: true
};
const fluentTransport = fluent_logger_1.default.support.winstonTransport();
const fluent = new fluentTransport(`gestion-stock.api.${convict_config_1.default.get('env')}`, fluentdLoggerOpts);
const dir = './logs';
if (!fs_1.default.existsSync(dir)) {
    fs_1.default.mkdirSync(dir);
}
const customFormat = () => {
    return combine(errors({ stack: true }), metadata({}), timestamp(), colorize({ all: true }), printf(({ level, message, time, meta }) => {
        let out = `[${(0, moment_1.default)(time).format('DD/MM/YYYY:HH:mm:ss ZZ')}] [${level}] ${message}\n`;
        if (meta && meta['error']) {
            out += `\n${meta['methodPath'] || ''}\n\n`;
            out += `\n${meta['stack']}\n\n`;
            out += meta['query'] || '\n';
        }
        else if (!(0, isEmpty_1.default)(meta)) {
            out += `\n${JSON.stringify(meta, [], 2)}\n`;
        }
        return out;
    }));
};
const loggerObj = winston_1.default.createLogger({
    level: 'info',
    format: winston_1.default.format.json(),
    defaultMeta: {},
    exitOnError: false,
    handleExceptions: true,
    transports: [
        new winston_1.default.transports.File({
            level: 'error',
            filename: `${process.cwd()}/logs/error.log`,
            maxsize: 5242880,
            maxFiles: 5,
            handleExceptions: true,
            format: customFormat()
        }),
        new winston_1.default.transports.File({
            filename: `${process.cwd()}/logs/combined.log`,
            maxsize: 5242880,
            maxFiles: 5,
            format: customFormat()
        }),
        new winston_1.default.transports.File({
            level: 'error',
            filename: `${process.cwd()}/logs/error.json`,
            maxsize: 5242880,
            maxFiles: 5,
            format: winston_1.default.format.json()
        }),
        new winston_1.default.transports.File({
            filename: `${process.cwd()}/logs/combined.json`,
            maxsize: 5242880,
            maxFiles: 5,
            format: winston_1.default.format.json()
        })
    ]
});
loggerObj.add(new winston_1.default.transports.Console({
    level: 'silly',
    format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.ms(), nest_winston_1.utilities.format.nestLike(`GESTION-STOCK - ${convict_config_1.default.get('env')}`, {
        colors: true,
        prettyPrint: true,
    })),
    handleExceptions: true
}));
if (convict_config_1.default.get('env') != 'development')
    loggerObj.add(fluent);
exports.winstonLoggerConfig = loggerObj;
exports.morganOption = {
    stream: {
        write: (message) => {
            if (convict_config_1.default.get('env') === 'test') {
                return;
            }
            loggerObj.info(message.trim());
        },
    },
};
//# sourceMappingURL=winston-logger.config.js.map