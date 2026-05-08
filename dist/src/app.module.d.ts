import { MiddlewareConsumer, NestModule, OnApplicationBootstrap } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
export declare class AppModule implements NestModule, OnApplicationBootstrap {
    private readonly eventEmitter;
    constructor(eventEmitter: EventEmitter2);
    onApplicationBootstrap(): void;
    configure(consumer: MiddlewareConsumer): void;
}
