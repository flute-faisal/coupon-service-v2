import {
  FastifyInstance,
  FastifyBaseLogger,
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault
} from 'fastify'
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'

export type FastifyTypebox = FastifyInstance<
  RawServerDefault,
  RawRequestDefaultExpression<RawServerDefault>,
  RawReplyDefaultExpression<RawServerDefault>,
  FastifyBaseLogger,
  TypeBoxTypeProvider
>;

/**
 * Handler for exit
 */
const exitHandler = (app: FastifyTypebox, exitCode: number) => {
  app.close(() => {
    app.log.info('Server closed')
    process.exit(exitCode)
  })
};

/**
 * Error Handling
 */
const unexpectedErrorHandler = (app: FastifyTypebox, error: any) => {
    app.log.error(error)
    exitHandler(app, 1)
};

/**
 * Application shutdown
 */
const gracefullyShutdown = (app: FastifyTypebox) => {
  app.log.info('Attempting to gracefully shutdown the app...')
  exitHandler(app, 0)
};

export { unexpectedErrorHandler, gracefullyShutdown }

