import { expectError, expectType } from 'tsd'
import type { Transform, Writable } from 'node:stream'
import pinoHttpPrint = require('../')

const transportOptions: pinoHttpPrint.TransportOptions = {
  all: true,
  colorize: false,
  translateTime: 'yyyy-mm-dd HH:MM:ss.l o',
  relativeUrl: true,
  lax: true,
  destination: 1,
  prettyOptions: {
    levelFirst: true,
    messageKey: 'message'
  }
}

expectType<Transform>(pinoHttpPrint(transportOptions))
expectError(pinoHttpPrint({ unsupportedOption: true }))

const printer = pinoHttpPrint.httpPrintFactory(
  { all: true, colorize: false, translateTime: true, relativeUrl: true, lax: true },
  { ignore: 'pid,hostname' }
)
expectType<Transform>(printer())

declare const writable: Writable
expectType<Transform>(printer(writable))
expectError(pinoHttpPrint.httpPrintFactory({ destination: 1 }))
