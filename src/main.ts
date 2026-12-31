import './config.loader';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WINSTON_MODULE_NEST_PROVIDER } from '@payk/nestjs-winston';
import * as config from "config";
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as admin from 'firebase-admin';
import { ServiceAccount } from "firebase-admin";
import * as e from 'express';
import * as fs from 'fs';
import * as http from 'http';
import * as https from 'https';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { StripSecretsInterceptor } from './common/privacy';

const crPath = '/home/nodejs/public.crt';
const pkPath = '/home/nodejs/private.key';

function normalizePrivateKey(value: string): string {
  if (!value) return value;
  const trimmed = value.trim();
  const unquoted =
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
      ? trimmed.slice(1, -1)
      : trimmed;
  const withNewlines = unquoted
    .replace(/\\\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\r/g, '');
  if (/BEGIN [A-Z ]*PRIVATE KEY/.test(withNewlines)) {
    return withNewlines;
  }
  try {
    const decoded = Buffer.from(withNewlines, 'base64').toString('utf8').replace(/\r/g, '');
    if (/BEGIN [A-Z ]*PRIVATE KEY/.test(decoded)) {
      return decoded.endsWith('\n') ? decoded : `${decoded}\n`;
    }
  } catch {
    // fall through to original
  }
  if (/BEGIN [A-Z ]*PRIVATE KEY/.test(withNewlines)) {
    return withNewlines.endsWith('\n') ? withNewlines : `${withNewlines}\n`;
  }
  return withNewlines;
}


async function bootstrap() {
  const express: any = e();

  const app = await NestFactory.create(AppModule, new ExpressAdapter(express));
    const url = config.get("server.url");


  const options = new DocumentBuilder()
  .addServer(url)
  .setTitle('Api Fadu')
  .setDescription('Api de Fadu para diversas fuentes')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

  const adminConfig: ServiceAccount = {
    "projectId": config.get("firebase.projectId"),
    "privateKey": normalizePrivateKey(config.get("private.private_key")),
    "clientEmail": config.get("private.client_email"),
  };
  // Initialize the firebase admin app (skipped if credentials not configured locally)
  try {
    admin.initializeApp({
      credential: admin.credential.cert(adminConfig),
      databaseURL: config.get("firebase.databaseURL"),
    });
  } catch (e) {
    console.warn('[firebase] skipping initialization (credentials not configured):', (e as any)?.message);
  }

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);
  
  const port = process.env.PORT || parseInt(config.get("server.port"));

  app.enableCors({
    origin: '*',
  });
  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  app.useGlobalInterceptors(new StripSecretsInterceptor());

  await app.init();

  http.createServer(express).listen(port || 5000);
  let optionsNest: any = {};

  if (fs.existsSync(crPath) && fs.existsSync(pkPath)) {
    optionsNest = {
      cert: fs.readFileSync(crPath),
      key: fs.readFileSync(pkPath)
    }
    https.createServer(optionsNest, express).listen(443);
  }
}
bootstrap();
