export type Config = {
  db: {
    name: string;
    user: string;
    password: string;
    host: string;
    dialect: string;
    port: number;
    logging: boolean;
  };
  applicationName: string;
  nodeEnv: string;
  morgan: {
    enabled: boolean;
    format: string;
  };
  saltRounds: number;
  redis: {
    host: string;
    port: number;
  };
  jwt: {
    secret: string;
    expiresInAccess: number;
    expiresInRefresh: number;
  };
};
