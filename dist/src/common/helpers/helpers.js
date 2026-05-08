"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscriberMigrateData = exports.getUser = exports.t = exports.setDateFilter = exports.convertParams = exports.setResponseController = exports.setResponse = exports.extractProjectionData = exports.extractSortingData = exports.extractPaginationData = void 0;
exports.convertFilter = convertFilter;
exports.converDateFilter = converDateFilter;
exports.generateRandomString = generateRandomString;
exports.capitalizeFirstLetter = capitalizeFirstLetter;
exports.getTemplateBody = getTemplateBody;
exports.encodePdfCode = encodePdfCode;
exports.decodePdfCode = decodePdfCode;
exports.getDataInExcelFile = getDataInExcelFile;
exports.splitArray = splitArray;
const nestjs_request_context_1 = require("nestjs-request-context");
const common_1 = require("@nestjs/common");
const convict_config_1 = __importDefault(require("../../../convict-config"));
const path_1 = require("path");
const moment_1 = __importDefault(require("moment"));
const XLSX = __importStar(require("xlsx"));
const URLCrypt = require('url-crypt')(convict_config_1.default.get('exportSalt'));
const isProdOrStag = ['production', 'staging'].includes(convict_config_1.default.get('env'));
const extractPaginationData = (query) => {
    setParam('offset', query);
    setParam('limit', query);
    return query;
};
exports.extractPaginationData = extractPaginationData;
const extractSortingData = (query) => {
    setParam('sort', query);
    setParam('way', query);
    return query;
};
exports.extractSortingData = extractSortingData;
const extractProjectionData = (query) => {
    setParam('projection', query);
    if (typeof query.projection == 'string')
        query.projection = setProjection(query.projection);
    return query;
};
exports.extractProjectionData = extractProjectionData;
function setParam(param, query) {
    if (query?.filter && `${param}` in query?.filter) {
        query[`${param}`] = query.filter[param];
        delete query.filter[param];
    }
}
function setProjection(field) {
    return field.split(',').reduce((o, key) => ({ ...o, [key]: 1 }), {});
}
const setResponse = (status, message, data) => {
    return (data) ? { status, message, data } : { status, message };
};
exports.setResponse = setResponse;
const setResponseController = (data) => {
    if (data?.error || data instanceof Error) {
        throw new common_1.HttpException(data?.message || data?.name, data?.statusCode || data?.status || 500);
    }
    return data;
};
exports.setResponseController = setResponseController;
const convertParams = (query) => {
    if (query.filter) {
        for (const key in query.filter) {
            if ('except' in query.filter && query.filter.except.includes(key)) {
                continue;
            }
            if (['true'].includes(query.filter[key])) {
                query.filter[key] = true;
            }
            if (query.filter[key] === 'false') {
                query.filter[key] = false;
            }
            if (typeof query?.filter[key] == 'string' && query?.filter[key].includes('$')
                && (query?.filter[key].includes('{') || query?.filter[key].includes('[')))
                query.filter[key] = JSON.parse(`${query.filter[key]}`);
            if (RegExp(/[a-z]/i).test(query.filter[key])) {
                continue;
            }
            query.filter[key] = !isNaN(query.filter[key]) ? +query.filter[key] : query.filter[key];
        }
        delete query.filter.except;
    }
    if (query.limit) {
        query.limit = +query.limit;
    }
    if (query.offset) {
        query.offset = +query.offset;
    }
    return query;
};
exports.convertParams = convertParams;
function convertFilter(fields, keyToDineds = []) {
    const { filter } = (0, exports.convertParams)({ filter: fields });
    const year = parseInt(filter.startDate?.split('-')[0]);
    const month = parseInt(filter.startDate?.split("-")[1]);
    const startDay = parseInt(filter.startDate?.split("-")[2]);
    const endDay = parseInt(filter.endDate?.split("-")[2]);
    if (month == 2 && ((0 == year % 4) && (0 != year % 100) || (0 == year % 400)) && (startDay > 29 || endDay > 29)) {
        throw new common_1.HttpException(`The Query date format is invalid; The number of days is incorrect based on the month.`, common_1.HttpStatus.BAD_REQUEST);
    }
    if ((0, moment_1.default)(filter.startDate).valueOf() > (0, moment_1.default)(filter?.endDate).valueOf()) {
        throw new common_1.HttpException(`The start date should not be greater than end date.`, common_1.HttpStatus.BAD_REQUEST);
    }
    filter['created_at'] = {
        $gte: (0, moment_1.default)((filter?.startDate || new Date()), 'YYYY-MM-DD').startOf(filter?.startDate ? 'day' : 'year').valueOf(),
        $lte: (0, moment_1.default)(filter?.endDate || new Date(), 'YYYY-MM-DD').endOf(filter?.startDate ? 'day' : 'year').valueOf()
    };
    delete filter?.startDate;
    delete filter?.endDate;
    keyToDineds.forEach(key => delete filter[key]);
    return filter;
}
function converDateFilter(fields) {
    const { filter } = (0, exports.convertParams)({ filter: fields });
    filter['created_at'] = {
        $gte: (0, moment_1.default)((filter?.startDate || new Date()), 'YYYY-MM-DD').startOf(filter?.startDate ? 'day' : 'year').valueOf(),
        $lte: (0, moment_1.default)(filter?.endDate || new Date(), 'YYYY-MM-DD').endOf(filter?.startDate ? 'day' : 'year').valueOf()
    };
    delete filter.filter;
    return filter;
}
const setDateFilter = (query) => {
    query.filter['created_at'] = {
        $gte: formatStartDate(query.filter['startDate']),
        $lte: formatEndDate(query.filter['endDate']),
    };
    delete query.filter['startDate'];
    delete query.filter['endDate'];
    return query;
};
exports.setDateFilter = setDateFilter;
function formatStartDate(date) {
    return (0, moment_1.default)(date, 'YYYY-MM-DD').startOf('day').valueOf();
}
function generateRandomString(length) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
        counter += 1;
    }
    return result;
}
function formatEndDate(date) {
    return (0, moment_1.default)(date, 'YYYY-MM-DD').endOf('day').valueOf();
}
const t = (key) => {
    try {
        const i18n = nestjs_request_context_1.RequestContext.currentContext.req.i18nContext;
        return i18n.t('lang.' + key);
    }
    catch (error) {
        return key;
    }
};
exports.t = t;
const getUser = () => {
    return nestjs_request_context_1.RequestContext.currentContext.req.user;
};
exports.getUser = getUser;
const subscriberMigrateData = async () => {
    try {
        console.log('getting data in queue...');
        return;
    }
    catch (error) {
        console.error('Error in subscriber event', error);
    }
};
exports.subscriberMigrateData = subscriberMigrateData;
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
async function getTemplateBody(fileName, data) {
    const filePath = (0, path_1.join)(__dirname, `./${fileName}.template.html`);
    return '';
}
async function encodePdfCode(option) {
    return await URLCrypt.cryptObj({ format: 'pdf', ...option });
}
async function decodePdfCode(code) {
    try {
        const options = URLCrypt.decryptObj(code);
        return options;
    }
    catch (error) {
        return error;
    }
}
function getDataInExcelFile(sheetName) {
    const filePath = (0, path_1.join)(__dirname, './file-data-la-pasta.xlsx');
    const workbook = XLSX.readFile(filePath);
    const sheetIndex = workbook.SheetNames.findIndex(name => name === sheetName);
    if (sheetIndex === -1) {
        throw new Error(`La feuille "${sheetName}" n'a pas été trouvée dans le fichier Excel.`);
    }
    const worksheet = workbook.Sheets[workbook.SheetNames[sheetIndex]];
    return XLSX.utils.sheet_to_json(worksheet);
}
function splitArray(arrays, key) {
    return arrays?.map(array => array[key])?.join(',');
}
//# sourceMappingURL=helpers.js.map