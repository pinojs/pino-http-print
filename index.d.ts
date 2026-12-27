import type { Transform, Writable } from 'node:stream'
import type { PrettyOptions } from 'pino-pretty'

declare function pinoHttpPrint (options?: pinoHttpPrint.TransportOptions): Transform

declare namespace pinoHttpPrint {
  interface HttpPrintOptions {
    all?: boolean
    colorize?: boolean
    translateTime?: boolean | string
    relativeUrl?: boolean
    lax?: boolean
  }

  interface TransportOptions extends HttpPrintOptions {
    destination?: number | string
    prettyOptions?: PrettyOptions
  }

  function httpPrintFactory (
    options?: HttpPrintOptions,
    prettyOptions?: PrettyOptions
  ): (stream?: Writable) => Transform
}

export = pinoHttpPrint
