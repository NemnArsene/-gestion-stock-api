import winston from "winston"
import fs from 'fs'
import moment from "moment"
import isEmpty from "lodash/isEmpty"
import config from "../../../convict-config"
import flunetdLogger from 'fluent-logger'
import { utilities as nestWinstonModuleUtilities } from 'nest-winston';

const { format } = winston
const { combine, timestamp, printf, metadata, colorize, errors } = format


const fluentdLoggerOpts = {
  host: config.get("fluentdHost"),
  port: 24224,
  timeout: 3000,
  reconnectInterval: 10,
  eventMode: "PackedForward",
  requireAckResponse: true // Add this option to wait response from Fluentd certainly
};

const fluentTransport = flunetdLogger.support.winstonTransport();
const fluent = new fluentTransport(`gestion-stock.api.${config.get('env')}`, fluentdLoggerOpts);

const dir = './logs'
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir)
}

const customFormat = (): winston.Logform.Format => {
  return combine(
    errors({ stack: true }),
    metadata({}),
    timestamp(),
    colorize({ all: true }),
    printf(({ level, message, time, meta }) => {
      let out = `[${moment(time).format('DD/MM/YYYY:HH:mm:ss ZZ')}] [${level}] ${message}\n`

      if (meta && meta['error']) {
        out += `\n${meta['methodPath'] || ''}\n\n`
        out += `\n${meta['stack']}\n\n`
        out += meta['query'] || '\n'
      } else if (!isEmpty(meta)) {
        out += `\n${JSON.stringify(meta, [], 2)}\n`
      }

      return out;
    })
  )
}

const loggerObj: winston.Logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: {},
  exitOnError: false,
  handleExceptions: true,
  transports: [
    new winston.transports.File({
      level: 'error',
      filename: `${process.cwd()}/logs/error.log`,
      maxsize: 5242880,
      maxFiles: 5,
      handleExceptions: true,
      format: customFormat()
    }),
    new winston.transports.File({
      filename: `${process.cwd()}/logs/combined.log`,
      maxsize: 5242880,
      maxFiles: 5,
      format: customFormat()
    }),
    // JSON formats for monitoring and export
    new winston.transports.File({
      level: 'error',
      filename: `${process.cwd()}/logs/error.json`,
      maxsize: 5242880,
      maxFiles: 5,
      format: winston.format.json()
    }),
    new winston.transports.File({
      filename: `${process.cwd()}/logs/combined.json`,
      maxsize: 5242880,
      maxFiles: 5,
      format: winston.format.json()
    })
  ]
})

loggerObj.add(new winston.transports.Console({
  level: 'silly',
  // format: customFormat(),
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.ms(),
    nestWinstonModuleUtilities.format.nestLike(`GESTION-STOCK - ${config.get('env')}`, {
      colors: true,
      prettyPrint: true,
    }),
  ),
  handleExceptions: true
}))

if (config.get('env') != 'development') loggerObj.add(fluent);

export const winstonLoggerConfig = loggerObj;

export const morganOption = {
  stream: {
    write: (message: string) => {
      if (config.get('env') === 'test') { return }
      loggerObj.info(message.trim());
    },
  },
};