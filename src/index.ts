/*
 * Embassy
 * Copyright (c) 2017-2021 Tom Shawver
 */

export * from './Embassy'
export * from './Token'
export * from './errors/KeyNotFoundError'
export * from './errors/ScopeNotFoundError'
export * from './errors/TokenParseError'
export {
  asymmetricAlgorithms,
  symmetricAlgorithms,
  JsonWebTokenError,
  TokenExpiredError,
  NotBeforeError
} from './types'
export type {
  Serializable,
  ClaimValue,
  DomainScopes,
  DomainScopeMap,
  AsymmetricAlgorithm,
  SymmetricAlgorithm,
  SigningAlgorithm,
  PrivateKeyDefinition,
  KeyDefinition,
  ManualClaims,
  Claims,
  JWTHeader,
  EmbassyOptions,
  TokenOptions,
  TokenSigningOptions,
  TokenVerificationOptions
} from './types'
