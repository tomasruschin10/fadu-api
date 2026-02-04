"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
exports.__esModule = true;
exports.AppModule = void 0;
var common_1 = require("@nestjs/common");
var app_controller_1 = require("./app.controller");
var app_service_1 = require("./app.service");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var winston = require("winston");
var typeorm_1 = require("@nestjs/typeorm");
var mailer_1 = require("@nestjs-modules/mailer");
var handlebars_adapter_1 = require("@nestjs-modules/mailer/dist/adapters/handlebars.adapter");
var database_providers_1 = require("./modules/database/database.providers");
var controllers_providers_1 = require("./modules/shared/providers/controllers.providers");
var firestorage_module_1 = require("./controllers/firestorage/firestorage.module");
var schedule_1 = require("@nestjs/schedule");
var faculty_filter_middleware_1 = require("./middlewares/faculty-filter.middleware");
var statistics_module_1 = require("./controllers/statistics/statistics.module");
var config = require("config");
var AppModule = /** @class */ (function () {
    function AppModule(connection) {
        this.connection = connection;
    }
    AppModule.prototype.configure = function (consumer) {
        consumer
            .apply(faculty_filter_middleware_1.FacultyFilterMiddleware)
            .forRoutes('*'); // Aplica el middleware a todas las rutas
    };
    AppModule = __decorate([
        (0, common_1.Module)({
            imports: __spreadArray(__spreadArray([
                typeorm_1.TypeOrmModule.forRoot(database_providers_1.DatabaseConnection),
                mailer_1.MailerModule.forRoot({
                    transport: {
                        service: 'gmail',
                        host: 'smtp-relay.gmail.com',
                        port: 587,
                        secure: false,
                        requireTLS: true,
                        pool: true,
                        tls: { secureProtocol: "TLSv1_method" },
                        auth: {
                            user: config.get("email.user"),
                            pass: config.get("email.password")
                        }
                    },
                    defaults: {
                        from: '"nest-modules" <modules@nestjs.com>'
                    },
                    template: {
                        dir: process.cwd() + '/templates/',
                        adapter: new handlebars_adapter_1.HandlebarsAdapter(),
                        options: {
                            strict: true
                        }
                    }
                }),
                nestjs_winston_1.WinstonModule.forRoot({
                    level: 'info',
                    format: winston.format.json(),
                    defaultMeta: { service: 'default' },
                    transports: [
                        new winston.transports.Console({
                            format: winston.format.combine(winston.format.timestamp(), winston.format.colorize({ all: true }), nestjs_winston_1.winstonConsoleFormat)
                        })
                    ]
                })
            ], controllers_providers_1.controllers, true), [
                firestorage_module_1.FirestorageModule,
                statistics_module_1.StatisticsModule,
                schedule_1.ScheduleModule.forRoot()
            ], false),
            controllers: [app_controller_1.AppController],
            providers: [app_service_1.AppService]
        })
    ], AppModule);
    return AppModule;
}());
exports.AppModule = AppModule;
