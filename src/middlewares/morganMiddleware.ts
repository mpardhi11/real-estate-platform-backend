import { NextFunction, Request, Response } from "express";
import morgan from "morgan";
import { config } from "../config/index.js";

/**
 * Morgan stream configuration for logging HTTP requests using Winston logger.
 *
 * This configuration captures and formats HTTP request logs, and writes the log
 * details (including IP address, HTTP method, URL, status code, and response time)
 * to the Winston logger.
 *
 * @param {string} message - The formatted log message from Morgan middleware.
 *
 * @returns {void}
 *
 * @Usage
 * const app = express();
 * if (config.morgan.enabled) {
 *   app.use(morganStream);
 * }
 */
export const morganStream = config.morgan.enabled
  ? morgan(config.morgan.format, {
      stream: {
        /**
         * Custom write function for Morgan stream.
         *
         * Parses the Morgan log message to extract log details and formats them
         * into a log object, which is then logged using Winston logger.
         *
         * @param {string} message - The formatted log message from Morgan middleware.
         * The message is expected to be in the format: "IP_ADDRESS - METHOD URL STATUS RESPONSE_TIME"
         *
         * @returns {void}
         */
        write: (message: string): void => {
          const [ipAddress, , method, url, status, responseTime] = message.split(" ");
          const logObject = {
            ipAddress: ipAddress.trim(),
            method,
            url,
            status,
            responseTime: parseFloat(responseTime),
          };

          console.info("[morgan]", logObject);
        },
      },
    })
  : (req: Request, res: Response, next: NextFunction) => next(); // If disabled, pass through without logging
