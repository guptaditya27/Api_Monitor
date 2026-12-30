// Global application configuration.
// Use process environment variables when available and keep local fallbacks for templates.

require("dotenv").config();

const toPositiveInteger = (value, fallback) => {
    const parsedValue = parseInt(value, 10);
    return Number.isInteger(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
};

const config = {
    // Server configuration
    node_env: process.env.NODE_ENV || "development",
    port: toPositiveInteger(process.env.PORT, 5000),

    // MongoDB
    mongo: {
        uri: process.env.MONGO_URI || "mongodb://localhost:27017/api_monitoring",
        dbName: process.env.MONGO_DB_NAME || "api_monitoring",
    },

    // PostgreSQL
    postgres: {
        host: process.env.PG_HOST || "localhost",
        port: toPositiveInteger(process.env.PG_PORT, 5432),
        database: process.env.PG_DATABASE || "api_monitoring",
        user: process.env.PG_USER || "postgres",
        password: process.env.PG_PASSWORD || "postgres",
    },

    // RabbitMQ
    rabbitmq: {
        url: process.env.RABBITMQ_URL || "amqp://localhost:5672",
        queue: process.env.RABBITMQ_QUEUE || "api_hits",
        publisherConfirms: process.env.RABBITMQ_PUBLISHER_CONFIRMS === "true",
        retryAttempts: toPositiveInteger(process.env.RABBITMQ_RETRY_ATTEMPTS, 3),
        retryDelay: toPositiveInteger(process.env.RABBITMQ_RETRY_DELAY, 1000),
    },

    // JWT configuration template
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN || "24h",
        issuer: process.env.JWT_ISSUER || "api-monitor",
        audience: process.env.JWT_AUDIENCE || "api-monitor-api",
        algorithm: "HS256",
    },

    rateLimit: {
        windowMs: toPositiveInteger(process.env.RATE_LIMIT_WINDOW_MS, 60000),
        maxRequests: toPositiveInteger(process.env.RATE_LIMIT_MAX_REQUESTS, 100),
        limit: toPositiveInteger(process.env.RATE_LIMIT_MAX_REQUESTS, 100),
        standardHeaders: "draft-7",
        legacyHeaders: false,
        message: {
            success: false,
            message: "Too many requests. Please try again later.",
        },
    },
};

export default config;  