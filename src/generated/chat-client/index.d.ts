
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model WhatsAppWorkspace
 * 
 */
export type WhatsAppWorkspace = $Result.DefaultSelection<Prisma.$WhatsAppWorkspacePayload>
/**
 * Model WhatsAppChannel
 * 
 */
export type WhatsAppChannel = $Result.DefaultSelection<Prisma.$WhatsAppChannelPayload>
/**
 * Model WhatsAppContact
 * 
 */
export type WhatsAppContact = $Result.DefaultSelection<Prisma.$WhatsAppContactPayload>
/**
 * Model WhatsAppConversation
 * 
 */
export type WhatsAppConversation = $Result.DefaultSelection<Prisma.$WhatsAppConversationPayload>
/**
 * Model WhatsAppMessage
 * 
 */
export type WhatsAppMessage = $Result.DefaultSelection<Prisma.$WhatsAppMessagePayload>
/**
 * Model WhatsAppMessageEvent
 * 
 */
export type WhatsAppMessageEvent = $Result.DefaultSelection<Prisma.$WhatsAppMessageEventPayload>
/**
 * Model WhatsAppWebhookEvent
 * 
 */
export type WhatsAppWebhookEvent = $Result.DefaultSelection<Prisma.$WhatsAppWebhookEventPayload>
/**
 * Model WhatsAppCampaign
 * 
 */
export type WhatsAppCampaign = $Result.DefaultSelection<Prisma.$WhatsAppCampaignPayload>
/**
 * Model WhatsAppCampaignRecipient
 * 
 */
export type WhatsAppCampaignRecipient = $Result.DefaultSelection<Prisma.$WhatsAppCampaignRecipientPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const WorkspaceStatus: {
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  ARCHIVED: 'ARCHIVED'
};

export type WorkspaceStatus = (typeof WorkspaceStatus)[keyof typeof WorkspaceStatus]


export const WhatsAppProvider: {
  EVOLUTION: 'EVOLUTION',
  BAILEYS: 'BAILEYS',
  CLOUD_API: 'CLOUD_API'
};

export type WhatsAppProvider = (typeof WhatsAppProvider)[keyof typeof WhatsAppProvider]


export const ChannelStatus: {
  DISCONNECTED: 'DISCONNECTED',
  CONNECTING: 'CONNECTING',
  CONNECTED: 'CONNECTED',
  ERROR: 'ERROR'
};

export type ChannelStatus = (typeof ChannelStatus)[keyof typeof ChannelStatus]


export const ConversationStatus: {
  OPEN: 'OPEN',
  PENDING: 'PENDING',
  RESOLVED: 'RESOLVED',
  ARCHIVED: 'ARCHIVED'
};

export type ConversationStatus = (typeof ConversationStatus)[keyof typeof ConversationStatus]


export const ConversationPriority: {
  LOW: 'LOW',
  NORMAL: 'NORMAL',
  HIGH: 'HIGH',
  URGENT: 'URGENT'
};

export type ConversationPriority = (typeof ConversationPriority)[keyof typeof ConversationPriority]


export const MessageDirection: {
  INBOUND: 'INBOUND',
  OUTBOUND: 'OUTBOUND',
  SYSTEM: 'SYSTEM'
};

export type MessageDirection = (typeof MessageDirection)[keyof typeof MessageDirection]


export const MessageKind: {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  AUDIO: 'AUDIO',
  VIDEO: 'VIDEO',
  DOCUMENT: 'DOCUMENT',
  TEMPLATE: 'TEMPLATE',
  CONTACT: 'CONTACT',
  LOCATION: 'LOCATION',
  REACTION: 'REACTION'
};

export type MessageKind = (typeof MessageKind)[keyof typeof MessageKind]


export const MessageStatus: {
  RECEIVED: 'RECEIVED',
  QUEUED: 'QUEUED',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED'
};

export type MessageStatus = (typeof MessageStatus)[keyof typeof MessageStatus]


export const MessageEventType: {
  RECEIVED: 'RECEIVED',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED',
  RETRIED: 'RETRIED'
};

export type MessageEventType = (typeof MessageEventType)[keyof typeof MessageEventType]


export const WebhookEventStatus: {
  RECEIVED: 'RECEIVED',
  PROCESSED: 'PROCESSED',
  FAILED: 'FAILED',
  IGNORED: 'IGNORED'
};

export type WebhookEventStatus = (typeof WebhookEventStatus)[keyof typeof WebhookEventStatus]


export const CampaignStatus: {
  DRAFT: 'DRAFT',
  SCHEDULED: 'SCHEDULED',
  RUNNING: 'RUNNING',
  PAUSED: 'PAUSED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

export type CampaignStatus = (typeof CampaignStatus)[keyof typeof CampaignStatus]


export const CampaignAudienceType: {
  TAG: 'TAG',
  CONTACT_LIST: 'CONTACT_LIST',
  SEGMENT: 'SEGMENT',
  IMPORT: 'IMPORT'
};

export type CampaignAudienceType = (typeof CampaignAudienceType)[keyof typeof CampaignAudienceType]


export const CampaignRecipientStatus: {
  PENDING: 'PENDING',
  QUEUED: 'QUEUED',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED',
  SKIPPED: 'SKIPPED'
};

export type CampaignRecipientStatus = (typeof CampaignRecipientStatus)[keyof typeof CampaignRecipientStatus]

}

export type WorkspaceStatus = $Enums.WorkspaceStatus

export const WorkspaceStatus: typeof $Enums.WorkspaceStatus

export type WhatsAppProvider = $Enums.WhatsAppProvider

export const WhatsAppProvider: typeof $Enums.WhatsAppProvider

export type ChannelStatus = $Enums.ChannelStatus

export const ChannelStatus: typeof $Enums.ChannelStatus

export type ConversationStatus = $Enums.ConversationStatus

export const ConversationStatus: typeof $Enums.ConversationStatus

export type ConversationPriority = $Enums.ConversationPriority

export const ConversationPriority: typeof $Enums.ConversationPriority

export type MessageDirection = $Enums.MessageDirection

export const MessageDirection: typeof $Enums.MessageDirection

export type MessageKind = $Enums.MessageKind

export const MessageKind: typeof $Enums.MessageKind

export type MessageStatus = $Enums.MessageStatus

export const MessageStatus: typeof $Enums.MessageStatus

export type MessageEventType = $Enums.MessageEventType

export const MessageEventType: typeof $Enums.MessageEventType

export type WebhookEventStatus = $Enums.WebhookEventStatus

export const WebhookEventStatus: typeof $Enums.WebhookEventStatus

export type CampaignStatus = $Enums.CampaignStatus

export const CampaignStatus: typeof $Enums.CampaignStatus

export type CampaignAudienceType = $Enums.CampaignAudienceType

export const CampaignAudienceType: typeof $Enums.CampaignAudienceType

export type CampaignRecipientStatus = $Enums.CampaignRecipientStatus

export const CampaignRecipientStatus: typeof $Enums.CampaignRecipientStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more WhatsAppWorkspaces
 * const whatsAppWorkspaces = await prisma.whatsAppWorkspace.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more WhatsAppWorkspaces
   * const whatsAppWorkspaces = await prisma.whatsAppWorkspace.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P]): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number }): $Utils.JsPromise<R>

  /**
   * Executes a raw MongoDB command and returns the result of it.
   * @example
   * ```
   * const user = await prisma.$runCommandRaw({
   *   aggregate: 'User',
   *   pipeline: [{ $match: { name: 'Bob' } }, { $project: { email: true, _id: false } }],
   *   explain: false,
   * })
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $runCommandRaw(command: Prisma.InputJsonObject): Prisma.PrismaPromise<Prisma.JsonObject>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.whatsAppWorkspace`: Exposes CRUD operations for the **WhatsAppWorkspace** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppWorkspaces
    * const whatsAppWorkspaces = await prisma.whatsAppWorkspace.findMany()
    * ```
    */
  get whatsAppWorkspace(): Prisma.WhatsAppWorkspaceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppChannel`: Exposes CRUD operations for the **WhatsAppChannel** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppChannels
    * const whatsAppChannels = await prisma.whatsAppChannel.findMany()
    * ```
    */
  get whatsAppChannel(): Prisma.WhatsAppChannelDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppContact`: Exposes CRUD operations for the **WhatsAppContact** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppContacts
    * const whatsAppContacts = await prisma.whatsAppContact.findMany()
    * ```
    */
  get whatsAppContact(): Prisma.WhatsAppContactDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppConversation`: Exposes CRUD operations for the **WhatsAppConversation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppConversations
    * const whatsAppConversations = await prisma.whatsAppConversation.findMany()
    * ```
    */
  get whatsAppConversation(): Prisma.WhatsAppConversationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppMessage`: Exposes CRUD operations for the **WhatsAppMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppMessages
    * const whatsAppMessages = await prisma.whatsAppMessage.findMany()
    * ```
    */
  get whatsAppMessage(): Prisma.WhatsAppMessageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppMessageEvent`: Exposes CRUD operations for the **WhatsAppMessageEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppMessageEvents
    * const whatsAppMessageEvents = await prisma.whatsAppMessageEvent.findMany()
    * ```
    */
  get whatsAppMessageEvent(): Prisma.WhatsAppMessageEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppWebhookEvent`: Exposes CRUD operations for the **WhatsAppWebhookEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppWebhookEvents
    * const whatsAppWebhookEvents = await prisma.whatsAppWebhookEvent.findMany()
    * ```
    */
  get whatsAppWebhookEvent(): Prisma.WhatsAppWebhookEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppCampaign`: Exposes CRUD operations for the **WhatsAppCampaign** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppCampaigns
    * const whatsAppCampaigns = await prisma.whatsAppCampaign.findMany()
    * ```
    */
  get whatsAppCampaign(): Prisma.WhatsAppCampaignDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.whatsAppCampaignRecipient`: Exposes CRUD operations for the **WhatsAppCampaignRecipient** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WhatsAppCampaignRecipients
    * const whatsAppCampaignRecipients = await prisma.whatsAppCampaignRecipient.findMany()
    * ```
    */
  get whatsAppCampaignRecipient(): Prisma.WhatsAppCampaignRecipientDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    WhatsAppWorkspace: 'WhatsAppWorkspace',
    WhatsAppChannel: 'WhatsAppChannel',
    WhatsAppContact: 'WhatsAppContact',
    WhatsAppConversation: 'WhatsAppConversation',
    WhatsAppMessage: 'WhatsAppMessage',
    WhatsAppMessageEvent: 'WhatsAppMessageEvent',
    WhatsAppWebhookEvent: 'WhatsAppWebhookEvent',
    WhatsAppCampaign: 'WhatsAppCampaign',
    WhatsAppCampaignRecipient: 'WhatsAppCampaignRecipient'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "whatsAppWorkspace" | "whatsAppChannel" | "whatsAppContact" | "whatsAppConversation" | "whatsAppMessage" | "whatsAppMessageEvent" | "whatsAppWebhookEvent" | "whatsAppCampaign" | "whatsAppCampaignRecipient"
      txIsolationLevel: never
    }
    model: {
      WhatsAppWorkspace: {
        payload: Prisma.$WhatsAppWorkspacePayload<ExtArgs>
        fields: Prisma.WhatsAppWorkspaceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppWorkspaceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppWorkspaceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>
          }
          findFirst: {
            args: Prisma.WhatsAppWorkspaceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppWorkspaceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>
          }
          findMany: {
            args: Prisma.WhatsAppWorkspaceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>[]
          }
          create: {
            args: Prisma.WhatsAppWorkspaceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>
          }
          createMany: {
            args: Prisma.WhatsAppWorkspaceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppWorkspaceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>
          }
          update: {
            args: Prisma.WhatsAppWorkspaceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppWorkspaceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppWorkspaceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppWorkspaceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWorkspacePayload>
          }
          aggregate: {
            args: Prisma.WhatsAppWorkspaceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppWorkspace>
          }
          groupBy: {
            args: Prisma.WhatsAppWorkspaceGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppWorkspaceGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppWorkspaceFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppWorkspaceAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppWorkspaceCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppWorkspaceCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppChannel: {
        payload: Prisma.$WhatsAppChannelPayload<ExtArgs>
        fields: Prisma.WhatsAppChannelFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppChannelFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppChannelFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppChannelFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppChannelFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>
          }
          findMany: {
            args: Prisma.WhatsAppChannelFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>[]
          }
          create: {
            args: Prisma.WhatsAppChannelCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>
          }
          createMany: {
            args: Prisma.WhatsAppChannelCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppChannelDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>
          }
          update: {
            args: Prisma.WhatsAppChannelUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppChannelDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppChannelUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppChannelUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppChannelPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppChannelAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppChannel>
          }
          groupBy: {
            args: Prisma.WhatsAppChannelGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppChannelGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppChannelFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppChannelAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppChannelCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppChannelCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppContact: {
        payload: Prisma.$WhatsAppContactPayload<ExtArgs>
        fields: Prisma.WhatsAppContactFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppContactFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppContactFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppContactFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppContactFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>
          }
          findMany: {
            args: Prisma.WhatsAppContactFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>[]
          }
          create: {
            args: Prisma.WhatsAppContactCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>
          }
          createMany: {
            args: Prisma.WhatsAppContactCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppContactDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>
          }
          update: {
            args: Prisma.WhatsAppContactUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppContactDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppContactUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppContactUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppContactPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppContactAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppContact>
          }
          groupBy: {
            args: Prisma.WhatsAppContactGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppContactGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppContactFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppContactAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppContactCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppContactCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppConversation: {
        payload: Prisma.$WhatsAppConversationPayload<ExtArgs>
        fields: Prisma.WhatsAppConversationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppConversationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppConversationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppConversationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppConversationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>
          }
          findMany: {
            args: Prisma.WhatsAppConversationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>[]
          }
          create: {
            args: Prisma.WhatsAppConversationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>
          }
          createMany: {
            args: Prisma.WhatsAppConversationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppConversationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>
          }
          update: {
            args: Prisma.WhatsAppConversationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppConversationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppConversationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppConversationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppConversationPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppConversationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppConversation>
          }
          groupBy: {
            args: Prisma.WhatsAppConversationGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppConversationGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppConversationFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppConversationAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppConversationCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppConversationCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppMessage: {
        payload: Prisma.$WhatsAppMessagePayload<ExtArgs>
        fields: Prisma.WhatsAppMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>
          }
          findFirst: {
            args: Prisma.WhatsAppMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>
          }
          findMany: {
            args: Prisma.WhatsAppMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>[]
          }
          create: {
            args: Prisma.WhatsAppMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>
          }
          createMany: {
            args: Prisma.WhatsAppMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>
          }
          update: {
            args: Prisma.WhatsAppMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessagePayload>
          }
          aggregate: {
            args: Prisma.WhatsAppMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppMessage>
          }
          groupBy: {
            args: Prisma.WhatsAppMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppMessageGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppMessageFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppMessageAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppMessageCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppMessageCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppMessageEvent: {
        payload: Prisma.$WhatsAppMessageEventPayload<ExtArgs>
        fields: Prisma.WhatsAppMessageEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppMessageEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppMessageEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppMessageEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppMessageEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>
          }
          findMany: {
            args: Prisma.WhatsAppMessageEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>[]
          }
          create: {
            args: Prisma.WhatsAppMessageEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>
          }
          createMany: {
            args: Prisma.WhatsAppMessageEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppMessageEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>
          }
          update: {
            args: Prisma.WhatsAppMessageEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppMessageEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppMessageEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppMessageEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppMessageEventPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppMessageEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppMessageEvent>
          }
          groupBy: {
            args: Prisma.WhatsAppMessageEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppMessageEventGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppMessageEventFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppMessageEventAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppMessageEventCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppMessageEventCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppWebhookEvent: {
        payload: Prisma.$WhatsAppWebhookEventPayload<ExtArgs>
        fields: Prisma.WhatsAppWebhookEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppWebhookEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppWebhookEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppWebhookEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppWebhookEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>
          }
          findMany: {
            args: Prisma.WhatsAppWebhookEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>[]
          }
          create: {
            args: Prisma.WhatsAppWebhookEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>
          }
          createMany: {
            args: Prisma.WhatsAppWebhookEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppWebhookEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>
          }
          update: {
            args: Prisma.WhatsAppWebhookEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppWebhookEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppWebhookEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppWebhookEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppWebhookEventPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppWebhookEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppWebhookEvent>
          }
          groupBy: {
            args: Prisma.WhatsAppWebhookEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppWebhookEventGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppWebhookEventFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppWebhookEventAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppWebhookEventCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppWebhookEventCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppCampaign: {
        payload: Prisma.$WhatsAppCampaignPayload<ExtArgs>
        fields: Prisma.WhatsAppCampaignFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppCampaignFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppCampaignFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppCampaignFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppCampaignFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>
          }
          findMany: {
            args: Prisma.WhatsAppCampaignFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>[]
          }
          create: {
            args: Prisma.WhatsAppCampaignCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>
          }
          createMany: {
            args: Prisma.WhatsAppCampaignCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppCampaignDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>
          }
          update: {
            args: Prisma.WhatsAppCampaignUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppCampaignDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppCampaignUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppCampaignUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppCampaignAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppCampaign>
          }
          groupBy: {
            args: Prisma.WhatsAppCampaignGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppCampaignGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppCampaignFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppCampaignAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppCampaignCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppCampaignCountAggregateOutputType> | number
          }
        }
      }
      WhatsAppCampaignRecipient: {
        payload: Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>
        fields: Prisma.WhatsAppCampaignRecipientFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WhatsAppCampaignRecipientFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WhatsAppCampaignRecipientFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>
          }
          findFirst: {
            args: Prisma.WhatsAppCampaignRecipientFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WhatsAppCampaignRecipientFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>
          }
          findMany: {
            args: Prisma.WhatsAppCampaignRecipientFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>[]
          }
          create: {
            args: Prisma.WhatsAppCampaignRecipientCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>
          }
          createMany: {
            args: Prisma.WhatsAppCampaignRecipientCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.WhatsAppCampaignRecipientDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>
          }
          update: {
            args: Prisma.WhatsAppCampaignRecipientUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>
          }
          deleteMany: {
            args: Prisma.WhatsAppCampaignRecipientDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WhatsAppCampaignRecipientUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WhatsAppCampaignRecipientUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WhatsAppCampaignRecipientPayload>
          }
          aggregate: {
            args: Prisma.WhatsAppCampaignRecipientAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWhatsAppCampaignRecipient>
          }
          groupBy: {
            args: Prisma.WhatsAppCampaignRecipientGroupByArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppCampaignRecipientGroupByOutputType>[]
          }
          findRaw: {
            args: Prisma.WhatsAppCampaignRecipientFindRawArgs<ExtArgs>
            result: JsonObject
          }
          aggregateRaw: {
            args: Prisma.WhatsAppCampaignRecipientAggregateRawArgs<ExtArgs>
            result: JsonObject
          }
          count: {
            args: Prisma.WhatsAppCampaignRecipientCountArgs<ExtArgs>
            result: $Utils.Optional<WhatsAppCampaignRecipientCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $runCommandRaw: {
          args: Prisma.InputJsonObject,
          result: Prisma.JsonObject
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    whatsAppWorkspace?: WhatsAppWorkspaceOmit
    whatsAppChannel?: WhatsAppChannelOmit
    whatsAppContact?: WhatsAppContactOmit
    whatsAppConversation?: WhatsAppConversationOmit
    whatsAppMessage?: WhatsAppMessageOmit
    whatsAppMessageEvent?: WhatsAppMessageEventOmit
    whatsAppWebhookEvent?: WhatsAppWebhookEventOmit
    whatsAppCampaign?: WhatsAppCampaignOmit
    whatsAppCampaignRecipient?: WhatsAppCampaignRecipientOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type WhatsAppWorkspaceCountOutputType
   */

  export type WhatsAppWorkspaceCountOutputType = {
    channels: number
    campaigns: number
    contacts: number
    conversations: number
    messages: number
    webhooks: number
  }

  export type WhatsAppWorkspaceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    channels?: boolean | WhatsAppWorkspaceCountOutputTypeCountChannelsArgs
    campaigns?: boolean | WhatsAppWorkspaceCountOutputTypeCountCampaignsArgs
    contacts?: boolean | WhatsAppWorkspaceCountOutputTypeCountContactsArgs
    conversations?: boolean | WhatsAppWorkspaceCountOutputTypeCountConversationsArgs
    messages?: boolean | WhatsAppWorkspaceCountOutputTypeCountMessagesArgs
    webhooks?: boolean | WhatsAppWorkspaceCountOutputTypeCountWebhooksArgs
  }

  // Custom InputTypes
  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspaceCountOutputType
     */
    select?: WhatsAppWorkspaceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeCountChannelsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppChannelWhereInput
  }

  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeCountCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppCampaignWhereInput
  }

  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeCountContactsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppContactWhereInput
  }

  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeCountConversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppConversationWhereInput
  }

  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageWhereInput
  }

  /**
   * WhatsAppWorkspaceCountOutputType without action
   */
  export type WhatsAppWorkspaceCountOutputTypeCountWebhooksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppWebhookEventWhereInput
  }


  /**
   * Count Type WhatsAppChannelCountOutputType
   */

  export type WhatsAppChannelCountOutputType = {
    campaigns: number
    conversations: number
    messages: number
    webhooks: number
  }

  export type WhatsAppChannelCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaigns?: boolean | WhatsAppChannelCountOutputTypeCountCampaignsArgs
    conversations?: boolean | WhatsAppChannelCountOutputTypeCountConversationsArgs
    messages?: boolean | WhatsAppChannelCountOutputTypeCountMessagesArgs
    webhooks?: boolean | WhatsAppChannelCountOutputTypeCountWebhooksArgs
  }

  // Custom InputTypes
  /**
   * WhatsAppChannelCountOutputType without action
   */
  export type WhatsAppChannelCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannelCountOutputType
     */
    select?: WhatsAppChannelCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WhatsAppChannelCountOutputType without action
   */
  export type WhatsAppChannelCountOutputTypeCountCampaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppCampaignWhereInput
  }

  /**
   * WhatsAppChannelCountOutputType without action
   */
  export type WhatsAppChannelCountOutputTypeCountConversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppConversationWhereInput
  }

  /**
   * WhatsAppChannelCountOutputType without action
   */
  export type WhatsAppChannelCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageWhereInput
  }

  /**
   * WhatsAppChannelCountOutputType without action
   */
  export type WhatsAppChannelCountOutputTypeCountWebhooksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppWebhookEventWhereInput
  }


  /**
   * Count Type WhatsAppContactCountOutputType
   */

  export type WhatsAppContactCountOutputType = {
    campaignRecipients: number
    conversations: number
    messages: number
  }

  export type WhatsAppContactCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaignRecipients?: boolean | WhatsAppContactCountOutputTypeCountCampaignRecipientsArgs
    conversations?: boolean | WhatsAppContactCountOutputTypeCountConversationsArgs
    messages?: boolean | WhatsAppContactCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * WhatsAppContactCountOutputType without action
   */
  export type WhatsAppContactCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContactCountOutputType
     */
    select?: WhatsAppContactCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WhatsAppContactCountOutputType without action
   */
  export type WhatsAppContactCountOutputTypeCountCampaignRecipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppCampaignRecipientWhereInput
  }

  /**
   * WhatsAppContactCountOutputType without action
   */
  export type WhatsAppContactCountOutputTypeCountConversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppConversationWhereInput
  }

  /**
   * WhatsAppContactCountOutputType without action
   */
  export type WhatsAppContactCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageWhereInput
  }


  /**
   * Count Type WhatsAppConversationCountOutputType
   */

  export type WhatsAppConversationCountOutputType = {
    messages: number
  }

  export type WhatsAppConversationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | WhatsAppConversationCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * WhatsAppConversationCountOutputType without action
   */
  export type WhatsAppConversationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversationCountOutputType
     */
    select?: WhatsAppConversationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WhatsAppConversationCountOutputType without action
   */
  export type WhatsAppConversationCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageWhereInput
  }


  /**
   * Count Type WhatsAppMessageCountOutputType
   */

  export type WhatsAppMessageCountOutputType = {
    events: number
  }

  export type WhatsAppMessageCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    events?: boolean | WhatsAppMessageCountOutputTypeCountEventsArgs
  }

  // Custom InputTypes
  /**
   * WhatsAppMessageCountOutputType without action
   */
  export type WhatsAppMessageCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageCountOutputType
     */
    select?: WhatsAppMessageCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WhatsAppMessageCountOutputType without action
   */
  export type WhatsAppMessageCountOutputTypeCountEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageEventWhereInput
  }


  /**
   * Count Type WhatsAppCampaignCountOutputType
   */

  export type WhatsAppCampaignCountOutputType = {
    recipients: number
  }

  export type WhatsAppCampaignCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recipients?: boolean | WhatsAppCampaignCountOutputTypeCountRecipientsArgs
  }

  // Custom InputTypes
  /**
   * WhatsAppCampaignCountOutputType without action
   */
  export type WhatsAppCampaignCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignCountOutputType
     */
    select?: WhatsAppCampaignCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WhatsAppCampaignCountOutputType without action
   */
  export type WhatsAppCampaignCountOutputTypeCountRecipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppCampaignRecipientWhereInput
  }


  /**
   * Models
   */

  /**
   * Model WhatsAppWorkspace
   */

  export type AggregateWhatsAppWorkspace = {
    _count: WhatsAppWorkspaceCountAggregateOutputType | null
    _min: WhatsAppWorkspaceMinAggregateOutputType | null
    _max: WhatsAppWorkspaceMaxAggregateOutputType | null
  }

  export type WhatsAppWorkspaceMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    coreOwnerUserId: string | null
    timezone: string | null
    status: $Enums.WorkspaceStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppWorkspaceMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    coreOwnerUserId: string | null
    timezone: string | null
    status: $Enums.WorkspaceStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppWorkspaceCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    coreOwnerUserId: number
    timezone: number
    status: number
    settings: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppWorkspaceMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    coreOwnerUserId?: true
    timezone?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppWorkspaceMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    coreOwnerUserId?: true
    timezone?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppWorkspaceCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    coreOwnerUserId?: true
    timezone?: true
    status?: true
    settings?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppWorkspaceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppWorkspace to aggregate.
     */
    where?: WhatsAppWorkspaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWorkspaces to fetch.
     */
    orderBy?: WhatsAppWorkspaceOrderByWithRelationInput | WhatsAppWorkspaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppWorkspaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWorkspaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWorkspaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppWorkspaces
    **/
    _count?: true | WhatsAppWorkspaceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppWorkspaceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppWorkspaceMaxAggregateInputType
  }

  export type GetWhatsAppWorkspaceAggregateType<T extends WhatsAppWorkspaceAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppWorkspace]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppWorkspace[P]>
      : GetScalarType<T[P], AggregateWhatsAppWorkspace[P]>
  }




  export type WhatsAppWorkspaceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppWorkspaceWhereInput
    orderBy?: WhatsAppWorkspaceOrderByWithAggregationInput | WhatsAppWorkspaceOrderByWithAggregationInput[]
    by: WhatsAppWorkspaceScalarFieldEnum[] | WhatsAppWorkspaceScalarFieldEnum
    having?: WhatsAppWorkspaceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppWorkspaceCountAggregateInputType | true
    _min?: WhatsAppWorkspaceMinAggregateInputType
    _max?: WhatsAppWorkspaceMaxAggregateInputType
  }

  export type WhatsAppWorkspaceGroupByOutputType = {
    id: string
    name: string
    slug: string | null
    coreOwnerUserId: string | null
    timezone: string
    status: $Enums.WorkspaceStatus
    settings: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppWorkspaceCountAggregateOutputType | null
    _min: WhatsAppWorkspaceMinAggregateOutputType | null
    _max: WhatsAppWorkspaceMaxAggregateOutputType | null
  }

  type GetWhatsAppWorkspaceGroupByPayload<T extends WhatsAppWorkspaceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppWorkspaceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppWorkspaceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppWorkspaceGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppWorkspaceGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppWorkspaceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    coreOwnerUserId?: boolean
    timezone?: boolean
    status?: boolean
    settings?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    channels?: boolean | WhatsAppWorkspace$channelsArgs<ExtArgs>
    campaigns?: boolean | WhatsAppWorkspace$campaignsArgs<ExtArgs>
    contacts?: boolean | WhatsAppWorkspace$contactsArgs<ExtArgs>
    conversations?: boolean | WhatsAppWorkspace$conversationsArgs<ExtArgs>
    messages?: boolean | WhatsAppWorkspace$messagesArgs<ExtArgs>
    webhooks?: boolean | WhatsAppWorkspace$webhooksArgs<ExtArgs>
    _count?: boolean | WhatsAppWorkspaceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppWorkspace"]>



  export type WhatsAppWorkspaceSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    coreOwnerUserId?: boolean
    timezone?: boolean
    status?: boolean
    settings?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppWorkspaceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "coreOwnerUserId" | "timezone" | "status" | "settings" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppWorkspace"]>
  export type WhatsAppWorkspaceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    channels?: boolean | WhatsAppWorkspace$channelsArgs<ExtArgs>
    campaigns?: boolean | WhatsAppWorkspace$campaignsArgs<ExtArgs>
    contacts?: boolean | WhatsAppWorkspace$contactsArgs<ExtArgs>
    conversations?: boolean | WhatsAppWorkspace$conversationsArgs<ExtArgs>
    messages?: boolean | WhatsAppWorkspace$messagesArgs<ExtArgs>
    webhooks?: boolean | WhatsAppWorkspace$webhooksArgs<ExtArgs>
    _count?: boolean | WhatsAppWorkspaceCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $WhatsAppWorkspacePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppWorkspace"
    objects: {
      channels: Prisma.$WhatsAppChannelPayload<ExtArgs>[]
      campaigns: Prisma.$WhatsAppCampaignPayload<ExtArgs>[]
      contacts: Prisma.$WhatsAppContactPayload<ExtArgs>[]
      conversations: Prisma.$WhatsAppConversationPayload<ExtArgs>[]
      messages: Prisma.$WhatsAppMessagePayload<ExtArgs>[]
      webhooks: Prisma.$WhatsAppWebhookEventPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string | null
      coreOwnerUserId: string | null
      timezone: string
      status: $Enums.WorkspaceStatus
      settings: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppWorkspace"]>
    composites: {}
  }

  type WhatsAppWorkspaceGetPayload<S extends boolean | null | undefined | WhatsAppWorkspaceDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppWorkspacePayload, S>

  type WhatsAppWorkspaceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppWorkspaceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppWorkspaceCountAggregateInputType | true
    }

  export interface WhatsAppWorkspaceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppWorkspace'], meta: { name: 'WhatsAppWorkspace' } }
    /**
     * Find zero or one WhatsAppWorkspace that matches the filter.
     * @param {WhatsAppWorkspaceFindUniqueArgs} args - Arguments to find a WhatsAppWorkspace
     * @example
     * // Get one WhatsAppWorkspace
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppWorkspaceFindUniqueArgs>(args: SelectSubset<T, WhatsAppWorkspaceFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppWorkspace that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppWorkspaceFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppWorkspace
     * @example
     * // Get one WhatsAppWorkspace
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppWorkspaceFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppWorkspaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppWorkspace that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceFindFirstArgs} args - Arguments to find a WhatsAppWorkspace
     * @example
     * // Get one WhatsAppWorkspace
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppWorkspaceFindFirstArgs>(args?: SelectSubset<T, WhatsAppWorkspaceFindFirstArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppWorkspace that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceFindFirstOrThrowArgs} args - Arguments to find a WhatsAppWorkspace
     * @example
     * // Get one WhatsAppWorkspace
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppWorkspaceFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppWorkspaceFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppWorkspaces that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppWorkspaces
     * const whatsAppWorkspaces = await prisma.whatsAppWorkspace.findMany()
     * 
     * // Get first 10 WhatsAppWorkspaces
     * const whatsAppWorkspaces = await prisma.whatsAppWorkspace.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppWorkspaceWithIdOnly = await prisma.whatsAppWorkspace.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppWorkspaceFindManyArgs>(args?: SelectSubset<T, WhatsAppWorkspaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppWorkspace.
     * @param {WhatsAppWorkspaceCreateArgs} args - Arguments to create a WhatsAppWorkspace.
     * @example
     * // Create one WhatsAppWorkspace
     * const WhatsAppWorkspace = await prisma.whatsAppWorkspace.create({
     *   data: {
     *     // ... data to create a WhatsAppWorkspace
     *   }
     * })
     * 
     */
    create<T extends WhatsAppWorkspaceCreateArgs>(args: SelectSubset<T, WhatsAppWorkspaceCreateArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppWorkspaces.
     * @param {WhatsAppWorkspaceCreateManyArgs} args - Arguments to create many WhatsAppWorkspaces.
     * @example
     * // Create many WhatsAppWorkspaces
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppWorkspaceCreateManyArgs>(args?: SelectSubset<T, WhatsAppWorkspaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppWorkspace.
     * @param {WhatsAppWorkspaceDeleteArgs} args - Arguments to delete one WhatsAppWorkspace.
     * @example
     * // Delete one WhatsAppWorkspace
     * const WhatsAppWorkspace = await prisma.whatsAppWorkspace.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppWorkspace
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppWorkspaceDeleteArgs>(args: SelectSubset<T, WhatsAppWorkspaceDeleteArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppWorkspace.
     * @param {WhatsAppWorkspaceUpdateArgs} args - Arguments to update one WhatsAppWorkspace.
     * @example
     * // Update one WhatsAppWorkspace
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppWorkspaceUpdateArgs>(args: SelectSubset<T, WhatsAppWorkspaceUpdateArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppWorkspaces.
     * @param {WhatsAppWorkspaceDeleteManyArgs} args - Arguments to filter WhatsAppWorkspaces to delete.
     * @example
     * // Delete a few WhatsAppWorkspaces
     * const { count } = await prisma.whatsAppWorkspace.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppWorkspaceDeleteManyArgs>(args?: SelectSubset<T, WhatsAppWorkspaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppWorkspaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppWorkspaces
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppWorkspaceUpdateManyArgs>(args: SelectSubset<T, WhatsAppWorkspaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppWorkspace.
     * @param {WhatsAppWorkspaceUpsertArgs} args - Arguments to update or create a WhatsAppWorkspace.
     * @example
     * // Update or create a WhatsAppWorkspace
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.upsert({
     *   create: {
     *     // ... data to create a WhatsAppWorkspace
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppWorkspace we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppWorkspaceUpsertArgs>(args: SelectSubset<T, WhatsAppWorkspaceUpsertArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppWorkspaces that matches the filter.
     * @param {WhatsAppWorkspaceFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppWorkspaceFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppWorkspace.
     * @param {WhatsAppWorkspaceAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppWorkspace = await prisma.whatsAppWorkspace.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppWorkspaceAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppWorkspaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceCountArgs} args - Arguments to filter WhatsAppWorkspaces to count.
     * @example
     * // Count the number of WhatsAppWorkspaces
     * const count = await prisma.whatsAppWorkspace.count({
     *   where: {
     *     // ... the filter for the WhatsAppWorkspaces we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppWorkspaceCountArgs>(
      args?: Subset<T, WhatsAppWorkspaceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppWorkspaceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppWorkspace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppWorkspaceAggregateArgs>(args: Subset<T, WhatsAppWorkspaceAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppWorkspaceAggregateType<T>>

    /**
     * Group by WhatsAppWorkspace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWorkspaceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppWorkspaceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppWorkspaceGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppWorkspaceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppWorkspaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppWorkspaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppWorkspace model
   */
  readonly fields: WhatsAppWorkspaceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppWorkspace.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppWorkspaceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    channels<T extends WhatsAppWorkspace$channelsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspace$channelsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    campaigns<T extends WhatsAppWorkspace$campaignsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspace$campaignsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    contacts<T extends WhatsAppWorkspace$contactsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspace$contactsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    conversations<T extends WhatsAppWorkspace$conversationsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspace$conversationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    messages<T extends WhatsAppWorkspace$messagesArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspace$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    webhooks<T extends WhatsAppWorkspace$webhooksArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspace$webhooksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppWorkspace model
   */
  interface WhatsAppWorkspaceFieldRefs {
    readonly id: FieldRef<"WhatsAppWorkspace", 'String'>
    readonly name: FieldRef<"WhatsAppWorkspace", 'String'>
    readonly slug: FieldRef<"WhatsAppWorkspace", 'String'>
    readonly coreOwnerUserId: FieldRef<"WhatsAppWorkspace", 'String'>
    readonly timezone: FieldRef<"WhatsAppWorkspace", 'String'>
    readonly status: FieldRef<"WhatsAppWorkspace", 'WorkspaceStatus'>
    readonly settings: FieldRef<"WhatsAppWorkspace", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppWorkspace", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppWorkspace", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppWorkspace findUnique
   */
  export type WhatsAppWorkspaceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWorkspace to fetch.
     */
    where: WhatsAppWorkspaceWhereUniqueInput
  }

  /**
   * WhatsAppWorkspace findUniqueOrThrow
   */
  export type WhatsAppWorkspaceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWorkspace to fetch.
     */
    where: WhatsAppWorkspaceWhereUniqueInput
  }

  /**
   * WhatsAppWorkspace findFirst
   */
  export type WhatsAppWorkspaceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWorkspace to fetch.
     */
    where?: WhatsAppWorkspaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWorkspaces to fetch.
     */
    orderBy?: WhatsAppWorkspaceOrderByWithRelationInput | WhatsAppWorkspaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppWorkspaces.
     */
    cursor?: WhatsAppWorkspaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWorkspaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWorkspaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppWorkspaces.
     */
    distinct?: WhatsAppWorkspaceScalarFieldEnum | WhatsAppWorkspaceScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace findFirstOrThrow
   */
  export type WhatsAppWorkspaceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWorkspace to fetch.
     */
    where?: WhatsAppWorkspaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWorkspaces to fetch.
     */
    orderBy?: WhatsAppWorkspaceOrderByWithRelationInput | WhatsAppWorkspaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppWorkspaces.
     */
    cursor?: WhatsAppWorkspaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWorkspaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWorkspaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppWorkspaces.
     */
    distinct?: WhatsAppWorkspaceScalarFieldEnum | WhatsAppWorkspaceScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace findMany
   */
  export type WhatsAppWorkspaceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWorkspaces to fetch.
     */
    where?: WhatsAppWorkspaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWorkspaces to fetch.
     */
    orderBy?: WhatsAppWorkspaceOrderByWithRelationInput | WhatsAppWorkspaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppWorkspaces.
     */
    cursor?: WhatsAppWorkspaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWorkspaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWorkspaces.
     */
    skip?: number
    distinct?: WhatsAppWorkspaceScalarFieldEnum | WhatsAppWorkspaceScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace create
   */
  export type WhatsAppWorkspaceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppWorkspace.
     */
    data: XOR<WhatsAppWorkspaceCreateInput, WhatsAppWorkspaceUncheckedCreateInput>
  }

  /**
   * WhatsAppWorkspace createMany
   */
  export type WhatsAppWorkspaceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppWorkspaces.
     */
    data: WhatsAppWorkspaceCreateManyInput | WhatsAppWorkspaceCreateManyInput[]
  }

  /**
   * WhatsAppWorkspace update
   */
  export type WhatsAppWorkspaceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppWorkspace.
     */
    data: XOR<WhatsAppWorkspaceUpdateInput, WhatsAppWorkspaceUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppWorkspace to update.
     */
    where: WhatsAppWorkspaceWhereUniqueInput
  }

  /**
   * WhatsAppWorkspace updateMany
   */
  export type WhatsAppWorkspaceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppWorkspaces.
     */
    data: XOR<WhatsAppWorkspaceUpdateManyMutationInput, WhatsAppWorkspaceUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppWorkspaces to update
     */
    where?: WhatsAppWorkspaceWhereInput
    /**
     * Limit how many WhatsAppWorkspaces to update.
     */
    limit?: number
  }

  /**
   * WhatsAppWorkspace upsert
   */
  export type WhatsAppWorkspaceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppWorkspace to update in case it exists.
     */
    where: WhatsAppWorkspaceWhereUniqueInput
    /**
     * In case the WhatsAppWorkspace found by the `where` argument doesn't exist, create a new WhatsAppWorkspace with this data.
     */
    create: XOR<WhatsAppWorkspaceCreateInput, WhatsAppWorkspaceUncheckedCreateInput>
    /**
     * In case the WhatsAppWorkspace was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppWorkspaceUpdateInput, WhatsAppWorkspaceUncheckedUpdateInput>
  }

  /**
   * WhatsAppWorkspace delete
   */
  export type WhatsAppWorkspaceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppWorkspace to delete.
     */
    where: WhatsAppWorkspaceWhereUniqueInput
  }

  /**
   * WhatsAppWorkspace deleteMany
   */
  export type WhatsAppWorkspaceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppWorkspaces to delete
     */
    where?: WhatsAppWorkspaceWhereInput
    /**
     * Limit how many WhatsAppWorkspaces to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppWorkspace findRaw
   */
  export type WhatsAppWorkspaceFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppWorkspace aggregateRaw
   */
  export type WhatsAppWorkspaceAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppWorkspace.channels
   */
  export type WhatsAppWorkspace$channelsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    where?: WhatsAppChannelWhereInput
    orderBy?: WhatsAppChannelOrderByWithRelationInput | WhatsAppChannelOrderByWithRelationInput[]
    cursor?: WhatsAppChannelWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppChannelScalarFieldEnum | WhatsAppChannelScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace.campaigns
   */
  export type WhatsAppWorkspace$campaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    where?: WhatsAppCampaignWhereInput
    orderBy?: WhatsAppCampaignOrderByWithRelationInput | WhatsAppCampaignOrderByWithRelationInput[]
    cursor?: WhatsAppCampaignWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppCampaignScalarFieldEnum | WhatsAppCampaignScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace.contacts
   */
  export type WhatsAppWorkspace$contactsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    where?: WhatsAppContactWhereInput
    orderBy?: WhatsAppContactOrderByWithRelationInput | WhatsAppContactOrderByWithRelationInput[]
    cursor?: WhatsAppContactWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppContactScalarFieldEnum | WhatsAppContactScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace.conversations
   */
  export type WhatsAppWorkspace$conversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    where?: WhatsAppConversationWhereInput
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    cursor?: WhatsAppConversationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppConversationScalarFieldEnum | WhatsAppConversationScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace.messages
   */
  export type WhatsAppWorkspace$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    where?: WhatsAppMessageWhereInput
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    cursor?: WhatsAppMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace.webhooks
   */
  export type WhatsAppWorkspace$webhooksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    where?: WhatsAppWebhookEventWhereInput
    orderBy?: WhatsAppWebhookEventOrderByWithRelationInput | WhatsAppWebhookEventOrderByWithRelationInput[]
    cursor?: WhatsAppWebhookEventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppWebhookEventScalarFieldEnum | WhatsAppWebhookEventScalarFieldEnum[]
  }

  /**
   * WhatsAppWorkspace without action
   */
  export type WhatsAppWorkspaceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppChannel
   */

  export type AggregateWhatsAppChannel = {
    _count: WhatsAppChannelCountAggregateOutputType | null
    _min: WhatsAppChannelMinAggregateOutputType | null
    _max: WhatsAppChannelMaxAggregateOutputType | null
  }

  export type WhatsAppChannelMinAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    name: string | null
    provider: $Enums.WhatsAppProvider | null
    status: $Enums.ChannelStatus | null
    phoneNumber: string | null
    phoneNumberLabel: string | null
    instanceKey: string | null
    externalInstanceId: string | null
    qrCode: string | null
    webhookUrl: string | null
    lastConnectedAt: Date | null
    lastDisconnectedAt: Date | null
    lastHeartbeatAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppChannelMaxAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    name: string | null
    provider: $Enums.WhatsAppProvider | null
    status: $Enums.ChannelStatus | null
    phoneNumber: string | null
    phoneNumberLabel: string | null
    instanceKey: string | null
    externalInstanceId: string | null
    qrCode: string | null
    webhookUrl: string | null
    lastConnectedAt: Date | null
    lastDisconnectedAt: Date | null
    lastHeartbeatAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppChannelCountAggregateOutputType = {
    id: number
    workspaceId: number
    name: number
    provider: number
    status: number
    phoneNumber: number
    phoneNumberLabel: number
    instanceKey: number
    externalInstanceId: number
    qrCode: number
    webhookUrl: number
    lastConnectedAt: number
    lastDisconnectedAt: number
    lastHeartbeatAt: number
    metadata: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppChannelMinAggregateInputType = {
    id?: true
    workspaceId?: true
    name?: true
    provider?: true
    status?: true
    phoneNumber?: true
    phoneNumberLabel?: true
    instanceKey?: true
    externalInstanceId?: true
    qrCode?: true
    webhookUrl?: true
    lastConnectedAt?: true
    lastDisconnectedAt?: true
    lastHeartbeatAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppChannelMaxAggregateInputType = {
    id?: true
    workspaceId?: true
    name?: true
    provider?: true
    status?: true
    phoneNumber?: true
    phoneNumberLabel?: true
    instanceKey?: true
    externalInstanceId?: true
    qrCode?: true
    webhookUrl?: true
    lastConnectedAt?: true
    lastDisconnectedAt?: true
    lastHeartbeatAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppChannelCountAggregateInputType = {
    id?: true
    workspaceId?: true
    name?: true
    provider?: true
    status?: true
    phoneNumber?: true
    phoneNumberLabel?: true
    instanceKey?: true
    externalInstanceId?: true
    qrCode?: true
    webhookUrl?: true
    lastConnectedAt?: true
    lastDisconnectedAt?: true
    lastHeartbeatAt?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppChannelAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppChannel to aggregate.
     */
    where?: WhatsAppChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppChannels to fetch.
     */
    orderBy?: WhatsAppChannelOrderByWithRelationInput | WhatsAppChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppChannels
    **/
    _count?: true | WhatsAppChannelCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppChannelMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppChannelMaxAggregateInputType
  }

  export type GetWhatsAppChannelAggregateType<T extends WhatsAppChannelAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppChannel]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppChannel[P]>
      : GetScalarType<T[P], AggregateWhatsAppChannel[P]>
  }




  export type WhatsAppChannelGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppChannelWhereInput
    orderBy?: WhatsAppChannelOrderByWithAggregationInput | WhatsAppChannelOrderByWithAggregationInput[]
    by: WhatsAppChannelScalarFieldEnum[] | WhatsAppChannelScalarFieldEnum
    having?: WhatsAppChannelScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppChannelCountAggregateInputType | true
    _min?: WhatsAppChannelMinAggregateInputType
    _max?: WhatsAppChannelMaxAggregateInputType
  }

  export type WhatsAppChannelGroupByOutputType = {
    id: string
    workspaceId: string
    name: string
    provider: $Enums.WhatsAppProvider
    status: $Enums.ChannelStatus
    phoneNumber: string | null
    phoneNumberLabel: string | null
    instanceKey: string | null
    externalInstanceId: string | null
    qrCode: string | null
    webhookUrl: string | null
    lastConnectedAt: Date | null
    lastDisconnectedAt: Date | null
    lastHeartbeatAt: Date | null
    metadata: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppChannelCountAggregateOutputType | null
    _min: WhatsAppChannelMinAggregateOutputType | null
    _max: WhatsAppChannelMaxAggregateOutputType | null
  }

  type GetWhatsAppChannelGroupByPayload<T extends WhatsAppChannelGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppChannelGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppChannelGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppChannelGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppChannelGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppChannelSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    workspaceId?: boolean
    name?: boolean
    provider?: boolean
    status?: boolean
    phoneNumber?: boolean
    phoneNumberLabel?: boolean
    instanceKey?: boolean
    externalInstanceId?: boolean
    qrCode?: boolean
    webhookUrl?: boolean
    lastConnectedAt?: boolean
    lastDisconnectedAt?: boolean
    lastHeartbeatAt?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    campaigns?: boolean | WhatsAppChannel$campaignsArgs<ExtArgs>
    conversations?: boolean | WhatsAppChannel$conversationsArgs<ExtArgs>
    messages?: boolean | WhatsAppChannel$messagesArgs<ExtArgs>
    webhooks?: boolean | WhatsAppChannel$webhooksArgs<ExtArgs>
    _count?: boolean | WhatsAppChannelCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppChannel"]>



  export type WhatsAppChannelSelectScalar = {
    id?: boolean
    workspaceId?: boolean
    name?: boolean
    provider?: boolean
    status?: boolean
    phoneNumber?: boolean
    phoneNumberLabel?: boolean
    instanceKey?: boolean
    externalInstanceId?: boolean
    qrCode?: boolean
    webhookUrl?: boolean
    lastConnectedAt?: boolean
    lastDisconnectedAt?: boolean
    lastHeartbeatAt?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppChannelOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "workspaceId" | "name" | "provider" | "status" | "phoneNumber" | "phoneNumberLabel" | "instanceKey" | "externalInstanceId" | "qrCode" | "webhookUrl" | "lastConnectedAt" | "lastDisconnectedAt" | "lastHeartbeatAt" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppChannel"]>
  export type WhatsAppChannelInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    campaigns?: boolean | WhatsAppChannel$campaignsArgs<ExtArgs>
    conversations?: boolean | WhatsAppChannel$conversationsArgs<ExtArgs>
    messages?: boolean | WhatsAppChannel$messagesArgs<ExtArgs>
    webhooks?: boolean | WhatsAppChannel$webhooksArgs<ExtArgs>
    _count?: boolean | WhatsAppChannelCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $WhatsAppChannelPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppChannel"
    objects: {
      workspace: Prisma.$WhatsAppWorkspacePayload<ExtArgs>
      campaigns: Prisma.$WhatsAppCampaignPayload<ExtArgs>[]
      conversations: Prisma.$WhatsAppConversationPayload<ExtArgs>[]
      messages: Prisma.$WhatsAppMessagePayload<ExtArgs>[]
      webhooks: Prisma.$WhatsAppWebhookEventPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      workspaceId: string
      name: string
      provider: $Enums.WhatsAppProvider
      status: $Enums.ChannelStatus
      phoneNumber: string | null
      phoneNumberLabel: string | null
      instanceKey: string | null
      externalInstanceId: string | null
      qrCode: string | null
      webhookUrl: string | null
      lastConnectedAt: Date | null
      lastDisconnectedAt: Date | null
      lastHeartbeatAt: Date | null
      metadata: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppChannel"]>
    composites: {}
  }

  type WhatsAppChannelGetPayload<S extends boolean | null | undefined | WhatsAppChannelDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppChannelPayload, S>

  type WhatsAppChannelCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppChannelFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppChannelCountAggregateInputType | true
    }

  export interface WhatsAppChannelDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppChannel'], meta: { name: 'WhatsAppChannel' } }
    /**
     * Find zero or one WhatsAppChannel that matches the filter.
     * @param {WhatsAppChannelFindUniqueArgs} args - Arguments to find a WhatsAppChannel
     * @example
     * // Get one WhatsAppChannel
     * const whatsAppChannel = await prisma.whatsAppChannel.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppChannelFindUniqueArgs>(args: SelectSubset<T, WhatsAppChannelFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppChannel that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppChannelFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppChannel
     * @example
     * // Get one WhatsAppChannel
     * const whatsAppChannel = await prisma.whatsAppChannel.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppChannelFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppChannelFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppChannel that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelFindFirstArgs} args - Arguments to find a WhatsAppChannel
     * @example
     * // Get one WhatsAppChannel
     * const whatsAppChannel = await prisma.whatsAppChannel.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppChannelFindFirstArgs>(args?: SelectSubset<T, WhatsAppChannelFindFirstArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppChannel that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelFindFirstOrThrowArgs} args - Arguments to find a WhatsAppChannel
     * @example
     * // Get one WhatsAppChannel
     * const whatsAppChannel = await prisma.whatsAppChannel.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppChannelFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppChannelFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppChannels that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppChannels
     * const whatsAppChannels = await prisma.whatsAppChannel.findMany()
     * 
     * // Get first 10 WhatsAppChannels
     * const whatsAppChannels = await prisma.whatsAppChannel.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppChannelWithIdOnly = await prisma.whatsAppChannel.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppChannelFindManyArgs>(args?: SelectSubset<T, WhatsAppChannelFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppChannel.
     * @param {WhatsAppChannelCreateArgs} args - Arguments to create a WhatsAppChannel.
     * @example
     * // Create one WhatsAppChannel
     * const WhatsAppChannel = await prisma.whatsAppChannel.create({
     *   data: {
     *     // ... data to create a WhatsAppChannel
     *   }
     * })
     * 
     */
    create<T extends WhatsAppChannelCreateArgs>(args: SelectSubset<T, WhatsAppChannelCreateArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppChannels.
     * @param {WhatsAppChannelCreateManyArgs} args - Arguments to create many WhatsAppChannels.
     * @example
     * // Create many WhatsAppChannels
     * const whatsAppChannel = await prisma.whatsAppChannel.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppChannelCreateManyArgs>(args?: SelectSubset<T, WhatsAppChannelCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppChannel.
     * @param {WhatsAppChannelDeleteArgs} args - Arguments to delete one WhatsAppChannel.
     * @example
     * // Delete one WhatsAppChannel
     * const WhatsAppChannel = await prisma.whatsAppChannel.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppChannel
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppChannelDeleteArgs>(args: SelectSubset<T, WhatsAppChannelDeleteArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppChannel.
     * @param {WhatsAppChannelUpdateArgs} args - Arguments to update one WhatsAppChannel.
     * @example
     * // Update one WhatsAppChannel
     * const whatsAppChannel = await prisma.whatsAppChannel.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppChannelUpdateArgs>(args: SelectSubset<T, WhatsAppChannelUpdateArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppChannels.
     * @param {WhatsAppChannelDeleteManyArgs} args - Arguments to filter WhatsAppChannels to delete.
     * @example
     * // Delete a few WhatsAppChannels
     * const { count } = await prisma.whatsAppChannel.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppChannelDeleteManyArgs>(args?: SelectSubset<T, WhatsAppChannelDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppChannels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppChannels
     * const whatsAppChannel = await prisma.whatsAppChannel.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppChannelUpdateManyArgs>(args: SelectSubset<T, WhatsAppChannelUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppChannel.
     * @param {WhatsAppChannelUpsertArgs} args - Arguments to update or create a WhatsAppChannel.
     * @example
     * // Update or create a WhatsAppChannel
     * const whatsAppChannel = await prisma.whatsAppChannel.upsert({
     *   create: {
     *     // ... data to create a WhatsAppChannel
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppChannel we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppChannelUpsertArgs>(args: SelectSubset<T, WhatsAppChannelUpsertArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppChannels that matches the filter.
     * @param {WhatsAppChannelFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppChannel = await prisma.whatsAppChannel.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppChannelFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppChannel.
     * @param {WhatsAppChannelAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppChannel = await prisma.whatsAppChannel.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppChannelAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppChannels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelCountArgs} args - Arguments to filter WhatsAppChannels to count.
     * @example
     * // Count the number of WhatsAppChannels
     * const count = await prisma.whatsAppChannel.count({
     *   where: {
     *     // ... the filter for the WhatsAppChannels we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppChannelCountArgs>(
      args?: Subset<T, WhatsAppChannelCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppChannelCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppChannel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppChannelAggregateArgs>(args: Subset<T, WhatsAppChannelAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppChannelAggregateType<T>>

    /**
     * Group by WhatsAppChannel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppChannelGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppChannelGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppChannelGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppChannelGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppChannelGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppChannelGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppChannel model
   */
  readonly fields: WhatsAppChannelFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppChannel.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppChannelClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    workspace<T extends WhatsAppWorkspaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspaceDefaultArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    campaigns<T extends WhatsAppChannel$campaignsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppChannel$campaignsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    conversations<T extends WhatsAppChannel$conversationsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppChannel$conversationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    messages<T extends WhatsAppChannel$messagesArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppChannel$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    webhooks<T extends WhatsAppChannel$webhooksArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppChannel$webhooksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppChannel model
   */
  interface WhatsAppChannelFieldRefs {
    readonly id: FieldRef<"WhatsAppChannel", 'String'>
    readonly workspaceId: FieldRef<"WhatsAppChannel", 'String'>
    readonly name: FieldRef<"WhatsAppChannel", 'String'>
    readonly provider: FieldRef<"WhatsAppChannel", 'WhatsAppProvider'>
    readonly status: FieldRef<"WhatsAppChannel", 'ChannelStatus'>
    readonly phoneNumber: FieldRef<"WhatsAppChannel", 'String'>
    readonly phoneNumberLabel: FieldRef<"WhatsAppChannel", 'String'>
    readonly instanceKey: FieldRef<"WhatsAppChannel", 'String'>
    readonly externalInstanceId: FieldRef<"WhatsAppChannel", 'String'>
    readonly qrCode: FieldRef<"WhatsAppChannel", 'String'>
    readonly webhookUrl: FieldRef<"WhatsAppChannel", 'String'>
    readonly lastConnectedAt: FieldRef<"WhatsAppChannel", 'DateTime'>
    readonly lastDisconnectedAt: FieldRef<"WhatsAppChannel", 'DateTime'>
    readonly lastHeartbeatAt: FieldRef<"WhatsAppChannel", 'DateTime'>
    readonly metadata: FieldRef<"WhatsAppChannel", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppChannel", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppChannel", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppChannel findUnique
   */
  export type WhatsAppChannelFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppChannel to fetch.
     */
    where: WhatsAppChannelWhereUniqueInput
  }

  /**
   * WhatsAppChannel findUniqueOrThrow
   */
  export type WhatsAppChannelFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppChannel to fetch.
     */
    where: WhatsAppChannelWhereUniqueInput
  }

  /**
   * WhatsAppChannel findFirst
   */
  export type WhatsAppChannelFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppChannel to fetch.
     */
    where?: WhatsAppChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppChannels to fetch.
     */
    orderBy?: WhatsAppChannelOrderByWithRelationInput | WhatsAppChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppChannels.
     */
    cursor?: WhatsAppChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppChannels.
     */
    distinct?: WhatsAppChannelScalarFieldEnum | WhatsAppChannelScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel findFirstOrThrow
   */
  export type WhatsAppChannelFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppChannel to fetch.
     */
    where?: WhatsAppChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppChannels to fetch.
     */
    orderBy?: WhatsAppChannelOrderByWithRelationInput | WhatsAppChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppChannels.
     */
    cursor?: WhatsAppChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppChannels.
     */
    distinct?: WhatsAppChannelScalarFieldEnum | WhatsAppChannelScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel findMany
   */
  export type WhatsAppChannelFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppChannels to fetch.
     */
    where?: WhatsAppChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppChannels to fetch.
     */
    orderBy?: WhatsAppChannelOrderByWithRelationInput | WhatsAppChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppChannels.
     */
    cursor?: WhatsAppChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppChannels.
     */
    skip?: number
    distinct?: WhatsAppChannelScalarFieldEnum | WhatsAppChannelScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel create
   */
  export type WhatsAppChannelCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppChannel.
     */
    data: XOR<WhatsAppChannelCreateInput, WhatsAppChannelUncheckedCreateInput>
  }

  /**
   * WhatsAppChannel createMany
   */
  export type WhatsAppChannelCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppChannels.
     */
    data: WhatsAppChannelCreateManyInput | WhatsAppChannelCreateManyInput[]
  }

  /**
   * WhatsAppChannel update
   */
  export type WhatsAppChannelUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppChannel.
     */
    data: XOR<WhatsAppChannelUpdateInput, WhatsAppChannelUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppChannel to update.
     */
    where: WhatsAppChannelWhereUniqueInput
  }

  /**
   * WhatsAppChannel updateMany
   */
  export type WhatsAppChannelUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppChannels.
     */
    data: XOR<WhatsAppChannelUpdateManyMutationInput, WhatsAppChannelUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppChannels to update
     */
    where?: WhatsAppChannelWhereInput
    /**
     * Limit how many WhatsAppChannels to update.
     */
    limit?: number
  }

  /**
   * WhatsAppChannel upsert
   */
  export type WhatsAppChannelUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppChannel to update in case it exists.
     */
    where: WhatsAppChannelWhereUniqueInput
    /**
     * In case the WhatsAppChannel found by the `where` argument doesn't exist, create a new WhatsAppChannel with this data.
     */
    create: XOR<WhatsAppChannelCreateInput, WhatsAppChannelUncheckedCreateInput>
    /**
     * In case the WhatsAppChannel was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppChannelUpdateInput, WhatsAppChannelUncheckedUpdateInput>
  }

  /**
   * WhatsAppChannel delete
   */
  export type WhatsAppChannelDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppChannel to delete.
     */
    where: WhatsAppChannelWhereUniqueInput
  }

  /**
   * WhatsAppChannel deleteMany
   */
  export type WhatsAppChannelDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppChannels to delete
     */
    where?: WhatsAppChannelWhereInput
    /**
     * Limit how many WhatsAppChannels to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppChannel findRaw
   */
  export type WhatsAppChannelFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppChannel aggregateRaw
   */
  export type WhatsAppChannelAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppChannel.campaigns
   */
  export type WhatsAppChannel$campaignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    where?: WhatsAppCampaignWhereInput
    orderBy?: WhatsAppCampaignOrderByWithRelationInput | WhatsAppCampaignOrderByWithRelationInput[]
    cursor?: WhatsAppCampaignWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppCampaignScalarFieldEnum | WhatsAppCampaignScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel.conversations
   */
  export type WhatsAppChannel$conversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    where?: WhatsAppConversationWhereInput
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    cursor?: WhatsAppConversationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppConversationScalarFieldEnum | WhatsAppConversationScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel.messages
   */
  export type WhatsAppChannel$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    where?: WhatsAppMessageWhereInput
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    cursor?: WhatsAppMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel.webhooks
   */
  export type WhatsAppChannel$webhooksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    where?: WhatsAppWebhookEventWhereInput
    orderBy?: WhatsAppWebhookEventOrderByWithRelationInput | WhatsAppWebhookEventOrderByWithRelationInput[]
    cursor?: WhatsAppWebhookEventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppWebhookEventScalarFieldEnum | WhatsAppWebhookEventScalarFieldEnum[]
  }

  /**
   * WhatsAppChannel without action
   */
  export type WhatsAppChannelDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppContact
   */

  export type AggregateWhatsAppContact = {
    _count: WhatsAppContactCountAggregateOutputType | null
    _min: WhatsAppContactMinAggregateOutputType | null
    _max: WhatsAppContactMaxAggregateOutputType | null
  }

  export type WhatsAppContactMinAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    displayName: string | null
    firstName: string | null
    lastName: string | null
    phoneE164: string | null
    email: string | null
    avatarUrl: string | null
    notes: string | null
    coreUserId: string | null
    coreCrmContactPipelineId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppContactMaxAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    displayName: string | null
    firstName: string | null
    lastName: string | null
    phoneE164: string | null
    email: string | null
    avatarUrl: string | null
    notes: string | null
    coreUserId: string | null
    coreCrmContactPipelineId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppContactCountAggregateOutputType = {
    id: number
    workspaceId: number
    displayName: number
    firstName: number
    lastName: number
    phoneE164: number
    email: number
    avatarUrl: number
    tags: number
    notes: number
    coreUserId: number
    coreCrmContactPipelineId: number
    metadata: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppContactMinAggregateInputType = {
    id?: true
    workspaceId?: true
    displayName?: true
    firstName?: true
    lastName?: true
    phoneE164?: true
    email?: true
    avatarUrl?: true
    notes?: true
    coreUserId?: true
    coreCrmContactPipelineId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppContactMaxAggregateInputType = {
    id?: true
    workspaceId?: true
    displayName?: true
    firstName?: true
    lastName?: true
    phoneE164?: true
    email?: true
    avatarUrl?: true
    notes?: true
    coreUserId?: true
    coreCrmContactPipelineId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppContactCountAggregateInputType = {
    id?: true
    workspaceId?: true
    displayName?: true
    firstName?: true
    lastName?: true
    phoneE164?: true
    email?: true
    avatarUrl?: true
    tags?: true
    notes?: true
    coreUserId?: true
    coreCrmContactPipelineId?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppContactAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppContact to aggregate.
     */
    where?: WhatsAppContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppContacts to fetch.
     */
    orderBy?: WhatsAppContactOrderByWithRelationInput | WhatsAppContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppContacts
    **/
    _count?: true | WhatsAppContactCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppContactMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppContactMaxAggregateInputType
  }

  export type GetWhatsAppContactAggregateType<T extends WhatsAppContactAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppContact]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppContact[P]>
      : GetScalarType<T[P], AggregateWhatsAppContact[P]>
  }




  export type WhatsAppContactGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppContactWhereInput
    orderBy?: WhatsAppContactOrderByWithAggregationInput | WhatsAppContactOrderByWithAggregationInput[]
    by: WhatsAppContactScalarFieldEnum[] | WhatsAppContactScalarFieldEnum
    having?: WhatsAppContactScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppContactCountAggregateInputType | true
    _min?: WhatsAppContactMinAggregateInputType
    _max?: WhatsAppContactMaxAggregateInputType
  }

  export type WhatsAppContactGroupByOutputType = {
    id: string
    workspaceId: string
    displayName: string | null
    firstName: string | null
    lastName: string | null
    phoneE164: string
    email: string | null
    avatarUrl: string | null
    tags: string[]
    notes: string | null
    coreUserId: string | null
    coreCrmContactPipelineId: string | null
    metadata: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppContactCountAggregateOutputType | null
    _min: WhatsAppContactMinAggregateOutputType | null
    _max: WhatsAppContactMaxAggregateOutputType | null
  }

  type GetWhatsAppContactGroupByPayload<T extends WhatsAppContactGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppContactGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppContactGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppContactGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppContactGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppContactSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    workspaceId?: boolean
    displayName?: boolean
    firstName?: boolean
    lastName?: boolean
    phoneE164?: boolean
    email?: boolean
    avatarUrl?: boolean
    tags?: boolean
    notes?: boolean
    coreUserId?: boolean
    coreCrmContactPipelineId?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    campaignRecipients?: boolean | WhatsAppContact$campaignRecipientsArgs<ExtArgs>
    conversations?: boolean | WhatsAppContact$conversationsArgs<ExtArgs>
    messages?: boolean | WhatsAppContact$messagesArgs<ExtArgs>
    _count?: boolean | WhatsAppContactCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppContact"]>



  export type WhatsAppContactSelectScalar = {
    id?: boolean
    workspaceId?: boolean
    displayName?: boolean
    firstName?: boolean
    lastName?: boolean
    phoneE164?: boolean
    email?: boolean
    avatarUrl?: boolean
    tags?: boolean
    notes?: boolean
    coreUserId?: boolean
    coreCrmContactPipelineId?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppContactOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "workspaceId" | "displayName" | "firstName" | "lastName" | "phoneE164" | "email" | "avatarUrl" | "tags" | "notes" | "coreUserId" | "coreCrmContactPipelineId" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppContact"]>
  export type WhatsAppContactInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    campaignRecipients?: boolean | WhatsAppContact$campaignRecipientsArgs<ExtArgs>
    conversations?: boolean | WhatsAppContact$conversationsArgs<ExtArgs>
    messages?: boolean | WhatsAppContact$messagesArgs<ExtArgs>
    _count?: boolean | WhatsAppContactCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $WhatsAppContactPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppContact"
    objects: {
      workspace: Prisma.$WhatsAppWorkspacePayload<ExtArgs>
      campaignRecipients: Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>[]
      conversations: Prisma.$WhatsAppConversationPayload<ExtArgs>[]
      messages: Prisma.$WhatsAppMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      workspaceId: string
      displayName: string | null
      firstName: string | null
      lastName: string | null
      phoneE164: string
      email: string | null
      avatarUrl: string | null
      tags: string[]
      notes: string | null
      coreUserId: string | null
      coreCrmContactPipelineId: string | null
      metadata: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppContact"]>
    composites: {}
  }

  type WhatsAppContactGetPayload<S extends boolean | null | undefined | WhatsAppContactDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppContactPayload, S>

  type WhatsAppContactCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppContactFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppContactCountAggregateInputType | true
    }

  export interface WhatsAppContactDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppContact'], meta: { name: 'WhatsAppContact' } }
    /**
     * Find zero or one WhatsAppContact that matches the filter.
     * @param {WhatsAppContactFindUniqueArgs} args - Arguments to find a WhatsAppContact
     * @example
     * // Get one WhatsAppContact
     * const whatsAppContact = await prisma.whatsAppContact.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppContactFindUniqueArgs>(args: SelectSubset<T, WhatsAppContactFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppContact that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppContactFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppContact
     * @example
     * // Get one WhatsAppContact
     * const whatsAppContact = await prisma.whatsAppContact.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppContactFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppContactFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppContact that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactFindFirstArgs} args - Arguments to find a WhatsAppContact
     * @example
     * // Get one WhatsAppContact
     * const whatsAppContact = await prisma.whatsAppContact.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppContactFindFirstArgs>(args?: SelectSubset<T, WhatsAppContactFindFirstArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppContact that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactFindFirstOrThrowArgs} args - Arguments to find a WhatsAppContact
     * @example
     * // Get one WhatsAppContact
     * const whatsAppContact = await prisma.whatsAppContact.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppContactFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppContactFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppContacts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppContacts
     * const whatsAppContacts = await prisma.whatsAppContact.findMany()
     * 
     * // Get first 10 WhatsAppContacts
     * const whatsAppContacts = await prisma.whatsAppContact.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppContactWithIdOnly = await prisma.whatsAppContact.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppContactFindManyArgs>(args?: SelectSubset<T, WhatsAppContactFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppContact.
     * @param {WhatsAppContactCreateArgs} args - Arguments to create a WhatsAppContact.
     * @example
     * // Create one WhatsAppContact
     * const WhatsAppContact = await prisma.whatsAppContact.create({
     *   data: {
     *     // ... data to create a WhatsAppContact
     *   }
     * })
     * 
     */
    create<T extends WhatsAppContactCreateArgs>(args: SelectSubset<T, WhatsAppContactCreateArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppContacts.
     * @param {WhatsAppContactCreateManyArgs} args - Arguments to create many WhatsAppContacts.
     * @example
     * // Create many WhatsAppContacts
     * const whatsAppContact = await prisma.whatsAppContact.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppContactCreateManyArgs>(args?: SelectSubset<T, WhatsAppContactCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppContact.
     * @param {WhatsAppContactDeleteArgs} args - Arguments to delete one WhatsAppContact.
     * @example
     * // Delete one WhatsAppContact
     * const WhatsAppContact = await prisma.whatsAppContact.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppContact
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppContactDeleteArgs>(args: SelectSubset<T, WhatsAppContactDeleteArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppContact.
     * @param {WhatsAppContactUpdateArgs} args - Arguments to update one WhatsAppContact.
     * @example
     * // Update one WhatsAppContact
     * const whatsAppContact = await prisma.whatsAppContact.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppContactUpdateArgs>(args: SelectSubset<T, WhatsAppContactUpdateArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppContacts.
     * @param {WhatsAppContactDeleteManyArgs} args - Arguments to filter WhatsAppContacts to delete.
     * @example
     * // Delete a few WhatsAppContacts
     * const { count } = await prisma.whatsAppContact.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppContactDeleteManyArgs>(args?: SelectSubset<T, WhatsAppContactDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppContacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppContacts
     * const whatsAppContact = await prisma.whatsAppContact.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppContactUpdateManyArgs>(args: SelectSubset<T, WhatsAppContactUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppContact.
     * @param {WhatsAppContactUpsertArgs} args - Arguments to update or create a WhatsAppContact.
     * @example
     * // Update or create a WhatsAppContact
     * const whatsAppContact = await prisma.whatsAppContact.upsert({
     *   create: {
     *     // ... data to create a WhatsAppContact
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppContact we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppContactUpsertArgs>(args: SelectSubset<T, WhatsAppContactUpsertArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppContacts that matches the filter.
     * @param {WhatsAppContactFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppContact = await prisma.whatsAppContact.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppContactFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppContact.
     * @param {WhatsAppContactAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppContact = await prisma.whatsAppContact.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppContactAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppContacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactCountArgs} args - Arguments to filter WhatsAppContacts to count.
     * @example
     * // Count the number of WhatsAppContacts
     * const count = await prisma.whatsAppContact.count({
     *   where: {
     *     // ... the filter for the WhatsAppContacts we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppContactCountArgs>(
      args?: Subset<T, WhatsAppContactCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppContactCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppContact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppContactAggregateArgs>(args: Subset<T, WhatsAppContactAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppContactAggregateType<T>>

    /**
     * Group by WhatsAppContact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppContactGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppContactGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppContactGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppContactGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppContactGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppContactGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppContact model
   */
  readonly fields: WhatsAppContactFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppContact.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppContactClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    workspace<T extends WhatsAppWorkspaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspaceDefaultArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    campaignRecipients<T extends WhatsAppContact$campaignRecipientsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppContact$campaignRecipientsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    conversations<T extends WhatsAppContact$conversationsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppContact$conversationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    messages<T extends WhatsAppContact$messagesArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppContact$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppContact model
   */
  interface WhatsAppContactFieldRefs {
    readonly id: FieldRef<"WhatsAppContact", 'String'>
    readonly workspaceId: FieldRef<"WhatsAppContact", 'String'>
    readonly displayName: FieldRef<"WhatsAppContact", 'String'>
    readonly firstName: FieldRef<"WhatsAppContact", 'String'>
    readonly lastName: FieldRef<"WhatsAppContact", 'String'>
    readonly phoneE164: FieldRef<"WhatsAppContact", 'String'>
    readonly email: FieldRef<"WhatsAppContact", 'String'>
    readonly avatarUrl: FieldRef<"WhatsAppContact", 'String'>
    readonly tags: FieldRef<"WhatsAppContact", 'String[]'>
    readonly notes: FieldRef<"WhatsAppContact", 'String'>
    readonly coreUserId: FieldRef<"WhatsAppContact", 'String'>
    readonly coreCrmContactPipelineId: FieldRef<"WhatsAppContact", 'String'>
    readonly metadata: FieldRef<"WhatsAppContact", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppContact", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppContact", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppContact findUnique
   */
  export type WhatsAppContactFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppContact to fetch.
     */
    where: WhatsAppContactWhereUniqueInput
  }

  /**
   * WhatsAppContact findUniqueOrThrow
   */
  export type WhatsAppContactFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppContact to fetch.
     */
    where: WhatsAppContactWhereUniqueInput
  }

  /**
   * WhatsAppContact findFirst
   */
  export type WhatsAppContactFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppContact to fetch.
     */
    where?: WhatsAppContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppContacts to fetch.
     */
    orderBy?: WhatsAppContactOrderByWithRelationInput | WhatsAppContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppContacts.
     */
    cursor?: WhatsAppContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppContacts.
     */
    distinct?: WhatsAppContactScalarFieldEnum | WhatsAppContactScalarFieldEnum[]
  }

  /**
   * WhatsAppContact findFirstOrThrow
   */
  export type WhatsAppContactFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppContact to fetch.
     */
    where?: WhatsAppContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppContacts to fetch.
     */
    orderBy?: WhatsAppContactOrderByWithRelationInput | WhatsAppContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppContacts.
     */
    cursor?: WhatsAppContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppContacts.
     */
    distinct?: WhatsAppContactScalarFieldEnum | WhatsAppContactScalarFieldEnum[]
  }

  /**
   * WhatsAppContact findMany
   */
  export type WhatsAppContactFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppContacts to fetch.
     */
    where?: WhatsAppContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppContacts to fetch.
     */
    orderBy?: WhatsAppContactOrderByWithRelationInput | WhatsAppContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppContacts.
     */
    cursor?: WhatsAppContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppContacts.
     */
    skip?: number
    distinct?: WhatsAppContactScalarFieldEnum | WhatsAppContactScalarFieldEnum[]
  }

  /**
   * WhatsAppContact create
   */
  export type WhatsAppContactCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppContact.
     */
    data: XOR<WhatsAppContactCreateInput, WhatsAppContactUncheckedCreateInput>
  }

  /**
   * WhatsAppContact createMany
   */
  export type WhatsAppContactCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppContacts.
     */
    data: WhatsAppContactCreateManyInput | WhatsAppContactCreateManyInput[]
  }

  /**
   * WhatsAppContact update
   */
  export type WhatsAppContactUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppContact.
     */
    data: XOR<WhatsAppContactUpdateInput, WhatsAppContactUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppContact to update.
     */
    where: WhatsAppContactWhereUniqueInput
  }

  /**
   * WhatsAppContact updateMany
   */
  export type WhatsAppContactUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppContacts.
     */
    data: XOR<WhatsAppContactUpdateManyMutationInput, WhatsAppContactUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppContacts to update
     */
    where?: WhatsAppContactWhereInput
    /**
     * Limit how many WhatsAppContacts to update.
     */
    limit?: number
  }

  /**
   * WhatsAppContact upsert
   */
  export type WhatsAppContactUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppContact to update in case it exists.
     */
    where: WhatsAppContactWhereUniqueInput
    /**
     * In case the WhatsAppContact found by the `where` argument doesn't exist, create a new WhatsAppContact with this data.
     */
    create: XOR<WhatsAppContactCreateInput, WhatsAppContactUncheckedCreateInput>
    /**
     * In case the WhatsAppContact was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppContactUpdateInput, WhatsAppContactUncheckedUpdateInput>
  }

  /**
   * WhatsAppContact delete
   */
  export type WhatsAppContactDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppContact to delete.
     */
    where: WhatsAppContactWhereUniqueInput
  }

  /**
   * WhatsAppContact deleteMany
   */
  export type WhatsAppContactDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppContacts to delete
     */
    where?: WhatsAppContactWhereInput
    /**
     * Limit how many WhatsAppContacts to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppContact findRaw
   */
  export type WhatsAppContactFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppContact aggregateRaw
   */
  export type WhatsAppContactAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppContact.campaignRecipients
   */
  export type WhatsAppContact$campaignRecipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    where?: WhatsAppCampaignRecipientWhereInput
    orderBy?: WhatsAppCampaignRecipientOrderByWithRelationInput | WhatsAppCampaignRecipientOrderByWithRelationInput[]
    cursor?: WhatsAppCampaignRecipientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppCampaignRecipientScalarFieldEnum | WhatsAppCampaignRecipientScalarFieldEnum[]
  }

  /**
   * WhatsAppContact.conversations
   */
  export type WhatsAppContact$conversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    where?: WhatsAppConversationWhereInput
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    cursor?: WhatsAppConversationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppConversationScalarFieldEnum | WhatsAppConversationScalarFieldEnum[]
  }

  /**
   * WhatsAppContact.messages
   */
  export type WhatsAppContact$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    where?: WhatsAppMessageWhereInput
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    cursor?: WhatsAppMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppContact without action
   */
  export type WhatsAppContactDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppConversation
   */

  export type AggregateWhatsAppConversation = {
    _count: WhatsAppConversationCountAggregateOutputType | null
    _avg: WhatsAppConversationAvgAggregateOutputType | null
    _sum: WhatsAppConversationSumAggregateOutputType | null
    _min: WhatsAppConversationMinAggregateOutputType | null
    _max: WhatsAppConversationMaxAggregateOutputType | null
  }

  export type WhatsAppConversationAvgAggregateOutputType = {
    unreadCount: number | null
  }

  export type WhatsAppConversationSumAggregateOutputType = {
    unreadCount: number | null
  }

  export type WhatsAppConversationMinAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    contactId: string | null
    externalThreadId: string | null
    subject: string | null
    status: $Enums.ConversationStatus | null
    priority: $Enums.ConversationPriority | null
    assigneeCoreUserId: string | null
    ownerCoreUserId: string | null
    coreCrmContactPipelineId: string | null
    lastMessageAt: Date | null
    lastInboundAt: Date | null
    lastOutboundAt: Date | null
    unreadCount: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppConversationMaxAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    contactId: string | null
    externalThreadId: string | null
    subject: string | null
    status: $Enums.ConversationStatus | null
    priority: $Enums.ConversationPriority | null
    assigneeCoreUserId: string | null
    ownerCoreUserId: string | null
    coreCrmContactPipelineId: string | null
    lastMessageAt: Date | null
    lastInboundAt: Date | null
    lastOutboundAt: Date | null
    unreadCount: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppConversationCountAggregateOutputType = {
    id: number
    workspaceId: number
    channelId: number
    contactId: number
    externalThreadId: number
    subject: number
    status: number
    priority: number
    assigneeCoreUserId: number
    ownerCoreUserId: number
    coreCrmContactPipelineId: number
    lastMessageAt: number
    lastInboundAt: number
    lastOutboundAt: number
    unreadCount: number
    tags: number
    metadata: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppConversationAvgAggregateInputType = {
    unreadCount?: true
  }

  export type WhatsAppConversationSumAggregateInputType = {
    unreadCount?: true
  }

  export type WhatsAppConversationMinAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    contactId?: true
    externalThreadId?: true
    subject?: true
    status?: true
    priority?: true
    assigneeCoreUserId?: true
    ownerCoreUserId?: true
    coreCrmContactPipelineId?: true
    lastMessageAt?: true
    lastInboundAt?: true
    lastOutboundAt?: true
    unreadCount?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppConversationMaxAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    contactId?: true
    externalThreadId?: true
    subject?: true
    status?: true
    priority?: true
    assigneeCoreUserId?: true
    ownerCoreUserId?: true
    coreCrmContactPipelineId?: true
    lastMessageAt?: true
    lastInboundAt?: true
    lastOutboundAt?: true
    unreadCount?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppConversationCountAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    contactId?: true
    externalThreadId?: true
    subject?: true
    status?: true
    priority?: true
    assigneeCoreUserId?: true
    ownerCoreUserId?: true
    coreCrmContactPipelineId?: true
    lastMessageAt?: true
    lastInboundAt?: true
    lastOutboundAt?: true
    unreadCount?: true
    tags?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppConversationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppConversation to aggregate.
     */
    where?: WhatsAppConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppConversations to fetch.
     */
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppConversations
    **/
    _count?: true | WhatsAppConversationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WhatsAppConversationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WhatsAppConversationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppConversationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppConversationMaxAggregateInputType
  }

  export type GetWhatsAppConversationAggregateType<T extends WhatsAppConversationAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppConversation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppConversation[P]>
      : GetScalarType<T[P], AggregateWhatsAppConversation[P]>
  }




  export type WhatsAppConversationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppConversationWhereInput
    orderBy?: WhatsAppConversationOrderByWithAggregationInput | WhatsAppConversationOrderByWithAggregationInput[]
    by: WhatsAppConversationScalarFieldEnum[] | WhatsAppConversationScalarFieldEnum
    having?: WhatsAppConversationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppConversationCountAggregateInputType | true
    _avg?: WhatsAppConversationAvgAggregateInputType
    _sum?: WhatsAppConversationSumAggregateInputType
    _min?: WhatsAppConversationMinAggregateInputType
    _max?: WhatsAppConversationMaxAggregateInputType
  }

  export type WhatsAppConversationGroupByOutputType = {
    id: string
    workspaceId: string
    channelId: string
    contactId: string | null
    externalThreadId: string | null
    subject: string | null
    status: $Enums.ConversationStatus
    priority: $Enums.ConversationPriority
    assigneeCoreUserId: string | null
    ownerCoreUserId: string | null
    coreCrmContactPipelineId: string | null
    lastMessageAt: Date | null
    lastInboundAt: Date | null
    lastOutboundAt: Date | null
    unreadCount: number
    tags: string[]
    metadata: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppConversationCountAggregateOutputType | null
    _avg: WhatsAppConversationAvgAggregateOutputType | null
    _sum: WhatsAppConversationSumAggregateOutputType | null
    _min: WhatsAppConversationMinAggregateOutputType | null
    _max: WhatsAppConversationMaxAggregateOutputType | null
  }

  type GetWhatsAppConversationGroupByPayload<T extends WhatsAppConversationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppConversationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppConversationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppConversationGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppConversationGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppConversationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    contactId?: boolean
    externalThreadId?: boolean
    subject?: boolean
    status?: boolean
    priority?: boolean
    assigneeCoreUserId?: boolean
    ownerCoreUserId?: boolean
    coreCrmContactPipelineId?: boolean
    lastMessageAt?: boolean
    lastInboundAt?: boolean
    lastOutboundAt?: boolean
    unreadCount?: boolean
    tags?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    channel?: boolean | WhatsAppChannelDefaultArgs<ExtArgs>
    contact?: boolean | WhatsAppConversation$contactArgs<ExtArgs>
    messages?: boolean | WhatsAppConversation$messagesArgs<ExtArgs>
    _count?: boolean | WhatsAppConversationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppConversation"]>



  export type WhatsAppConversationSelectScalar = {
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    contactId?: boolean
    externalThreadId?: boolean
    subject?: boolean
    status?: boolean
    priority?: boolean
    assigneeCoreUserId?: boolean
    ownerCoreUserId?: boolean
    coreCrmContactPipelineId?: boolean
    lastMessageAt?: boolean
    lastInboundAt?: boolean
    lastOutboundAt?: boolean
    unreadCount?: boolean
    tags?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppConversationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "workspaceId" | "channelId" | "contactId" | "externalThreadId" | "subject" | "status" | "priority" | "assigneeCoreUserId" | "ownerCoreUserId" | "coreCrmContactPipelineId" | "lastMessageAt" | "lastInboundAt" | "lastOutboundAt" | "unreadCount" | "tags" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppConversation"]>
  export type WhatsAppConversationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    channel?: boolean | WhatsAppChannelDefaultArgs<ExtArgs>
    contact?: boolean | WhatsAppConversation$contactArgs<ExtArgs>
    messages?: boolean | WhatsAppConversation$messagesArgs<ExtArgs>
    _count?: boolean | WhatsAppConversationCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $WhatsAppConversationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppConversation"
    objects: {
      workspace: Prisma.$WhatsAppWorkspacePayload<ExtArgs>
      channel: Prisma.$WhatsAppChannelPayload<ExtArgs>
      contact: Prisma.$WhatsAppContactPayload<ExtArgs> | null
      messages: Prisma.$WhatsAppMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      workspaceId: string
      channelId: string
      contactId: string | null
      externalThreadId: string | null
      subject: string | null
      status: $Enums.ConversationStatus
      priority: $Enums.ConversationPriority
      assigneeCoreUserId: string | null
      ownerCoreUserId: string | null
      coreCrmContactPipelineId: string | null
      lastMessageAt: Date | null
      lastInboundAt: Date | null
      lastOutboundAt: Date | null
      unreadCount: number
      tags: string[]
      metadata: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppConversation"]>
    composites: {}
  }

  type WhatsAppConversationGetPayload<S extends boolean | null | undefined | WhatsAppConversationDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppConversationPayload, S>

  type WhatsAppConversationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppConversationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppConversationCountAggregateInputType | true
    }

  export interface WhatsAppConversationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppConversation'], meta: { name: 'WhatsAppConversation' } }
    /**
     * Find zero or one WhatsAppConversation that matches the filter.
     * @param {WhatsAppConversationFindUniqueArgs} args - Arguments to find a WhatsAppConversation
     * @example
     * // Get one WhatsAppConversation
     * const whatsAppConversation = await prisma.whatsAppConversation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppConversationFindUniqueArgs>(args: SelectSubset<T, WhatsAppConversationFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppConversation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppConversationFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppConversation
     * @example
     * // Get one WhatsAppConversation
     * const whatsAppConversation = await prisma.whatsAppConversation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppConversationFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppConversationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppConversation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationFindFirstArgs} args - Arguments to find a WhatsAppConversation
     * @example
     * // Get one WhatsAppConversation
     * const whatsAppConversation = await prisma.whatsAppConversation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppConversationFindFirstArgs>(args?: SelectSubset<T, WhatsAppConversationFindFirstArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppConversation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationFindFirstOrThrowArgs} args - Arguments to find a WhatsAppConversation
     * @example
     * // Get one WhatsAppConversation
     * const whatsAppConversation = await prisma.whatsAppConversation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppConversationFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppConversationFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppConversations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppConversations
     * const whatsAppConversations = await prisma.whatsAppConversation.findMany()
     * 
     * // Get first 10 WhatsAppConversations
     * const whatsAppConversations = await prisma.whatsAppConversation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppConversationWithIdOnly = await prisma.whatsAppConversation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppConversationFindManyArgs>(args?: SelectSubset<T, WhatsAppConversationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppConversation.
     * @param {WhatsAppConversationCreateArgs} args - Arguments to create a WhatsAppConversation.
     * @example
     * // Create one WhatsAppConversation
     * const WhatsAppConversation = await prisma.whatsAppConversation.create({
     *   data: {
     *     // ... data to create a WhatsAppConversation
     *   }
     * })
     * 
     */
    create<T extends WhatsAppConversationCreateArgs>(args: SelectSubset<T, WhatsAppConversationCreateArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppConversations.
     * @param {WhatsAppConversationCreateManyArgs} args - Arguments to create many WhatsAppConversations.
     * @example
     * // Create many WhatsAppConversations
     * const whatsAppConversation = await prisma.whatsAppConversation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppConversationCreateManyArgs>(args?: SelectSubset<T, WhatsAppConversationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppConversation.
     * @param {WhatsAppConversationDeleteArgs} args - Arguments to delete one WhatsAppConversation.
     * @example
     * // Delete one WhatsAppConversation
     * const WhatsAppConversation = await prisma.whatsAppConversation.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppConversation
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppConversationDeleteArgs>(args: SelectSubset<T, WhatsAppConversationDeleteArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppConversation.
     * @param {WhatsAppConversationUpdateArgs} args - Arguments to update one WhatsAppConversation.
     * @example
     * // Update one WhatsAppConversation
     * const whatsAppConversation = await prisma.whatsAppConversation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppConversationUpdateArgs>(args: SelectSubset<T, WhatsAppConversationUpdateArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppConversations.
     * @param {WhatsAppConversationDeleteManyArgs} args - Arguments to filter WhatsAppConversations to delete.
     * @example
     * // Delete a few WhatsAppConversations
     * const { count } = await prisma.whatsAppConversation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppConversationDeleteManyArgs>(args?: SelectSubset<T, WhatsAppConversationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppConversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppConversations
     * const whatsAppConversation = await prisma.whatsAppConversation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppConversationUpdateManyArgs>(args: SelectSubset<T, WhatsAppConversationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppConversation.
     * @param {WhatsAppConversationUpsertArgs} args - Arguments to update or create a WhatsAppConversation.
     * @example
     * // Update or create a WhatsAppConversation
     * const whatsAppConversation = await prisma.whatsAppConversation.upsert({
     *   create: {
     *     // ... data to create a WhatsAppConversation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppConversation we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppConversationUpsertArgs>(args: SelectSubset<T, WhatsAppConversationUpsertArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppConversations that matches the filter.
     * @param {WhatsAppConversationFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppConversation = await prisma.whatsAppConversation.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppConversationFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppConversation.
     * @param {WhatsAppConversationAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppConversation = await prisma.whatsAppConversation.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppConversationAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppConversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationCountArgs} args - Arguments to filter WhatsAppConversations to count.
     * @example
     * // Count the number of WhatsAppConversations
     * const count = await prisma.whatsAppConversation.count({
     *   where: {
     *     // ... the filter for the WhatsAppConversations we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppConversationCountArgs>(
      args?: Subset<T, WhatsAppConversationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppConversationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppConversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppConversationAggregateArgs>(args: Subset<T, WhatsAppConversationAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppConversationAggregateType<T>>

    /**
     * Group by WhatsAppConversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppConversationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppConversationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppConversationGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppConversationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppConversationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppConversationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppConversation model
   */
  readonly fields: WhatsAppConversationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppConversation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppConversationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    workspace<T extends WhatsAppWorkspaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspaceDefaultArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    channel<T extends WhatsAppChannelDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppChannelDefaultArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contact<T extends WhatsAppConversation$contactArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppConversation$contactArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    messages<T extends WhatsAppConversation$messagesArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppConversation$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppConversation model
   */
  interface WhatsAppConversationFieldRefs {
    readonly id: FieldRef<"WhatsAppConversation", 'String'>
    readonly workspaceId: FieldRef<"WhatsAppConversation", 'String'>
    readonly channelId: FieldRef<"WhatsAppConversation", 'String'>
    readonly contactId: FieldRef<"WhatsAppConversation", 'String'>
    readonly externalThreadId: FieldRef<"WhatsAppConversation", 'String'>
    readonly subject: FieldRef<"WhatsAppConversation", 'String'>
    readonly status: FieldRef<"WhatsAppConversation", 'ConversationStatus'>
    readonly priority: FieldRef<"WhatsAppConversation", 'ConversationPriority'>
    readonly assigneeCoreUserId: FieldRef<"WhatsAppConversation", 'String'>
    readonly ownerCoreUserId: FieldRef<"WhatsAppConversation", 'String'>
    readonly coreCrmContactPipelineId: FieldRef<"WhatsAppConversation", 'String'>
    readonly lastMessageAt: FieldRef<"WhatsAppConversation", 'DateTime'>
    readonly lastInboundAt: FieldRef<"WhatsAppConversation", 'DateTime'>
    readonly lastOutboundAt: FieldRef<"WhatsAppConversation", 'DateTime'>
    readonly unreadCount: FieldRef<"WhatsAppConversation", 'Int'>
    readonly tags: FieldRef<"WhatsAppConversation", 'String[]'>
    readonly metadata: FieldRef<"WhatsAppConversation", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppConversation", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppConversation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppConversation findUnique
   */
  export type WhatsAppConversationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppConversation to fetch.
     */
    where: WhatsAppConversationWhereUniqueInput
  }

  /**
   * WhatsAppConversation findUniqueOrThrow
   */
  export type WhatsAppConversationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppConversation to fetch.
     */
    where: WhatsAppConversationWhereUniqueInput
  }

  /**
   * WhatsAppConversation findFirst
   */
  export type WhatsAppConversationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppConversation to fetch.
     */
    where?: WhatsAppConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppConversations to fetch.
     */
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppConversations.
     */
    cursor?: WhatsAppConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppConversations.
     */
    distinct?: WhatsAppConversationScalarFieldEnum | WhatsAppConversationScalarFieldEnum[]
  }

  /**
   * WhatsAppConversation findFirstOrThrow
   */
  export type WhatsAppConversationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppConversation to fetch.
     */
    where?: WhatsAppConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppConversations to fetch.
     */
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppConversations.
     */
    cursor?: WhatsAppConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppConversations.
     */
    distinct?: WhatsAppConversationScalarFieldEnum | WhatsAppConversationScalarFieldEnum[]
  }

  /**
   * WhatsAppConversation findMany
   */
  export type WhatsAppConversationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppConversations to fetch.
     */
    where?: WhatsAppConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppConversations to fetch.
     */
    orderBy?: WhatsAppConversationOrderByWithRelationInput | WhatsAppConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppConversations.
     */
    cursor?: WhatsAppConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppConversations.
     */
    skip?: number
    distinct?: WhatsAppConversationScalarFieldEnum | WhatsAppConversationScalarFieldEnum[]
  }

  /**
   * WhatsAppConversation create
   */
  export type WhatsAppConversationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppConversation.
     */
    data: XOR<WhatsAppConversationCreateInput, WhatsAppConversationUncheckedCreateInput>
  }

  /**
   * WhatsAppConversation createMany
   */
  export type WhatsAppConversationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppConversations.
     */
    data: WhatsAppConversationCreateManyInput | WhatsAppConversationCreateManyInput[]
  }

  /**
   * WhatsAppConversation update
   */
  export type WhatsAppConversationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppConversation.
     */
    data: XOR<WhatsAppConversationUpdateInput, WhatsAppConversationUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppConversation to update.
     */
    where: WhatsAppConversationWhereUniqueInput
  }

  /**
   * WhatsAppConversation updateMany
   */
  export type WhatsAppConversationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppConversations.
     */
    data: XOR<WhatsAppConversationUpdateManyMutationInput, WhatsAppConversationUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppConversations to update
     */
    where?: WhatsAppConversationWhereInput
    /**
     * Limit how many WhatsAppConversations to update.
     */
    limit?: number
  }

  /**
   * WhatsAppConversation upsert
   */
  export type WhatsAppConversationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppConversation to update in case it exists.
     */
    where: WhatsAppConversationWhereUniqueInput
    /**
     * In case the WhatsAppConversation found by the `where` argument doesn't exist, create a new WhatsAppConversation with this data.
     */
    create: XOR<WhatsAppConversationCreateInput, WhatsAppConversationUncheckedCreateInput>
    /**
     * In case the WhatsAppConversation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppConversationUpdateInput, WhatsAppConversationUncheckedUpdateInput>
  }

  /**
   * WhatsAppConversation delete
   */
  export type WhatsAppConversationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppConversation to delete.
     */
    where: WhatsAppConversationWhereUniqueInput
  }

  /**
   * WhatsAppConversation deleteMany
   */
  export type WhatsAppConversationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppConversations to delete
     */
    where?: WhatsAppConversationWhereInput
    /**
     * Limit how many WhatsAppConversations to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppConversation findRaw
   */
  export type WhatsAppConversationFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppConversation aggregateRaw
   */
  export type WhatsAppConversationAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppConversation.contact
   */
  export type WhatsAppConversation$contactArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    where?: WhatsAppContactWhereInput
  }

  /**
   * WhatsAppConversation.messages
   */
  export type WhatsAppConversation$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    where?: WhatsAppMessageWhereInput
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    cursor?: WhatsAppMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppConversation without action
   */
  export type WhatsAppConversationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppConversation
     */
    select?: WhatsAppConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppConversation
     */
    omit?: WhatsAppConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppConversationInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppMessage
   */

  export type AggregateWhatsAppMessage = {
    _count: WhatsAppMessageCountAggregateOutputType | null
    _avg: WhatsAppMessageAvgAggregateOutputType | null
    _sum: WhatsAppMessageSumAggregateOutputType | null
    _min: WhatsAppMessageMinAggregateOutputType | null
    _max: WhatsAppMessageMaxAggregateOutputType | null
  }

  export type WhatsAppMessageAvgAggregateOutputType = {
    mediaSizeBytes: number | null
  }

  export type WhatsAppMessageSumAggregateOutputType = {
    mediaSizeBytes: number | null
  }

  export type WhatsAppMessageMinAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    conversationId: string | null
    contactId: string | null
    providerMessageId: string | null
    providerCorrelationId: string | null
    direction: $Enums.MessageDirection | null
    kind: $Enums.MessageKind | null
    status: $Enums.MessageStatus | null
    body: string | null
    caption: string | null
    mediaUrl: string | null
    mimeType: string | null
    fileName: string | null
    mediaSizeBytes: number | null
    quotedMessageId: string | null
    sentByCoreUserId: string | null
    sentByAgentId: string | null
    automationRunId: string | null
    deliveredAt: Date | null
    readAt: Date | null
    failedAt: Date | null
    failureReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppMessageMaxAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    conversationId: string | null
    contactId: string | null
    providerMessageId: string | null
    providerCorrelationId: string | null
    direction: $Enums.MessageDirection | null
    kind: $Enums.MessageKind | null
    status: $Enums.MessageStatus | null
    body: string | null
    caption: string | null
    mediaUrl: string | null
    mimeType: string | null
    fileName: string | null
    mediaSizeBytes: number | null
    quotedMessageId: string | null
    sentByCoreUserId: string | null
    sentByAgentId: string | null
    automationRunId: string | null
    deliveredAt: Date | null
    readAt: Date | null
    failedAt: Date | null
    failureReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppMessageCountAggregateOutputType = {
    id: number
    workspaceId: number
    channelId: number
    conversationId: number
    contactId: number
    providerMessageId: number
    providerCorrelationId: number
    direction: number
    kind: number
    status: number
    body: number
    caption: number
    mediaUrl: number
    mimeType: number
    fileName: number
    mediaSizeBytes: number
    quotedMessageId: number
    sentByCoreUserId: number
    sentByAgentId: number
    automationRunId: number
    deliveredAt: number
    readAt: number
    failedAt: number
    failureReason: number
    metadata: number
    rawPayload: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppMessageAvgAggregateInputType = {
    mediaSizeBytes?: true
  }

  export type WhatsAppMessageSumAggregateInputType = {
    mediaSizeBytes?: true
  }

  export type WhatsAppMessageMinAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    conversationId?: true
    contactId?: true
    providerMessageId?: true
    providerCorrelationId?: true
    direction?: true
    kind?: true
    status?: true
    body?: true
    caption?: true
    mediaUrl?: true
    mimeType?: true
    fileName?: true
    mediaSizeBytes?: true
    quotedMessageId?: true
    sentByCoreUserId?: true
    sentByAgentId?: true
    automationRunId?: true
    deliveredAt?: true
    readAt?: true
    failedAt?: true
    failureReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppMessageMaxAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    conversationId?: true
    contactId?: true
    providerMessageId?: true
    providerCorrelationId?: true
    direction?: true
    kind?: true
    status?: true
    body?: true
    caption?: true
    mediaUrl?: true
    mimeType?: true
    fileName?: true
    mediaSizeBytes?: true
    quotedMessageId?: true
    sentByCoreUserId?: true
    sentByAgentId?: true
    automationRunId?: true
    deliveredAt?: true
    readAt?: true
    failedAt?: true
    failureReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppMessageCountAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    conversationId?: true
    contactId?: true
    providerMessageId?: true
    providerCorrelationId?: true
    direction?: true
    kind?: true
    status?: true
    body?: true
    caption?: true
    mediaUrl?: true
    mimeType?: true
    fileName?: true
    mediaSizeBytes?: true
    quotedMessageId?: true
    sentByCoreUserId?: true
    sentByAgentId?: true
    automationRunId?: true
    deliveredAt?: true
    readAt?: true
    failedAt?: true
    failureReason?: true
    metadata?: true
    rawPayload?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppMessage to aggregate.
     */
    where?: WhatsAppMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessages to fetch.
     */
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppMessages
    **/
    _count?: true | WhatsAppMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WhatsAppMessageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WhatsAppMessageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppMessageMaxAggregateInputType
  }

  export type GetWhatsAppMessageAggregateType<T extends WhatsAppMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppMessage[P]>
      : GetScalarType<T[P], AggregateWhatsAppMessage[P]>
  }




  export type WhatsAppMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageWhereInput
    orderBy?: WhatsAppMessageOrderByWithAggregationInput | WhatsAppMessageOrderByWithAggregationInput[]
    by: WhatsAppMessageScalarFieldEnum[] | WhatsAppMessageScalarFieldEnum
    having?: WhatsAppMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppMessageCountAggregateInputType | true
    _avg?: WhatsAppMessageAvgAggregateInputType
    _sum?: WhatsAppMessageSumAggregateInputType
    _min?: WhatsAppMessageMinAggregateInputType
    _max?: WhatsAppMessageMaxAggregateInputType
  }

  export type WhatsAppMessageGroupByOutputType = {
    id: string
    workspaceId: string
    channelId: string
    conversationId: string
    contactId: string | null
    providerMessageId: string | null
    providerCorrelationId: string | null
    direction: $Enums.MessageDirection
    kind: $Enums.MessageKind
    status: $Enums.MessageStatus
    body: string | null
    caption: string | null
    mediaUrl: string | null
    mimeType: string | null
    fileName: string | null
    mediaSizeBytes: number | null
    quotedMessageId: string | null
    sentByCoreUserId: string | null
    sentByAgentId: string | null
    automationRunId: string | null
    deliveredAt: Date | null
    readAt: Date | null
    failedAt: Date | null
    failureReason: string | null
    metadata: JsonValue | null
    rawPayload: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppMessageCountAggregateOutputType | null
    _avg: WhatsAppMessageAvgAggregateOutputType | null
    _sum: WhatsAppMessageSumAggregateOutputType | null
    _min: WhatsAppMessageMinAggregateOutputType | null
    _max: WhatsAppMessageMaxAggregateOutputType | null
  }

  type GetWhatsAppMessageGroupByPayload<T extends WhatsAppMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppMessageGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppMessageGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    conversationId?: boolean
    contactId?: boolean
    providerMessageId?: boolean
    providerCorrelationId?: boolean
    direction?: boolean
    kind?: boolean
    status?: boolean
    body?: boolean
    caption?: boolean
    mediaUrl?: boolean
    mimeType?: boolean
    fileName?: boolean
    mediaSizeBytes?: boolean
    quotedMessageId?: boolean
    sentByCoreUserId?: boolean
    sentByAgentId?: boolean
    automationRunId?: boolean
    deliveredAt?: boolean
    readAt?: boolean
    failedAt?: boolean
    failureReason?: boolean
    metadata?: boolean
    rawPayload?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    channel?: boolean | WhatsAppChannelDefaultArgs<ExtArgs>
    conversation?: boolean | WhatsAppConversationDefaultArgs<ExtArgs>
    contact?: boolean | WhatsAppMessage$contactArgs<ExtArgs>
    events?: boolean | WhatsAppMessage$eventsArgs<ExtArgs>
    _count?: boolean | WhatsAppMessageCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppMessage"]>



  export type WhatsAppMessageSelectScalar = {
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    conversationId?: boolean
    contactId?: boolean
    providerMessageId?: boolean
    providerCorrelationId?: boolean
    direction?: boolean
    kind?: boolean
    status?: boolean
    body?: boolean
    caption?: boolean
    mediaUrl?: boolean
    mimeType?: boolean
    fileName?: boolean
    mediaSizeBytes?: boolean
    quotedMessageId?: boolean
    sentByCoreUserId?: boolean
    sentByAgentId?: boolean
    automationRunId?: boolean
    deliveredAt?: boolean
    readAt?: boolean
    failedAt?: boolean
    failureReason?: boolean
    metadata?: boolean
    rawPayload?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppMessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "workspaceId" | "channelId" | "conversationId" | "contactId" | "providerMessageId" | "providerCorrelationId" | "direction" | "kind" | "status" | "body" | "caption" | "mediaUrl" | "mimeType" | "fileName" | "mediaSizeBytes" | "quotedMessageId" | "sentByCoreUserId" | "sentByAgentId" | "automationRunId" | "deliveredAt" | "readAt" | "failedAt" | "failureReason" | "metadata" | "rawPayload" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppMessage"]>
  export type WhatsAppMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    channel?: boolean | WhatsAppChannelDefaultArgs<ExtArgs>
    conversation?: boolean | WhatsAppConversationDefaultArgs<ExtArgs>
    contact?: boolean | WhatsAppMessage$contactArgs<ExtArgs>
    events?: boolean | WhatsAppMessage$eventsArgs<ExtArgs>
    _count?: boolean | WhatsAppMessageCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $WhatsAppMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppMessage"
    objects: {
      workspace: Prisma.$WhatsAppWorkspacePayload<ExtArgs>
      channel: Prisma.$WhatsAppChannelPayload<ExtArgs>
      conversation: Prisma.$WhatsAppConversationPayload<ExtArgs>
      contact: Prisma.$WhatsAppContactPayload<ExtArgs> | null
      events: Prisma.$WhatsAppMessageEventPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      workspaceId: string
      channelId: string
      conversationId: string
      contactId: string | null
      providerMessageId: string | null
      providerCorrelationId: string | null
      direction: $Enums.MessageDirection
      kind: $Enums.MessageKind
      status: $Enums.MessageStatus
      body: string | null
      caption: string | null
      mediaUrl: string | null
      mimeType: string | null
      fileName: string | null
      mediaSizeBytes: number | null
      quotedMessageId: string | null
      sentByCoreUserId: string | null
      sentByAgentId: string | null
      automationRunId: string | null
      deliveredAt: Date | null
      readAt: Date | null
      failedAt: Date | null
      failureReason: string | null
      metadata: Prisma.JsonValue | null
      rawPayload: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppMessage"]>
    composites: {}
  }

  type WhatsAppMessageGetPayload<S extends boolean | null | undefined | WhatsAppMessageDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppMessagePayload, S>

  type WhatsAppMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppMessageCountAggregateInputType | true
    }

  export interface WhatsAppMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppMessage'], meta: { name: 'WhatsAppMessage' } }
    /**
     * Find zero or one WhatsAppMessage that matches the filter.
     * @param {WhatsAppMessageFindUniqueArgs} args - Arguments to find a WhatsAppMessage
     * @example
     * // Get one WhatsAppMessage
     * const whatsAppMessage = await prisma.whatsAppMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppMessageFindUniqueArgs>(args: SelectSubset<T, WhatsAppMessageFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppMessage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppMessageFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppMessage
     * @example
     * // Get one WhatsAppMessage
     * const whatsAppMessage = await prisma.whatsAppMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageFindFirstArgs} args - Arguments to find a WhatsAppMessage
     * @example
     * // Get one WhatsAppMessage
     * const whatsAppMessage = await prisma.whatsAppMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppMessageFindFirstArgs>(args?: SelectSubset<T, WhatsAppMessageFindFirstArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageFindFirstOrThrowArgs} args - Arguments to find a WhatsAppMessage
     * @example
     * // Get one WhatsAppMessage
     * const whatsAppMessage = await prisma.whatsAppMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppMessages
     * const whatsAppMessages = await prisma.whatsAppMessage.findMany()
     * 
     * // Get first 10 WhatsAppMessages
     * const whatsAppMessages = await prisma.whatsAppMessage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppMessageWithIdOnly = await prisma.whatsAppMessage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppMessageFindManyArgs>(args?: SelectSubset<T, WhatsAppMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppMessage.
     * @param {WhatsAppMessageCreateArgs} args - Arguments to create a WhatsAppMessage.
     * @example
     * // Create one WhatsAppMessage
     * const WhatsAppMessage = await prisma.whatsAppMessage.create({
     *   data: {
     *     // ... data to create a WhatsAppMessage
     *   }
     * })
     * 
     */
    create<T extends WhatsAppMessageCreateArgs>(args: SelectSubset<T, WhatsAppMessageCreateArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppMessages.
     * @param {WhatsAppMessageCreateManyArgs} args - Arguments to create many WhatsAppMessages.
     * @example
     * // Create many WhatsAppMessages
     * const whatsAppMessage = await prisma.whatsAppMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppMessageCreateManyArgs>(args?: SelectSubset<T, WhatsAppMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppMessage.
     * @param {WhatsAppMessageDeleteArgs} args - Arguments to delete one WhatsAppMessage.
     * @example
     * // Delete one WhatsAppMessage
     * const WhatsAppMessage = await prisma.whatsAppMessage.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppMessage
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppMessageDeleteArgs>(args: SelectSubset<T, WhatsAppMessageDeleteArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppMessage.
     * @param {WhatsAppMessageUpdateArgs} args - Arguments to update one WhatsAppMessage.
     * @example
     * // Update one WhatsAppMessage
     * const whatsAppMessage = await prisma.whatsAppMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppMessageUpdateArgs>(args: SelectSubset<T, WhatsAppMessageUpdateArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppMessages.
     * @param {WhatsAppMessageDeleteManyArgs} args - Arguments to filter WhatsAppMessages to delete.
     * @example
     * // Delete a few WhatsAppMessages
     * const { count } = await prisma.whatsAppMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppMessageDeleteManyArgs>(args?: SelectSubset<T, WhatsAppMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppMessages
     * const whatsAppMessage = await prisma.whatsAppMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppMessageUpdateManyArgs>(args: SelectSubset<T, WhatsAppMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppMessage.
     * @param {WhatsAppMessageUpsertArgs} args - Arguments to update or create a WhatsAppMessage.
     * @example
     * // Update or create a WhatsAppMessage
     * const whatsAppMessage = await prisma.whatsAppMessage.upsert({
     *   create: {
     *     // ... data to create a WhatsAppMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppMessage we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppMessageUpsertArgs>(args: SelectSubset<T, WhatsAppMessageUpsertArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppMessages that matches the filter.
     * @param {WhatsAppMessageFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppMessage = await prisma.whatsAppMessage.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppMessageFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppMessage.
     * @param {WhatsAppMessageAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppMessage = await prisma.whatsAppMessage.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppMessageAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageCountArgs} args - Arguments to filter WhatsAppMessages to count.
     * @example
     * // Count the number of WhatsAppMessages
     * const count = await prisma.whatsAppMessage.count({
     *   where: {
     *     // ... the filter for the WhatsAppMessages we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppMessageCountArgs>(
      args?: Subset<T, WhatsAppMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppMessageAggregateArgs>(args: Subset<T, WhatsAppMessageAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppMessageAggregateType<T>>

    /**
     * Group by WhatsAppMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppMessageGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppMessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppMessage model
   */
  readonly fields: WhatsAppMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    workspace<T extends WhatsAppWorkspaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspaceDefaultArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    channel<T extends WhatsAppChannelDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppChannelDefaultArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    conversation<T extends WhatsAppConversationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppConversationDefaultArgs<ExtArgs>>): Prisma__WhatsAppConversationClient<$Result.GetResult<Prisma.$WhatsAppConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contact<T extends WhatsAppMessage$contactArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppMessage$contactArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    events<T extends WhatsAppMessage$eventsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppMessage$eventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppMessage model
   */
  interface WhatsAppMessageFieldRefs {
    readonly id: FieldRef<"WhatsAppMessage", 'String'>
    readonly workspaceId: FieldRef<"WhatsAppMessage", 'String'>
    readonly channelId: FieldRef<"WhatsAppMessage", 'String'>
    readonly conversationId: FieldRef<"WhatsAppMessage", 'String'>
    readonly contactId: FieldRef<"WhatsAppMessage", 'String'>
    readonly providerMessageId: FieldRef<"WhatsAppMessage", 'String'>
    readonly providerCorrelationId: FieldRef<"WhatsAppMessage", 'String'>
    readonly direction: FieldRef<"WhatsAppMessage", 'MessageDirection'>
    readonly kind: FieldRef<"WhatsAppMessage", 'MessageKind'>
    readonly status: FieldRef<"WhatsAppMessage", 'MessageStatus'>
    readonly body: FieldRef<"WhatsAppMessage", 'String'>
    readonly caption: FieldRef<"WhatsAppMessage", 'String'>
    readonly mediaUrl: FieldRef<"WhatsAppMessage", 'String'>
    readonly mimeType: FieldRef<"WhatsAppMessage", 'String'>
    readonly fileName: FieldRef<"WhatsAppMessage", 'String'>
    readonly mediaSizeBytes: FieldRef<"WhatsAppMessage", 'Int'>
    readonly quotedMessageId: FieldRef<"WhatsAppMessage", 'String'>
    readonly sentByCoreUserId: FieldRef<"WhatsAppMessage", 'String'>
    readonly sentByAgentId: FieldRef<"WhatsAppMessage", 'String'>
    readonly automationRunId: FieldRef<"WhatsAppMessage", 'String'>
    readonly deliveredAt: FieldRef<"WhatsAppMessage", 'DateTime'>
    readonly readAt: FieldRef<"WhatsAppMessage", 'DateTime'>
    readonly failedAt: FieldRef<"WhatsAppMessage", 'DateTime'>
    readonly failureReason: FieldRef<"WhatsAppMessage", 'String'>
    readonly metadata: FieldRef<"WhatsAppMessage", 'Json'>
    readonly rawPayload: FieldRef<"WhatsAppMessage", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppMessage", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppMessage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppMessage findUnique
   */
  export type WhatsAppMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessage to fetch.
     */
    where: WhatsAppMessageWhereUniqueInput
  }

  /**
   * WhatsAppMessage findUniqueOrThrow
   */
  export type WhatsAppMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessage to fetch.
     */
    where: WhatsAppMessageWhereUniqueInput
  }

  /**
   * WhatsAppMessage findFirst
   */
  export type WhatsAppMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessage to fetch.
     */
    where?: WhatsAppMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessages to fetch.
     */
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppMessages.
     */
    cursor?: WhatsAppMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppMessages.
     */
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppMessage findFirstOrThrow
   */
  export type WhatsAppMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessage to fetch.
     */
    where?: WhatsAppMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessages to fetch.
     */
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppMessages.
     */
    cursor?: WhatsAppMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppMessages.
     */
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppMessage findMany
   */
  export type WhatsAppMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessages to fetch.
     */
    where?: WhatsAppMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessages to fetch.
     */
    orderBy?: WhatsAppMessageOrderByWithRelationInput | WhatsAppMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppMessages.
     */
    cursor?: WhatsAppMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessages.
     */
    skip?: number
    distinct?: WhatsAppMessageScalarFieldEnum | WhatsAppMessageScalarFieldEnum[]
  }

  /**
   * WhatsAppMessage create
   */
  export type WhatsAppMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppMessage.
     */
    data: XOR<WhatsAppMessageCreateInput, WhatsAppMessageUncheckedCreateInput>
  }

  /**
   * WhatsAppMessage createMany
   */
  export type WhatsAppMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppMessages.
     */
    data: WhatsAppMessageCreateManyInput | WhatsAppMessageCreateManyInput[]
  }

  /**
   * WhatsAppMessage update
   */
  export type WhatsAppMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppMessage.
     */
    data: XOR<WhatsAppMessageUpdateInput, WhatsAppMessageUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppMessage to update.
     */
    where: WhatsAppMessageWhereUniqueInput
  }

  /**
   * WhatsAppMessage updateMany
   */
  export type WhatsAppMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppMessages.
     */
    data: XOR<WhatsAppMessageUpdateManyMutationInput, WhatsAppMessageUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppMessages to update
     */
    where?: WhatsAppMessageWhereInput
    /**
     * Limit how many WhatsAppMessages to update.
     */
    limit?: number
  }

  /**
   * WhatsAppMessage upsert
   */
  export type WhatsAppMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppMessage to update in case it exists.
     */
    where: WhatsAppMessageWhereUniqueInput
    /**
     * In case the WhatsAppMessage found by the `where` argument doesn't exist, create a new WhatsAppMessage with this data.
     */
    create: XOR<WhatsAppMessageCreateInput, WhatsAppMessageUncheckedCreateInput>
    /**
     * In case the WhatsAppMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppMessageUpdateInput, WhatsAppMessageUncheckedUpdateInput>
  }

  /**
   * WhatsAppMessage delete
   */
  export type WhatsAppMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppMessage to delete.
     */
    where: WhatsAppMessageWhereUniqueInput
  }

  /**
   * WhatsAppMessage deleteMany
   */
  export type WhatsAppMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppMessages to delete
     */
    where?: WhatsAppMessageWhereInput
    /**
     * Limit how many WhatsAppMessages to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppMessage findRaw
   */
  export type WhatsAppMessageFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppMessage aggregateRaw
   */
  export type WhatsAppMessageAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppMessage.contact
   */
  export type WhatsAppMessage$contactArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    where?: WhatsAppContactWhereInput
  }

  /**
   * WhatsAppMessage.events
   */
  export type WhatsAppMessage$eventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    where?: WhatsAppMessageEventWhereInput
    orderBy?: WhatsAppMessageEventOrderByWithRelationInput | WhatsAppMessageEventOrderByWithRelationInput[]
    cursor?: WhatsAppMessageEventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppMessageEventScalarFieldEnum | WhatsAppMessageEventScalarFieldEnum[]
  }

  /**
   * WhatsAppMessage without action
   */
  export type WhatsAppMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessage
     */
    select?: WhatsAppMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessage
     */
    omit?: WhatsAppMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppMessageEvent
   */

  export type AggregateWhatsAppMessageEvent = {
    _count: WhatsAppMessageEventCountAggregateOutputType | null
    _min: WhatsAppMessageEventMinAggregateOutputType | null
    _max: WhatsAppMessageEventMaxAggregateOutputType | null
  }

  export type WhatsAppMessageEventMinAggregateOutputType = {
    id: string | null
    messageId: string | null
    type: $Enums.MessageEventType | null
    providerStatus: string | null
    createdAt: Date | null
  }

  export type WhatsAppMessageEventMaxAggregateOutputType = {
    id: string | null
    messageId: string | null
    type: $Enums.MessageEventType | null
    providerStatus: string | null
    createdAt: Date | null
  }

  export type WhatsAppMessageEventCountAggregateOutputType = {
    id: number
    messageId: number
    type: number
    providerStatus: number
    payload: number
    createdAt: number
    _all: number
  }


  export type WhatsAppMessageEventMinAggregateInputType = {
    id?: true
    messageId?: true
    type?: true
    providerStatus?: true
    createdAt?: true
  }

  export type WhatsAppMessageEventMaxAggregateInputType = {
    id?: true
    messageId?: true
    type?: true
    providerStatus?: true
    createdAt?: true
  }

  export type WhatsAppMessageEventCountAggregateInputType = {
    id?: true
    messageId?: true
    type?: true
    providerStatus?: true
    payload?: true
    createdAt?: true
    _all?: true
  }

  export type WhatsAppMessageEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppMessageEvent to aggregate.
     */
    where?: WhatsAppMessageEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessageEvents to fetch.
     */
    orderBy?: WhatsAppMessageEventOrderByWithRelationInput | WhatsAppMessageEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppMessageEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessageEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessageEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppMessageEvents
    **/
    _count?: true | WhatsAppMessageEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppMessageEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppMessageEventMaxAggregateInputType
  }

  export type GetWhatsAppMessageEventAggregateType<T extends WhatsAppMessageEventAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppMessageEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppMessageEvent[P]>
      : GetScalarType<T[P], AggregateWhatsAppMessageEvent[P]>
  }




  export type WhatsAppMessageEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppMessageEventWhereInput
    orderBy?: WhatsAppMessageEventOrderByWithAggregationInput | WhatsAppMessageEventOrderByWithAggregationInput[]
    by: WhatsAppMessageEventScalarFieldEnum[] | WhatsAppMessageEventScalarFieldEnum
    having?: WhatsAppMessageEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppMessageEventCountAggregateInputType | true
    _min?: WhatsAppMessageEventMinAggregateInputType
    _max?: WhatsAppMessageEventMaxAggregateInputType
  }

  export type WhatsAppMessageEventGroupByOutputType = {
    id: string
    messageId: string
    type: $Enums.MessageEventType
    providerStatus: string | null
    payload: JsonValue | null
    createdAt: Date
    _count: WhatsAppMessageEventCountAggregateOutputType | null
    _min: WhatsAppMessageEventMinAggregateOutputType | null
    _max: WhatsAppMessageEventMaxAggregateOutputType | null
  }

  type GetWhatsAppMessageEventGroupByPayload<T extends WhatsAppMessageEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppMessageEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppMessageEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppMessageEventGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppMessageEventGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppMessageEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    messageId?: boolean
    type?: boolean
    providerStatus?: boolean
    payload?: boolean
    createdAt?: boolean
    message?: boolean | WhatsAppMessageDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppMessageEvent"]>



  export type WhatsAppMessageEventSelectScalar = {
    id?: boolean
    messageId?: boolean
    type?: boolean
    providerStatus?: boolean
    payload?: boolean
    createdAt?: boolean
  }

  export type WhatsAppMessageEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "messageId" | "type" | "providerStatus" | "payload" | "createdAt", ExtArgs["result"]["whatsAppMessageEvent"]>
  export type WhatsAppMessageEventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    message?: boolean | WhatsAppMessageDefaultArgs<ExtArgs>
  }

  export type $WhatsAppMessageEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppMessageEvent"
    objects: {
      message: Prisma.$WhatsAppMessagePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      messageId: string
      type: $Enums.MessageEventType
      providerStatus: string | null
      payload: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["whatsAppMessageEvent"]>
    composites: {}
  }

  type WhatsAppMessageEventGetPayload<S extends boolean | null | undefined | WhatsAppMessageEventDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppMessageEventPayload, S>

  type WhatsAppMessageEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppMessageEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppMessageEventCountAggregateInputType | true
    }

  export interface WhatsAppMessageEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppMessageEvent'], meta: { name: 'WhatsAppMessageEvent' } }
    /**
     * Find zero or one WhatsAppMessageEvent that matches the filter.
     * @param {WhatsAppMessageEventFindUniqueArgs} args - Arguments to find a WhatsAppMessageEvent
     * @example
     * // Get one WhatsAppMessageEvent
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppMessageEventFindUniqueArgs>(args: SelectSubset<T, WhatsAppMessageEventFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppMessageEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppMessageEventFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppMessageEvent
     * @example
     * // Get one WhatsAppMessageEvent
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppMessageEventFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppMessageEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppMessageEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventFindFirstArgs} args - Arguments to find a WhatsAppMessageEvent
     * @example
     * // Get one WhatsAppMessageEvent
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppMessageEventFindFirstArgs>(args?: SelectSubset<T, WhatsAppMessageEventFindFirstArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppMessageEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventFindFirstOrThrowArgs} args - Arguments to find a WhatsAppMessageEvent
     * @example
     * // Get one WhatsAppMessageEvent
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppMessageEventFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppMessageEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppMessageEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppMessageEvents
     * const whatsAppMessageEvents = await prisma.whatsAppMessageEvent.findMany()
     * 
     * // Get first 10 WhatsAppMessageEvents
     * const whatsAppMessageEvents = await prisma.whatsAppMessageEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppMessageEventWithIdOnly = await prisma.whatsAppMessageEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppMessageEventFindManyArgs>(args?: SelectSubset<T, WhatsAppMessageEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppMessageEvent.
     * @param {WhatsAppMessageEventCreateArgs} args - Arguments to create a WhatsAppMessageEvent.
     * @example
     * // Create one WhatsAppMessageEvent
     * const WhatsAppMessageEvent = await prisma.whatsAppMessageEvent.create({
     *   data: {
     *     // ... data to create a WhatsAppMessageEvent
     *   }
     * })
     * 
     */
    create<T extends WhatsAppMessageEventCreateArgs>(args: SelectSubset<T, WhatsAppMessageEventCreateArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppMessageEvents.
     * @param {WhatsAppMessageEventCreateManyArgs} args - Arguments to create many WhatsAppMessageEvents.
     * @example
     * // Create many WhatsAppMessageEvents
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppMessageEventCreateManyArgs>(args?: SelectSubset<T, WhatsAppMessageEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppMessageEvent.
     * @param {WhatsAppMessageEventDeleteArgs} args - Arguments to delete one WhatsAppMessageEvent.
     * @example
     * // Delete one WhatsAppMessageEvent
     * const WhatsAppMessageEvent = await prisma.whatsAppMessageEvent.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppMessageEvent
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppMessageEventDeleteArgs>(args: SelectSubset<T, WhatsAppMessageEventDeleteArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppMessageEvent.
     * @param {WhatsAppMessageEventUpdateArgs} args - Arguments to update one WhatsAppMessageEvent.
     * @example
     * // Update one WhatsAppMessageEvent
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppMessageEventUpdateArgs>(args: SelectSubset<T, WhatsAppMessageEventUpdateArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppMessageEvents.
     * @param {WhatsAppMessageEventDeleteManyArgs} args - Arguments to filter WhatsAppMessageEvents to delete.
     * @example
     * // Delete a few WhatsAppMessageEvents
     * const { count } = await prisma.whatsAppMessageEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppMessageEventDeleteManyArgs>(args?: SelectSubset<T, WhatsAppMessageEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppMessageEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppMessageEvents
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppMessageEventUpdateManyArgs>(args: SelectSubset<T, WhatsAppMessageEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppMessageEvent.
     * @param {WhatsAppMessageEventUpsertArgs} args - Arguments to update or create a WhatsAppMessageEvent.
     * @example
     * // Update or create a WhatsAppMessageEvent
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.upsert({
     *   create: {
     *     // ... data to create a WhatsAppMessageEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppMessageEvent we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppMessageEventUpsertArgs>(args: SelectSubset<T, WhatsAppMessageEventUpsertArgs<ExtArgs>>): Prisma__WhatsAppMessageEventClient<$Result.GetResult<Prisma.$WhatsAppMessageEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppMessageEvents that matches the filter.
     * @param {WhatsAppMessageEventFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppMessageEventFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppMessageEvent.
     * @param {WhatsAppMessageEventAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppMessageEvent = await prisma.whatsAppMessageEvent.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppMessageEventAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppMessageEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventCountArgs} args - Arguments to filter WhatsAppMessageEvents to count.
     * @example
     * // Count the number of WhatsAppMessageEvents
     * const count = await prisma.whatsAppMessageEvent.count({
     *   where: {
     *     // ... the filter for the WhatsAppMessageEvents we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppMessageEventCountArgs>(
      args?: Subset<T, WhatsAppMessageEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppMessageEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppMessageEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppMessageEventAggregateArgs>(args: Subset<T, WhatsAppMessageEventAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppMessageEventAggregateType<T>>

    /**
     * Group by WhatsAppMessageEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppMessageEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppMessageEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppMessageEventGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppMessageEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppMessageEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppMessageEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppMessageEvent model
   */
  readonly fields: WhatsAppMessageEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppMessageEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppMessageEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    message<T extends WhatsAppMessageDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppMessageDefaultArgs<ExtArgs>>): Prisma__WhatsAppMessageClient<$Result.GetResult<Prisma.$WhatsAppMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppMessageEvent model
   */
  interface WhatsAppMessageEventFieldRefs {
    readonly id: FieldRef<"WhatsAppMessageEvent", 'String'>
    readonly messageId: FieldRef<"WhatsAppMessageEvent", 'String'>
    readonly type: FieldRef<"WhatsAppMessageEvent", 'MessageEventType'>
    readonly providerStatus: FieldRef<"WhatsAppMessageEvent", 'String'>
    readonly payload: FieldRef<"WhatsAppMessageEvent", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppMessageEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppMessageEvent findUnique
   */
  export type WhatsAppMessageEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessageEvent to fetch.
     */
    where: WhatsAppMessageEventWhereUniqueInput
  }

  /**
   * WhatsAppMessageEvent findUniqueOrThrow
   */
  export type WhatsAppMessageEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessageEvent to fetch.
     */
    where: WhatsAppMessageEventWhereUniqueInput
  }

  /**
   * WhatsAppMessageEvent findFirst
   */
  export type WhatsAppMessageEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessageEvent to fetch.
     */
    where?: WhatsAppMessageEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessageEvents to fetch.
     */
    orderBy?: WhatsAppMessageEventOrderByWithRelationInput | WhatsAppMessageEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppMessageEvents.
     */
    cursor?: WhatsAppMessageEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessageEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessageEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppMessageEvents.
     */
    distinct?: WhatsAppMessageEventScalarFieldEnum | WhatsAppMessageEventScalarFieldEnum[]
  }

  /**
   * WhatsAppMessageEvent findFirstOrThrow
   */
  export type WhatsAppMessageEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessageEvent to fetch.
     */
    where?: WhatsAppMessageEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessageEvents to fetch.
     */
    orderBy?: WhatsAppMessageEventOrderByWithRelationInput | WhatsAppMessageEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppMessageEvents.
     */
    cursor?: WhatsAppMessageEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessageEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessageEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppMessageEvents.
     */
    distinct?: WhatsAppMessageEventScalarFieldEnum | WhatsAppMessageEventScalarFieldEnum[]
  }

  /**
   * WhatsAppMessageEvent findMany
   */
  export type WhatsAppMessageEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppMessageEvents to fetch.
     */
    where?: WhatsAppMessageEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppMessageEvents to fetch.
     */
    orderBy?: WhatsAppMessageEventOrderByWithRelationInput | WhatsAppMessageEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppMessageEvents.
     */
    cursor?: WhatsAppMessageEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppMessageEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppMessageEvents.
     */
    skip?: number
    distinct?: WhatsAppMessageEventScalarFieldEnum | WhatsAppMessageEventScalarFieldEnum[]
  }

  /**
   * WhatsAppMessageEvent create
   */
  export type WhatsAppMessageEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppMessageEvent.
     */
    data: XOR<WhatsAppMessageEventCreateInput, WhatsAppMessageEventUncheckedCreateInput>
  }

  /**
   * WhatsAppMessageEvent createMany
   */
  export type WhatsAppMessageEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppMessageEvents.
     */
    data: WhatsAppMessageEventCreateManyInput | WhatsAppMessageEventCreateManyInput[]
  }

  /**
   * WhatsAppMessageEvent update
   */
  export type WhatsAppMessageEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppMessageEvent.
     */
    data: XOR<WhatsAppMessageEventUpdateInput, WhatsAppMessageEventUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppMessageEvent to update.
     */
    where: WhatsAppMessageEventWhereUniqueInput
  }

  /**
   * WhatsAppMessageEvent updateMany
   */
  export type WhatsAppMessageEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppMessageEvents.
     */
    data: XOR<WhatsAppMessageEventUpdateManyMutationInput, WhatsAppMessageEventUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppMessageEvents to update
     */
    where?: WhatsAppMessageEventWhereInput
    /**
     * Limit how many WhatsAppMessageEvents to update.
     */
    limit?: number
  }

  /**
   * WhatsAppMessageEvent upsert
   */
  export type WhatsAppMessageEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppMessageEvent to update in case it exists.
     */
    where: WhatsAppMessageEventWhereUniqueInput
    /**
     * In case the WhatsAppMessageEvent found by the `where` argument doesn't exist, create a new WhatsAppMessageEvent with this data.
     */
    create: XOR<WhatsAppMessageEventCreateInput, WhatsAppMessageEventUncheckedCreateInput>
    /**
     * In case the WhatsAppMessageEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppMessageEventUpdateInput, WhatsAppMessageEventUncheckedUpdateInput>
  }

  /**
   * WhatsAppMessageEvent delete
   */
  export type WhatsAppMessageEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppMessageEvent to delete.
     */
    where: WhatsAppMessageEventWhereUniqueInput
  }

  /**
   * WhatsAppMessageEvent deleteMany
   */
  export type WhatsAppMessageEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppMessageEvents to delete
     */
    where?: WhatsAppMessageEventWhereInput
    /**
     * Limit how many WhatsAppMessageEvents to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppMessageEvent findRaw
   */
  export type WhatsAppMessageEventFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppMessageEvent aggregateRaw
   */
  export type WhatsAppMessageEventAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppMessageEvent without action
   */
  export type WhatsAppMessageEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppMessageEvent
     */
    select?: WhatsAppMessageEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppMessageEvent
     */
    omit?: WhatsAppMessageEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppMessageEventInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppWebhookEvent
   */

  export type AggregateWhatsAppWebhookEvent = {
    _count: WhatsAppWebhookEventCountAggregateOutputType | null
    _min: WhatsAppWebhookEventMinAggregateOutputType | null
    _max: WhatsAppWebhookEventMaxAggregateOutputType | null
  }

  export type WhatsAppWebhookEventMinAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    provider: $Enums.WhatsAppProvider | null
    eventType: string | null
    externalEventId: string | null
    status: $Enums.WebhookEventStatus | null
    errorMessage: string | null
    receivedAt: Date | null
    processedAt: Date | null
  }

  export type WhatsAppWebhookEventMaxAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    provider: $Enums.WhatsAppProvider | null
    eventType: string | null
    externalEventId: string | null
    status: $Enums.WebhookEventStatus | null
    errorMessage: string | null
    receivedAt: Date | null
    processedAt: Date | null
  }

  export type WhatsAppWebhookEventCountAggregateOutputType = {
    id: number
    workspaceId: number
    channelId: number
    provider: number
    eventType: number
    externalEventId: number
    status: number
    payload: number
    errorMessage: number
    receivedAt: number
    processedAt: number
    _all: number
  }


  export type WhatsAppWebhookEventMinAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    provider?: true
    eventType?: true
    externalEventId?: true
    status?: true
    errorMessage?: true
    receivedAt?: true
    processedAt?: true
  }

  export type WhatsAppWebhookEventMaxAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    provider?: true
    eventType?: true
    externalEventId?: true
    status?: true
    errorMessage?: true
    receivedAt?: true
    processedAt?: true
  }

  export type WhatsAppWebhookEventCountAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    provider?: true
    eventType?: true
    externalEventId?: true
    status?: true
    payload?: true
    errorMessage?: true
    receivedAt?: true
    processedAt?: true
    _all?: true
  }

  export type WhatsAppWebhookEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppWebhookEvent to aggregate.
     */
    where?: WhatsAppWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWebhookEvents to fetch.
     */
    orderBy?: WhatsAppWebhookEventOrderByWithRelationInput | WhatsAppWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppWebhookEvents
    **/
    _count?: true | WhatsAppWebhookEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppWebhookEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppWebhookEventMaxAggregateInputType
  }

  export type GetWhatsAppWebhookEventAggregateType<T extends WhatsAppWebhookEventAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppWebhookEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppWebhookEvent[P]>
      : GetScalarType<T[P], AggregateWhatsAppWebhookEvent[P]>
  }




  export type WhatsAppWebhookEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppWebhookEventWhereInput
    orderBy?: WhatsAppWebhookEventOrderByWithAggregationInput | WhatsAppWebhookEventOrderByWithAggregationInput[]
    by: WhatsAppWebhookEventScalarFieldEnum[] | WhatsAppWebhookEventScalarFieldEnum
    having?: WhatsAppWebhookEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppWebhookEventCountAggregateInputType | true
    _min?: WhatsAppWebhookEventMinAggregateInputType
    _max?: WhatsAppWebhookEventMaxAggregateInputType
  }

  export type WhatsAppWebhookEventGroupByOutputType = {
    id: string
    workspaceId: string | null
    channelId: string | null
    provider: $Enums.WhatsAppProvider
    eventType: string
    externalEventId: string | null
    status: $Enums.WebhookEventStatus
    payload: JsonValue
    errorMessage: string | null
    receivedAt: Date
    processedAt: Date | null
    _count: WhatsAppWebhookEventCountAggregateOutputType | null
    _min: WhatsAppWebhookEventMinAggregateOutputType | null
    _max: WhatsAppWebhookEventMaxAggregateOutputType | null
  }

  type GetWhatsAppWebhookEventGroupByPayload<T extends WhatsAppWebhookEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppWebhookEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppWebhookEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppWebhookEventGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppWebhookEventGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppWebhookEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    provider?: boolean
    eventType?: boolean
    externalEventId?: boolean
    status?: boolean
    payload?: boolean
    errorMessage?: boolean
    receivedAt?: boolean
    processedAt?: boolean
    workspace?: boolean | WhatsAppWebhookEvent$workspaceArgs<ExtArgs>
    channel?: boolean | WhatsAppWebhookEvent$channelArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppWebhookEvent"]>



  export type WhatsAppWebhookEventSelectScalar = {
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    provider?: boolean
    eventType?: boolean
    externalEventId?: boolean
    status?: boolean
    payload?: boolean
    errorMessage?: boolean
    receivedAt?: boolean
    processedAt?: boolean
  }

  export type WhatsAppWebhookEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "workspaceId" | "channelId" | "provider" | "eventType" | "externalEventId" | "status" | "payload" | "errorMessage" | "receivedAt" | "processedAt", ExtArgs["result"]["whatsAppWebhookEvent"]>
  export type WhatsAppWebhookEventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workspace?: boolean | WhatsAppWebhookEvent$workspaceArgs<ExtArgs>
    channel?: boolean | WhatsAppWebhookEvent$channelArgs<ExtArgs>
  }

  export type $WhatsAppWebhookEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppWebhookEvent"
    objects: {
      workspace: Prisma.$WhatsAppWorkspacePayload<ExtArgs> | null
      channel: Prisma.$WhatsAppChannelPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      workspaceId: string | null
      channelId: string | null
      provider: $Enums.WhatsAppProvider
      eventType: string
      externalEventId: string | null
      status: $Enums.WebhookEventStatus
      payload: Prisma.JsonValue
      errorMessage: string | null
      receivedAt: Date
      processedAt: Date | null
    }, ExtArgs["result"]["whatsAppWebhookEvent"]>
    composites: {}
  }

  type WhatsAppWebhookEventGetPayload<S extends boolean | null | undefined | WhatsAppWebhookEventDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppWebhookEventPayload, S>

  type WhatsAppWebhookEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppWebhookEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppWebhookEventCountAggregateInputType | true
    }

  export interface WhatsAppWebhookEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppWebhookEvent'], meta: { name: 'WhatsAppWebhookEvent' } }
    /**
     * Find zero or one WhatsAppWebhookEvent that matches the filter.
     * @param {WhatsAppWebhookEventFindUniqueArgs} args - Arguments to find a WhatsAppWebhookEvent
     * @example
     * // Get one WhatsAppWebhookEvent
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppWebhookEventFindUniqueArgs>(args: SelectSubset<T, WhatsAppWebhookEventFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppWebhookEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppWebhookEventFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppWebhookEvent
     * @example
     * // Get one WhatsAppWebhookEvent
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppWebhookEventFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppWebhookEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppWebhookEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventFindFirstArgs} args - Arguments to find a WhatsAppWebhookEvent
     * @example
     * // Get one WhatsAppWebhookEvent
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppWebhookEventFindFirstArgs>(args?: SelectSubset<T, WhatsAppWebhookEventFindFirstArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppWebhookEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventFindFirstOrThrowArgs} args - Arguments to find a WhatsAppWebhookEvent
     * @example
     * // Get one WhatsAppWebhookEvent
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppWebhookEventFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppWebhookEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppWebhookEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppWebhookEvents
     * const whatsAppWebhookEvents = await prisma.whatsAppWebhookEvent.findMany()
     * 
     * // Get first 10 WhatsAppWebhookEvents
     * const whatsAppWebhookEvents = await prisma.whatsAppWebhookEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppWebhookEventWithIdOnly = await prisma.whatsAppWebhookEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppWebhookEventFindManyArgs>(args?: SelectSubset<T, WhatsAppWebhookEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppWebhookEvent.
     * @param {WhatsAppWebhookEventCreateArgs} args - Arguments to create a WhatsAppWebhookEvent.
     * @example
     * // Create one WhatsAppWebhookEvent
     * const WhatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.create({
     *   data: {
     *     // ... data to create a WhatsAppWebhookEvent
     *   }
     * })
     * 
     */
    create<T extends WhatsAppWebhookEventCreateArgs>(args: SelectSubset<T, WhatsAppWebhookEventCreateArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppWebhookEvents.
     * @param {WhatsAppWebhookEventCreateManyArgs} args - Arguments to create many WhatsAppWebhookEvents.
     * @example
     * // Create many WhatsAppWebhookEvents
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppWebhookEventCreateManyArgs>(args?: SelectSubset<T, WhatsAppWebhookEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppWebhookEvent.
     * @param {WhatsAppWebhookEventDeleteArgs} args - Arguments to delete one WhatsAppWebhookEvent.
     * @example
     * // Delete one WhatsAppWebhookEvent
     * const WhatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppWebhookEvent
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppWebhookEventDeleteArgs>(args: SelectSubset<T, WhatsAppWebhookEventDeleteArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppWebhookEvent.
     * @param {WhatsAppWebhookEventUpdateArgs} args - Arguments to update one WhatsAppWebhookEvent.
     * @example
     * // Update one WhatsAppWebhookEvent
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppWebhookEventUpdateArgs>(args: SelectSubset<T, WhatsAppWebhookEventUpdateArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppWebhookEvents.
     * @param {WhatsAppWebhookEventDeleteManyArgs} args - Arguments to filter WhatsAppWebhookEvents to delete.
     * @example
     * // Delete a few WhatsAppWebhookEvents
     * const { count } = await prisma.whatsAppWebhookEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppWebhookEventDeleteManyArgs>(args?: SelectSubset<T, WhatsAppWebhookEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppWebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppWebhookEvents
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppWebhookEventUpdateManyArgs>(args: SelectSubset<T, WhatsAppWebhookEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppWebhookEvent.
     * @param {WhatsAppWebhookEventUpsertArgs} args - Arguments to update or create a WhatsAppWebhookEvent.
     * @example
     * // Update or create a WhatsAppWebhookEvent
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.upsert({
     *   create: {
     *     // ... data to create a WhatsAppWebhookEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppWebhookEvent we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppWebhookEventUpsertArgs>(args: SelectSubset<T, WhatsAppWebhookEventUpsertArgs<ExtArgs>>): Prisma__WhatsAppWebhookEventClient<$Result.GetResult<Prisma.$WhatsAppWebhookEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppWebhookEvents that matches the filter.
     * @param {WhatsAppWebhookEventFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppWebhookEventFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppWebhookEvent.
     * @param {WhatsAppWebhookEventAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppWebhookEvent = await prisma.whatsAppWebhookEvent.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppWebhookEventAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppWebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventCountArgs} args - Arguments to filter WhatsAppWebhookEvents to count.
     * @example
     * // Count the number of WhatsAppWebhookEvents
     * const count = await prisma.whatsAppWebhookEvent.count({
     *   where: {
     *     // ... the filter for the WhatsAppWebhookEvents we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppWebhookEventCountArgs>(
      args?: Subset<T, WhatsAppWebhookEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppWebhookEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppWebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppWebhookEventAggregateArgs>(args: Subset<T, WhatsAppWebhookEventAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppWebhookEventAggregateType<T>>

    /**
     * Group by WhatsAppWebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppWebhookEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppWebhookEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppWebhookEventGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppWebhookEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppWebhookEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppWebhookEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppWebhookEvent model
   */
  readonly fields: WhatsAppWebhookEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppWebhookEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppWebhookEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    workspace<T extends WhatsAppWebhookEvent$workspaceArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWebhookEvent$workspaceArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    channel<T extends WhatsAppWebhookEvent$channelArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWebhookEvent$channelArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppWebhookEvent model
   */
  interface WhatsAppWebhookEventFieldRefs {
    readonly id: FieldRef<"WhatsAppWebhookEvent", 'String'>
    readonly workspaceId: FieldRef<"WhatsAppWebhookEvent", 'String'>
    readonly channelId: FieldRef<"WhatsAppWebhookEvent", 'String'>
    readonly provider: FieldRef<"WhatsAppWebhookEvent", 'WhatsAppProvider'>
    readonly eventType: FieldRef<"WhatsAppWebhookEvent", 'String'>
    readonly externalEventId: FieldRef<"WhatsAppWebhookEvent", 'String'>
    readonly status: FieldRef<"WhatsAppWebhookEvent", 'WebhookEventStatus'>
    readonly payload: FieldRef<"WhatsAppWebhookEvent", 'Json'>
    readonly errorMessage: FieldRef<"WhatsAppWebhookEvent", 'String'>
    readonly receivedAt: FieldRef<"WhatsAppWebhookEvent", 'DateTime'>
    readonly processedAt: FieldRef<"WhatsAppWebhookEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppWebhookEvent findUnique
   */
  export type WhatsAppWebhookEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWebhookEvent to fetch.
     */
    where: WhatsAppWebhookEventWhereUniqueInput
  }

  /**
   * WhatsAppWebhookEvent findUniqueOrThrow
   */
  export type WhatsAppWebhookEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWebhookEvent to fetch.
     */
    where: WhatsAppWebhookEventWhereUniqueInput
  }

  /**
   * WhatsAppWebhookEvent findFirst
   */
  export type WhatsAppWebhookEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWebhookEvent to fetch.
     */
    where?: WhatsAppWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWebhookEvents to fetch.
     */
    orderBy?: WhatsAppWebhookEventOrderByWithRelationInput | WhatsAppWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppWebhookEvents.
     */
    cursor?: WhatsAppWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppWebhookEvents.
     */
    distinct?: WhatsAppWebhookEventScalarFieldEnum | WhatsAppWebhookEventScalarFieldEnum[]
  }

  /**
   * WhatsAppWebhookEvent findFirstOrThrow
   */
  export type WhatsAppWebhookEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWebhookEvent to fetch.
     */
    where?: WhatsAppWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWebhookEvents to fetch.
     */
    orderBy?: WhatsAppWebhookEventOrderByWithRelationInput | WhatsAppWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppWebhookEvents.
     */
    cursor?: WhatsAppWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppWebhookEvents.
     */
    distinct?: WhatsAppWebhookEventScalarFieldEnum | WhatsAppWebhookEventScalarFieldEnum[]
  }

  /**
   * WhatsAppWebhookEvent findMany
   */
  export type WhatsAppWebhookEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppWebhookEvents to fetch.
     */
    where?: WhatsAppWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppWebhookEvents to fetch.
     */
    orderBy?: WhatsAppWebhookEventOrderByWithRelationInput | WhatsAppWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppWebhookEvents.
     */
    cursor?: WhatsAppWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppWebhookEvents.
     */
    skip?: number
    distinct?: WhatsAppWebhookEventScalarFieldEnum | WhatsAppWebhookEventScalarFieldEnum[]
  }

  /**
   * WhatsAppWebhookEvent create
   */
  export type WhatsAppWebhookEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppWebhookEvent.
     */
    data: XOR<WhatsAppWebhookEventCreateInput, WhatsAppWebhookEventUncheckedCreateInput>
  }

  /**
   * WhatsAppWebhookEvent createMany
   */
  export type WhatsAppWebhookEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppWebhookEvents.
     */
    data: WhatsAppWebhookEventCreateManyInput | WhatsAppWebhookEventCreateManyInput[]
  }

  /**
   * WhatsAppWebhookEvent update
   */
  export type WhatsAppWebhookEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppWebhookEvent.
     */
    data: XOR<WhatsAppWebhookEventUpdateInput, WhatsAppWebhookEventUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppWebhookEvent to update.
     */
    where: WhatsAppWebhookEventWhereUniqueInput
  }

  /**
   * WhatsAppWebhookEvent updateMany
   */
  export type WhatsAppWebhookEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppWebhookEvents.
     */
    data: XOR<WhatsAppWebhookEventUpdateManyMutationInput, WhatsAppWebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppWebhookEvents to update
     */
    where?: WhatsAppWebhookEventWhereInput
    /**
     * Limit how many WhatsAppWebhookEvents to update.
     */
    limit?: number
  }

  /**
   * WhatsAppWebhookEvent upsert
   */
  export type WhatsAppWebhookEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppWebhookEvent to update in case it exists.
     */
    where: WhatsAppWebhookEventWhereUniqueInput
    /**
     * In case the WhatsAppWebhookEvent found by the `where` argument doesn't exist, create a new WhatsAppWebhookEvent with this data.
     */
    create: XOR<WhatsAppWebhookEventCreateInput, WhatsAppWebhookEventUncheckedCreateInput>
    /**
     * In case the WhatsAppWebhookEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppWebhookEventUpdateInput, WhatsAppWebhookEventUncheckedUpdateInput>
  }

  /**
   * WhatsAppWebhookEvent delete
   */
  export type WhatsAppWebhookEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppWebhookEvent to delete.
     */
    where: WhatsAppWebhookEventWhereUniqueInput
  }

  /**
   * WhatsAppWebhookEvent deleteMany
   */
  export type WhatsAppWebhookEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppWebhookEvents to delete
     */
    where?: WhatsAppWebhookEventWhereInput
    /**
     * Limit how many WhatsAppWebhookEvents to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppWebhookEvent findRaw
   */
  export type WhatsAppWebhookEventFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppWebhookEvent aggregateRaw
   */
  export type WhatsAppWebhookEventAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppWebhookEvent.workspace
   */
  export type WhatsAppWebhookEvent$workspaceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWorkspace
     */
    select?: WhatsAppWorkspaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWorkspace
     */
    omit?: WhatsAppWorkspaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWorkspaceInclude<ExtArgs> | null
    where?: WhatsAppWorkspaceWhereInput
  }

  /**
   * WhatsAppWebhookEvent.channel
   */
  export type WhatsAppWebhookEvent$channelArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    where?: WhatsAppChannelWhereInput
  }

  /**
   * WhatsAppWebhookEvent without action
   */
  export type WhatsAppWebhookEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppWebhookEvent
     */
    select?: WhatsAppWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppWebhookEvent
     */
    omit?: WhatsAppWebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppWebhookEventInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppCampaign
   */

  export type AggregateWhatsAppCampaign = {
    _count: WhatsAppCampaignCountAggregateOutputType | null
    _avg: WhatsAppCampaignAvgAggregateOutputType | null
    _sum: WhatsAppCampaignSumAggregateOutputType | null
    _min: WhatsAppCampaignMinAggregateOutputType | null
    _max: WhatsAppCampaignMaxAggregateOutputType | null
  }

  export type WhatsAppCampaignAvgAggregateOutputType = {
    totalRecipients: number | null
    totalQueued: number | null
    totalSent: number | null
    totalDelivered: number | null
    totalRead: number | null
    totalFailed: number | null
  }

  export type WhatsAppCampaignSumAggregateOutputType = {
    totalRecipients: number | null
    totalQueued: number | null
    totalSent: number | null
    totalDelivered: number | null
    totalRead: number | null
    totalFailed: number | null
  }

  export type WhatsAppCampaignMinAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    name: string | null
    description: string | null
    status: $Enums.CampaignStatus | null
    audienceType: $Enums.CampaignAudienceType | null
    totalRecipients: number | null
    totalQueued: number | null
    totalSent: number | null
    totalDelivered: number | null
    totalRead: number | null
    totalFailed: number | null
    scheduledAt: Date | null
    startedAt: Date | null
    finishedAt: Date | null
    createdByCoreUserId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppCampaignMaxAggregateOutputType = {
    id: string | null
    workspaceId: string | null
    channelId: string | null
    name: string | null
    description: string | null
    status: $Enums.CampaignStatus | null
    audienceType: $Enums.CampaignAudienceType | null
    totalRecipients: number | null
    totalQueued: number | null
    totalSent: number | null
    totalDelivered: number | null
    totalRead: number | null
    totalFailed: number | null
    scheduledAt: Date | null
    startedAt: Date | null
    finishedAt: Date | null
    createdByCoreUserId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppCampaignCountAggregateOutputType = {
    id: number
    workspaceId: number
    channelId: number
    name: number
    description: number
    status: number
    audienceType: number
    audienceConfig: number
    template: number
    totalRecipients: number
    totalQueued: number
    totalSent: number
    totalDelivered: number
    totalRead: number
    totalFailed: number
    scheduledAt: number
    startedAt: number
    finishedAt: number
    createdByCoreUserId: number
    metadata: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppCampaignAvgAggregateInputType = {
    totalRecipients?: true
    totalQueued?: true
    totalSent?: true
    totalDelivered?: true
    totalRead?: true
    totalFailed?: true
  }

  export type WhatsAppCampaignSumAggregateInputType = {
    totalRecipients?: true
    totalQueued?: true
    totalSent?: true
    totalDelivered?: true
    totalRead?: true
    totalFailed?: true
  }

  export type WhatsAppCampaignMinAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    name?: true
    description?: true
    status?: true
    audienceType?: true
    totalRecipients?: true
    totalQueued?: true
    totalSent?: true
    totalDelivered?: true
    totalRead?: true
    totalFailed?: true
    scheduledAt?: true
    startedAt?: true
    finishedAt?: true
    createdByCoreUserId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppCampaignMaxAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    name?: true
    description?: true
    status?: true
    audienceType?: true
    totalRecipients?: true
    totalQueued?: true
    totalSent?: true
    totalDelivered?: true
    totalRead?: true
    totalFailed?: true
    scheduledAt?: true
    startedAt?: true
    finishedAt?: true
    createdByCoreUserId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppCampaignCountAggregateInputType = {
    id?: true
    workspaceId?: true
    channelId?: true
    name?: true
    description?: true
    status?: true
    audienceType?: true
    audienceConfig?: true
    template?: true
    totalRecipients?: true
    totalQueued?: true
    totalSent?: true
    totalDelivered?: true
    totalRead?: true
    totalFailed?: true
    scheduledAt?: true
    startedAt?: true
    finishedAt?: true
    createdByCoreUserId?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppCampaignAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppCampaign to aggregate.
     */
    where?: WhatsAppCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaigns to fetch.
     */
    orderBy?: WhatsAppCampaignOrderByWithRelationInput | WhatsAppCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppCampaigns
    **/
    _count?: true | WhatsAppCampaignCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WhatsAppCampaignAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WhatsAppCampaignSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppCampaignMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppCampaignMaxAggregateInputType
  }

  export type GetWhatsAppCampaignAggregateType<T extends WhatsAppCampaignAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppCampaign]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppCampaign[P]>
      : GetScalarType<T[P], AggregateWhatsAppCampaign[P]>
  }




  export type WhatsAppCampaignGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppCampaignWhereInput
    orderBy?: WhatsAppCampaignOrderByWithAggregationInput | WhatsAppCampaignOrderByWithAggregationInput[]
    by: WhatsAppCampaignScalarFieldEnum[] | WhatsAppCampaignScalarFieldEnum
    having?: WhatsAppCampaignScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppCampaignCountAggregateInputType | true
    _avg?: WhatsAppCampaignAvgAggregateInputType
    _sum?: WhatsAppCampaignSumAggregateInputType
    _min?: WhatsAppCampaignMinAggregateInputType
    _max?: WhatsAppCampaignMaxAggregateInputType
  }

  export type WhatsAppCampaignGroupByOutputType = {
    id: string
    workspaceId: string
    channelId: string | null
    name: string
    description: string | null
    status: $Enums.CampaignStatus
    audienceType: $Enums.CampaignAudienceType
    audienceConfig: JsonValue | null
    template: JsonValue | null
    totalRecipients: number
    totalQueued: number
    totalSent: number
    totalDelivered: number
    totalRead: number
    totalFailed: number
    scheduledAt: Date | null
    startedAt: Date | null
    finishedAt: Date | null
    createdByCoreUserId: string | null
    metadata: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppCampaignCountAggregateOutputType | null
    _avg: WhatsAppCampaignAvgAggregateOutputType | null
    _sum: WhatsAppCampaignSumAggregateOutputType | null
    _min: WhatsAppCampaignMinAggregateOutputType | null
    _max: WhatsAppCampaignMaxAggregateOutputType | null
  }

  type GetWhatsAppCampaignGroupByPayload<T extends WhatsAppCampaignGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppCampaignGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppCampaignGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppCampaignGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppCampaignGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppCampaignSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    audienceType?: boolean
    audienceConfig?: boolean
    template?: boolean
    totalRecipients?: boolean
    totalQueued?: boolean
    totalSent?: boolean
    totalDelivered?: boolean
    totalRead?: boolean
    totalFailed?: boolean
    scheduledAt?: boolean
    startedAt?: boolean
    finishedAt?: boolean
    createdByCoreUserId?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    channel?: boolean | WhatsAppCampaign$channelArgs<ExtArgs>
    recipients?: boolean | WhatsAppCampaign$recipientsArgs<ExtArgs>
    _count?: boolean | WhatsAppCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppCampaign"]>



  export type WhatsAppCampaignSelectScalar = {
    id?: boolean
    workspaceId?: boolean
    channelId?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    audienceType?: boolean
    audienceConfig?: boolean
    template?: boolean
    totalRecipients?: boolean
    totalQueued?: boolean
    totalSent?: boolean
    totalDelivered?: boolean
    totalRead?: boolean
    totalFailed?: boolean
    scheduledAt?: boolean
    startedAt?: boolean
    finishedAt?: boolean
    createdByCoreUserId?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppCampaignOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "workspaceId" | "channelId" | "name" | "description" | "status" | "audienceType" | "audienceConfig" | "template" | "totalRecipients" | "totalQueued" | "totalSent" | "totalDelivered" | "totalRead" | "totalFailed" | "scheduledAt" | "startedAt" | "finishedAt" | "createdByCoreUserId" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppCampaign"]>
  export type WhatsAppCampaignInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    workspace?: boolean | WhatsAppWorkspaceDefaultArgs<ExtArgs>
    channel?: boolean | WhatsAppCampaign$channelArgs<ExtArgs>
    recipients?: boolean | WhatsAppCampaign$recipientsArgs<ExtArgs>
    _count?: boolean | WhatsAppCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $WhatsAppCampaignPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppCampaign"
    objects: {
      workspace: Prisma.$WhatsAppWorkspacePayload<ExtArgs>
      channel: Prisma.$WhatsAppChannelPayload<ExtArgs> | null
      recipients: Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      workspaceId: string
      channelId: string | null
      name: string
      description: string | null
      status: $Enums.CampaignStatus
      audienceType: $Enums.CampaignAudienceType
      audienceConfig: Prisma.JsonValue | null
      template: Prisma.JsonValue | null
      totalRecipients: number
      totalQueued: number
      totalSent: number
      totalDelivered: number
      totalRead: number
      totalFailed: number
      scheduledAt: Date | null
      startedAt: Date | null
      finishedAt: Date | null
      createdByCoreUserId: string | null
      metadata: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppCampaign"]>
    composites: {}
  }

  type WhatsAppCampaignGetPayload<S extends boolean | null | undefined | WhatsAppCampaignDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppCampaignPayload, S>

  type WhatsAppCampaignCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppCampaignFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppCampaignCountAggregateInputType | true
    }

  export interface WhatsAppCampaignDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppCampaign'], meta: { name: 'WhatsAppCampaign' } }
    /**
     * Find zero or one WhatsAppCampaign that matches the filter.
     * @param {WhatsAppCampaignFindUniqueArgs} args - Arguments to find a WhatsAppCampaign
     * @example
     * // Get one WhatsAppCampaign
     * const whatsAppCampaign = await prisma.whatsAppCampaign.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppCampaignFindUniqueArgs>(args: SelectSubset<T, WhatsAppCampaignFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppCampaign that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppCampaignFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppCampaign
     * @example
     * // Get one WhatsAppCampaign
     * const whatsAppCampaign = await prisma.whatsAppCampaign.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppCampaignFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppCampaignFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppCampaign that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignFindFirstArgs} args - Arguments to find a WhatsAppCampaign
     * @example
     * // Get one WhatsAppCampaign
     * const whatsAppCampaign = await prisma.whatsAppCampaign.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppCampaignFindFirstArgs>(args?: SelectSubset<T, WhatsAppCampaignFindFirstArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppCampaign that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignFindFirstOrThrowArgs} args - Arguments to find a WhatsAppCampaign
     * @example
     * // Get one WhatsAppCampaign
     * const whatsAppCampaign = await prisma.whatsAppCampaign.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppCampaignFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppCampaignFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppCampaigns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppCampaigns
     * const whatsAppCampaigns = await prisma.whatsAppCampaign.findMany()
     * 
     * // Get first 10 WhatsAppCampaigns
     * const whatsAppCampaigns = await prisma.whatsAppCampaign.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppCampaignWithIdOnly = await prisma.whatsAppCampaign.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppCampaignFindManyArgs>(args?: SelectSubset<T, WhatsAppCampaignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppCampaign.
     * @param {WhatsAppCampaignCreateArgs} args - Arguments to create a WhatsAppCampaign.
     * @example
     * // Create one WhatsAppCampaign
     * const WhatsAppCampaign = await prisma.whatsAppCampaign.create({
     *   data: {
     *     // ... data to create a WhatsAppCampaign
     *   }
     * })
     * 
     */
    create<T extends WhatsAppCampaignCreateArgs>(args: SelectSubset<T, WhatsAppCampaignCreateArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppCampaigns.
     * @param {WhatsAppCampaignCreateManyArgs} args - Arguments to create many WhatsAppCampaigns.
     * @example
     * // Create many WhatsAppCampaigns
     * const whatsAppCampaign = await prisma.whatsAppCampaign.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppCampaignCreateManyArgs>(args?: SelectSubset<T, WhatsAppCampaignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppCampaign.
     * @param {WhatsAppCampaignDeleteArgs} args - Arguments to delete one WhatsAppCampaign.
     * @example
     * // Delete one WhatsAppCampaign
     * const WhatsAppCampaign = await prisma.whatsAppCampaign.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppCampaign
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppCampaignDeleteArgs>(args: SelectSubset<T, WhatsAppCampaignDeleteArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppCampaign.
     * @param {WhatsAppCampaignUpdateArgs} args - Arguments to update one WhatsAppCampaign.
     * @example
     * // Update one WhatsAppCampaign
     * const whatsAppCampaign = await prisma.whatsAppCampaign.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppCampaignUpdateArgs>(args: SelectSubset<T, WhatsAppCampaignUpdateArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppCampaigns.
     * @param {WhatsAppCampaignDeleteManyArgs} args - Arguments to filter WhatsAppCampaigns to delete.
     * @example
     * // Delete a few WhatsAppCampaigns
     * const { count } = await prisma.whatsAppCampaign.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppCampaignDeleteManyArgs>(args?: SelectSubset<T, WhatsAppCampaignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppCampaigns
     * const whatsAppCampaign = await prisma.whatsAppCampaign.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppCampaignUpdateManyArgs>(args: SelectSubset<T, WhatsAppCampaignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppCampaign.
     * @param {WhatsAppCampaignUpsertArgs} args - Arguments to update or create a WhatsAppCampaign.
     * @example
     * // Update or create a WhatsAppCampaign
     * const whatsAppCampaign = await prisma.whatsAppCampaign.upsert({
     *   create: {
     *     // ... data to create a WhatsAppCampaign
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppCampaign we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppCampaignUpsertArgs>(args: SelectSubset<T, WhatsAppCampaignUpsertArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppCampaigns that matches the filter.
     * @param {WhatsAppCampaignFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppCampaign = await prisma.whatsAppCampaign.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppCampaignFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppCampaign.
     * @param {WhatsAppCampaignAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppCampaign = await prisma.whatsAppCampaign.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppCampaignAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignCountArgs} args - Arguments to filter WhatsAppCampaigns to count.
     * @example
     * // Count the number of WhatsAppCampaigns
     * const count = await prisma.whatsAppCampaign.count({
     *   where: {
     *     // ... the filter for the WhatsAppCampaigns we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppCampaignCountArgs>(
      args?: Subset<T, WhatsAppCampaignCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppCampaignCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppCampaignAggregateArgs>(args: Subset<T, WhatsAppCampaignAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppCampaignAggregateType<T>>

    /**
     * Group by WhatsAppCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppCampaignGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppCampaignGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppCampaignGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppCampaignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppCampaignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppCampaign model
   */
  readonly fields: WhatsAppCampaignFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppCampaign.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppCampaignClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    workspace<T extends WhatsAppWorkspaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppWorkspaceDefaultArgs<ExtArgs>>): Prisma__WhatsAppWorkspaceClient<$Result.GetResult<Prisma.$WhatsAppWorkspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    channel<T extends WhatsAppCampaign$channelArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppCampaign$channelArgs<ExtArgs>>): Prisma__WhatsAppChannelClient<$Result.GetResult<Prisma.$WhatsAppChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    recipients<T extends WhatsAppCampaign$recipientsArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppCampaign$recipientsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppCampaign model
   */
  interface WhatsAppCampaignFieldRefs {
    readonly id: FieldRef<"WhatsAppCampaign", 'String'>
    readonly workspaceId: FieldRef<"WhatsAppCampaign", 'String'>
    readonly channelId: FieldRef<"WhatsAppCampaign", 'String'>
    readonly name: FieldRef<"WhatsAppCampaign", 'String'>
    readonly description: FieldRef<"WhatsAppCampaign", 'String'>
    readonly status: FieldRef<"WhatsAppCampaign", 'CampaignStatus'>
    readonly audienceType: FieldRef<"WhatsAppCampaign", 'CampaignAudienceType'>
    readonly audienceConfig: FieldRef<"WhatsAppCampaign", 'Json'>
    readonly template: FieldRef<"WhatsAppCampaign", 'Json'>
    readonly totalRecipients: FieldRef<"WhatsAppCampaign", 'Int'>
    readonly totalQueued: FieldRef<"WhatsAppCampaign", 'Int'>
    readonly totalSent: FieldRef<"WhatsAppCampaign", 'Int'>
    readonly totalDelivered: FieldRef<"WhatsAppCampaign", 'Int'>
    readonly totalRead: FieldRef<"WhatsAppCampaign", 'Int'>
    readonly totalFailed: FieldRef<"WhatsAppCampaign", 'Int'>
    readonly scheduledAt: FieldRef<"WhatsAppCampaign", 'DateTime'>
    readonly startedAt: FieldRef<"WhatsAppCampaign", 'DateTime'>
    readonly finishedAt: FieldRef<"WhatsAppCampaign", 'DateTime'>
    readonly createdByCoreUserId: FieldRef<"WhatsAppCampaign", 'String'>
    readonly metadata: FieldRef<"WhatsAppCampaign", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppCampaign", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppCampaign", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppCampaign findUnique
   */
  export type WhatsAppCampaignFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaign to fetch.
     */
    where: WhatsAppCampaignWhereUniqueInput
  }

  /**
   * WhatsAppCampaign findUniqueOrThrow
   */
  export type WhatsAppCampaignFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaign to fetch.
     */
    where: WhatsAppCampaignWhereUniqueInput
  }

  /**
   * WhatsAppCampaign findFirst
   */
  export type WhatsAppCampaignFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaign to fetch.
     */
    where?: WhatsAppCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaigns to fetch.
     */
    orderBy?: WhatsAppCampaignOrderByWithRelationInput | WhatsAppCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppCampaigns.
     */
    cursor?: WhatsAppCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppCampaigns.
     */
    distinct?: WhatsAppCampaignScalarFieldEnum | WhatsAppCampaignScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaign findFirstOrThrow
   */
  export type WhatsAppCampaignFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaign to fetch.
     */
    where?: WhatsAppCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaigns to fetch.
     */
    orderBy?: WhatsAppCampaignOrderByWithRelationInput | WhatsAppCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppCampaigns.
     */
    cursor?: WhatsAppCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppCampaigns.
     */
    distinct?: WhatsAppCampaignScalarFieldEnum | WhatsAppCampaignScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaign findMany
   */
  export type WhatsAppCampaignFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaigns to fetch.
     */
    where?: WhatsAppCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaigns to fetch.
     */
    orderBy?: WhatsAppCampaignOrderByWithRelationInput | WhatsAppCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppCampaigns.
     */
    cursor?: WhatsAppCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaigns.
     */
    skip?: number
    distinct?: WhatsAppCampaignScalarFieldEnum | WhatsAppCampaignScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaign create
   */
  export type WhatsAppCampaignCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppCampaign.
     */
    data: XOR<WhatsAppCampaignCreateInput, WhatsAppCampaignUncheckedCreateInput>
  }

  /**
   * WhatsAppCampaign createMany
   */
  export type WhatsAppCampaignCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppCampaigns.
     */
    data: WhatsAppCampaignCreateManyInput | WhatsAppCampaignCreateManyInput[]
  }

  /**
   * WhatsAppCampaign update
   */
  export type WhatsAppCampaignUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppCampaign.
     */
    data: XOR<WhatsAppCampaignUpdateInput, WhatsAppCampaignUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppCampaign to update.
     */
    where: WhatsAppCampaignWhereUniqueInput
  }

  /**
   * WhatsAppCampaign updateMany
   */
  export type WhatsAppCampaignUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppCampaigns.
     */
    data: XOR<WhatsAppCampaignUpdateManyMutationInput, WhatsAppCampaignUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppCampaigns to update
     */
    where?: WhatsAppCampaignWhereInput
    /**
     * Limit how many WhatsAppCampaigns to update.
     */
    limit?: number
  }

  /**
   * WhatsAppCampaign upsert
   */
  export type WhatsAppCampaignUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppCampaign to update in case it exists.
     */
    where: WhatsAppCampaignWhereUniqueInput
    /**
     * In case the WhatsAppCampaign found by the `where` argument doesn't exist, create a new WhatsAppCampaign with this data.
     */
    create: XOR<WhatsAppCampaignCreateInput, WhatsAppCampaignUncheckedCreateInput>
    /**
     * In case the WhatsAppCampaign was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppCampaignUpdateInput, WhatsAppCampaignUncheckedUpdateInput>
  }

  /**
   * WhatsAppCampaign delete
   */
  export type WhatsAppCampaignDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppCampaign to delete.
     */
    where: WhatsAppCampaignWhereUniqueInput
  }

  /**
   * WhatsAppCampaign deleteMany
   */
  export type WhatsAppCampaignDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppCampaigns to delete
     */
    where?: WhatsAppCampaignWhereInput
    /**
     * Limit how many WhatsAppCampaigns to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppCampaign findRaw
   */
  export type WhatsAppCampaignFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppCampaign aggregateRaw
   */
  export type WhatsAppCampaignAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppCampaign.channel
   */
  export type WhatsAppCampaign$channelArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppChannel
     */
    select?: WhatsAppChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppChannel
     */
    omit?: WhatsAppChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppChannelInclude<ExtArgs> | null
    where?: WhatsAppChannelWhereInput
  }

  /**
   * WhatsAppCampaign.recipients
   */
  export type WhatsAppCampaign$recipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    where?: WhatsAppCampaignRecipientWhereInput
    orderBy?: WhatsAppCampaignRecipientOrderByWithRelationInput | WhatsAppCampaignRecipientOrderByWithRelationInput[]
    cursor?: WhatsAppCampaignRecipientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WhatsAppCampaignRecipientScalarFieldEnum | WhatsAppCampaignRecipientScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaign without action
   */
  export type WhatsAppCampaignDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaign
     */
    select?: WhatsAppCampaignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaign
     */
    omit?: WhatsAppCampaignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignInclude<ExtArgs> | null
  }


  /**
   * Model WhatsAppCampaignRecipient
   */

  export type AggregateWhatsAppCampaignRecipient = {
    _count: WhatsAppCampaignRecipientCountAggregateOutputType | null
    _min: WhatsAppCampaignRecipientMinAggregateOutputType | null
    _max: WhatsAppCampaignRecipientMaxAggregateOutputType | null
  }

  export type WhatsAppCampaignRecipientMinAggregateOutputType = {
    id: string | null
    campaignId: string | null
    contactId: string | null
    phoneE164: string | null
    displayName: string | null
    status: $Enums.CampaignRecipientStatus | null
    providerMessageId: string | null
    lastAttemptAt: Date | null
    deliveredAt: Date | null
    readAt: Date | null
    failureReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppCampaignRecipientMaxAggregateOutputType = {
    id: string | null
    campaignId: string | null
    contactId: string | null
    phoneE164: string | null
    displayName: string | null
    status: $Enums.CampaignRecipientStatus | null
    providerMessageId: string | null
    lastAttemptAt: Date | null
    deliveredAt: Date | null
    readAt: Date | null
    failureReason: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WhatsAppCampaignRecipientCountAggregateOutputType = {
    id: number
    campaignId: number
    contactId: number
    phoneE164: number
    displayName: number
    status: number
    providerMessageId: number
    lastAttemptAt: number
    deliveredAt: number
    readAt: number
    failureReason: number
    metadata: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WhatsAppCampaignRecipientMinAggregateInputType = {
    id?: true
    campaignId?: true
    contactId?: true
    phoneE164?: true
    displayName?: true
    status?: true
    providerMessageId?: true
    lastAttemptAt?: true
    deliveredAt?: true
    readAt?: true
    failureReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppCampaignRecipientMaxAggregateInputType = {
    id?: true
    campaignId?: true
    contactId?: true
    phoneE164?: true
    displayName?: true
    status?: true
    providerMessageId?: true
    lastAttemptAt?: true
    deliveredAt?: true
    readAt?: true
    failureReason?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WhatsAppCampaignRecipientCountAggregateInputType = {
    id?: true
    campaignId?: true
    contactId?: true
    phoneE164?: true
    displayName?: true
    status?: true
    providerMessageId?: true
    lastAttemptAt?: true
    deliveredAt?: true
    readAt?: true
    failureReason?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WhatsAppCampaignRecipientAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppCampaignRecipient to aggregate.
     */
    where?: WhatsAppCampaignRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaignRecipients to fetch.
     */
    orderBy?: WhatsAppCampaignRecipientOrderByWithRelationInput | WhatsAppCampaignRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WhatsAppCampaignRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaignRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaignRecipients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WhatsAppCampaignRecipients
    **/
    _count?: true | WhatsAppCampaignRecipientCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WhatsAppCampaignRecipientMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WhatsAppCampaignRecipientMaxAggregateInputType
  }

  export type GetWhatsAppCampaignRecipientAggregateType<T extends WhatsAppCampaignRecipientAggregateArgs> = {
        [P in keyof T & keyof AggregateWhatsAppCampaignRecipient]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWhatsAppCampaignRecipient[P]>
      : GetScalarType<T[P], AggregateWhatsAppCampaignRecipient[P]>
  }




  export type WhatsAppCampaignRecipientGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WhatsAppCampaignRecipientWhereInput
    orderBy?: WhatsAppCampaignRecipientOrderByWithAggregationInput | WhatsAppCampaignRecipientOrderByWithAggregationInput[]
    by: WhatsAppCampaignRecipientScalarFieldEnum[] | WhatsAppCampaignRecipientScalarFieldEnum
    having?: WhatsAppCampaignRecipientScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WhatsAppCampaignRecipientCountAggregateInputType | true
    _min?: WhatsAppCampaignRecipientMinAggregateInputType
    _max?: WhatsAppCampaignRecipientMaxAggregateInputType
  }

  export type WhatsAppCampaignRecipientGroupByOutputType = {
    id: string
    campaignId: string
    contactId: string | null
    phoneE164: string
    displayName: string | null
    status: $Enums.CampaignRecipientStatus
    providerMessageId: string | null
    lastAttemptAt: Date | null
    deliveredAt: Date | null
    readAt: Date | null
    failureReason: string | null
    metadata: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: WhatsAppCampaignRecipientCountAggregateOutputType | null
    _min: WhatsAppCampaignRecipientMinAggregateOutputType | null
    _max: WhatsAppCampaignRecipientMaxAggregateOutputType | null
  }

  type GetWhatsAppCampaignRecipientGroupByPayload<T extends WhatsAppCampaignRecipientGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WhatsAppCampaignRecipientGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WhatsAppCampaignRecipientGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WhatsAppCampaignRecipientGroupByOutputType[P]>
            : GetScalarType<T[P], WhatsAppCampaignRecipientGroupByOutputType[P]>
        }
      >
    >


  export type WhatsAppCampaignRecipientSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    contactId?: boolean
    phoneE164?: boolean
    displayName?: boolean
    status?: boolean
    providerMessageId?: boolean
    lastAttemptAt?: boolean
    deliveredAt?: boolean
    readAt?: boolean
    failureReason?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    campaign?: boolean | WhatsAppCampaignDefaultArgs<ExtArgs>
    contact?: boolean | WhatsAppCampaignRecipient$contactArgs<ExtArgs>
  }, ExtArgs["result"]["whatsAppCampaignRecipient"]>



  export type WhatsAppCampaignRecipientSelectScalar = {
    id?: boolean
    campaignId?: boolean
    contactId?: boolean
    phoneE164?: boolean
    displayName?: boolean
    status?: boolean
    providerMessageId?: boolean
    lastAttemptAt?: boolean
    deliveredAt?: boolean
    readAt?: boolean
    failureReason?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WhatsAppCampaignRecipientOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "campaignId" | "contactId" | "phoneE164" | "displayName" | "status" | "providerMessageId" | "lastAttemptAt" | "deliveredAt" | "readAt" | "failureReason" | "metadata" | "createdAt" | "updatedAt", ExtArgs["result"]["whatsAppCampaignRecipient"]>
  export type WhatsAppCampaignRecipientInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | WhatsAppCampaignDefaultArgs<ExtArgs>
    contact?: boolean | WhatsAppCampaignRecipient$contactArgs<ExtArgs>
  }

  export type $WhatsAppCampaignRecipientPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WhatsAppCampaignRecipient"
    objects: {
      campaign: Prisma.$WhatsAppCampaignPayload<ExtArgs>
      contact: Prisma.$WhatsAppContactPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      campaignId: string
      contactId: string | null
      phoneE164: string
      displayName: string | null
      status: $Enums.CampaignRecipientStatus
      providerMessageId: string | null
      lastAttemptAt: Date | null
      deliveredAt: Date | null
      readAt: Date | null
      failureReason: string | null
      metadata: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["whatsAppCampaignRecipient"]>
    composites: {}
  }

  type WhatsAppCampaignRecipientGetPayload<S extends boolean | null | undefined | WhatsAppCampaignRecipientDefaultArgs> = $Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload, S>

  type WhatsAppCampaignRecipientCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WhatsAppCampaignRecipientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WhatsAppCampaignRecipientCountAggregateInputType | true
    }

  export interface WhatsAppCampaignRecipientDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WhatsAppCampaignRecipient'], meta: { name: 'WhatsAppCampaignRecipient' } }
    /**
     * Find zero or one WhatsAppCampaignRecipient that matches the filter.
     * @param {WhatsAppCampaignRecipientFindUniqueArgs} args - Arguments to find a WhatsAppCampaignRecipient
     * @example
     * // Get one WhatsAppCampaignRecipient
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WhatsAppCampaignRecipientFindUniqueArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientFindUniqueArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WhatsAppCampaignRecipient that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WhatsAppCampaignRecipientFindUniqueOrThrowArgs} args - Arguments to find a WhatsAppCampaignRecipient
     * @example
     * // Get one WhatsAppCampaignRecipient
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WhatsAppCampaignRecipientFindUniqueOrThrowArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppCampaignRecipient that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientFindFirstArgs} args - Arguments to find a WhatsAppCampaignRecipient
     * @example
     * // Get one WhatsAppCampaignRecipient
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WhatsAppCampaignRecipientFindFirstArgs>(args?: SelectSubset<T, WhatsAppCampaignRecipientFindFirstArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WhatsAppCampaignRecipient that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientFindFirstOrThrowArgs} args - Arguments to find a WhatsAppCampaignRecipient
     * @example
     * // Get one WhatsAppCampaignRecipient
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WhatsAppCampaignRecipientFindFirstOrThrowArgs>(args?: SelectSubset<T, WhatsAppCampaignRecipientFindFirstOrThrowArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppCampaignRecipients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WhatsAppCampaignRecipients
     * const whatsAppCampaignRecipients = await prisma.whatsAppCampaignRecipient.findMany()
     * 
     * // Get first 10 WhatsAppCampaignRecipients
     * const whatsAppCampaignRecipients = await prisma.whatsAppCampaignRecipient.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const whatsAppCampaignRecipientWithIdOnly = await prisma.whatsAppCampaignRecipient.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WhatsAppCampaignRecipientFindManyArgs>(args?: SelectSubset<T, WhatsAppCampaignRecipientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WhatsAppCampaignRecipient.
     * @param {WhatsAppCampaignRecipientCreateArgs} args - Arguments to create a WhatsAppCampaignRecipient.
     * @example
     * // Create one WhatsAppCampaignRecipient
     * const WhatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.create({
     *   data: {
     *     // ... data to create a WhatsAppCampaignRecipient
     *   }
     * })
     * 
     */
    create<T extends WhatsAppCampaignRecipientCreateArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientCreateArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WhatsAppCampaignRecipients.
     * @param {WhatsAppCampaignRecipientCreateManyArgs} args - Arguments to create many WhatsAppCampaignRecipients.
     * @example
     * // Create many WhatsAppCampaignRecipients
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WhatsAppCampaignRecipientCreateManyArgs>(args?: SelectSubset<T, WhatsAppCampaignRecipientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a WhatsAppCampaignRecipient.
     * @param {WhatsAppCampaignRecipientDeleteArgs} args - Arguments to delete one WhatsAppCampaignRecipient.
     * @example
     * // Delete one WhatsAppCampaignRecipient
     * const WhatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.delete({
     *   where: {
     *     // ... filter to delete one WhatsAppCampaignRecipient
     *   }
     * })
     * 
     */
    delete<T extends WhatsAppCampaignRecipientDeleteArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientDeleteArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WhatsAppCampaignRecipient.
     * @param {WhatsAppCampaignRecipientUpdateArgs} args - Arguments to update one WhatsAppCampaignRecipient.
     * @example
     * // Update one WhatsAppCampaignRecipient
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WhatsAppCampaignRecipientUpdateArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientUpdateArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WhatsAppCampaignRecipients.
     * @param {WhatsAppCampaignRecipientDeleteManyArgs} args - Arguments to filter WhatsAppCampaignRecipients to delete.
     * @example
     * // Delete a few WhatsAppCampaignRecipients
     * const { count } = await prisma.whatsAppCampaignRecipient.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WhatsAppCampaignRecipientDeleteManyArgs>(args?: SelectSubset<T, WhatsAppCampaignRecipientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WhatsAppCampaignRecipients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WhatsAppCampaignRecipients
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WhatsAppCampaignRecipientUpdateManyArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WhatsAppCampaignRecipient.
     * @param {WhatsAppCampaignRecipientUpsertArgs} args - Arguments to update or create a WhatsAppCampaignRecipient.
     * @example
     * // Update or create a WhatsAppCampaignRecipient
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.upsert({
     *   create: {
     *     // ... data to create a WhatsAppCampaignRecipient
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WhatsAppCampaignRecipient we want to update
     *   }
     * })
     */
    upsert<T extends WhatsAppCampaignRecipientUpsertArgs>(args: SelectSubset<T, WhatsAppCampaignRecipientUpsertArgs<ExtArgs>>): Prisma__WhatsAppCampaignRecipientClient<$Result.GetResult<Prisma.$WhatsAppCampaignRecipientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WhatsAppCampaignRecipients that matches the filter.
     * @param {WhatsAppCampaignRecipientFindRawArgs} args - Select which filters you would like to apply.
     * @example
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.findRaw({
     *   filter: { age: { $gt: 25 } }
     * })
     */
    findRaw(args?: WhatsAppCampaignRecipientFindRawArgs): Prisma.PrismaPromise<JsonObject>

    /**
     * Perform aggregation operations on a WhatsAppCampaignRecipient.
     * @param {WhatsAppCampaignRecipientAggregateRawArgs} args - Select which aggregations you would like to apply.
     * @example
     * const whatsAppCampaignRecipient = await prisma.whatsAppCampaignRecipient.aggregateRaw({
     *   pipeline: [
     *     { $match: { status: "registered" } },
     *     { $group: { _id: "$country", total: { $sum: 1 } } }
     *   ]
     * })
     */
    aggregateRaw(args?: WhatsAppCampaignRecipientAggregateRawArgs): Prisma.PrismaPromise<JsonObject>


    /**
     * Count the number of WhatsAppCampaignRecipients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientCountArgs} args - Arguments to filter WhatsAppCampaignRecipients to count.
     * @example
     * // Count the number of WhatsAppCampaignRecipients
     * const count = await prisma.whatsAppCampaignRecipient.count({
     *   where: {
     *     // ... the filter for the WhatsAppCampaignRecipients we want to count
     *   }
     * })
    **/
    count<T extends WhatsAppCampaignRecipientCountArgs>(
      args?: Subset<T, WhatsAppCampaignRecipientCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WhatsAppCampaignRecipientCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WhatsAppCampaignRecipient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WhatsAppCampaignRecipientAggregateArgs>(args: Subset<T, WhatsAppCampaignRecipientAggregateArgs>): Prisma.PrismaPromise<GetWhatsAppCampaignRecipientAggregateType<T>>

    /**
     * Group by WhatsAppCampaignRecipient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WhatsAppCampaignRecipientGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WhatsAppCampaignRecipientGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WhatsAppCampaignRecipientGroupByArgs['orderBy'] }
        : { orderBy?: WhatsAppCampaignRecipientGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WhatsAppCampaignRecipientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWhatsAppCampaignRecipientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WhatsAppCampaignRecipient model
   */
  readonly fields: WhatsAppCampaignRecipientFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WhatsAppCampaignRecipient.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WhatsAppCampaignRecipientClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    campaign<T extends WhatsAppCampaignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppCampaignDefaultArgs<ExtArgs>>): Prisma__WhatsAppCampaignClient<$Result.GetResult<Prisma.$WhatsAppCampaignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contact<T extends WhatsAppCampaignRecipient$contactArgs<ExtArgs> = {}>(args?: Subset<T, WhatsAppCampaignRecipient$contactArgs<ExtArgs>>): Prisma__WhatsAppContactClient<$Result.GetResult<Prisma.$WhatsAppContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WhatsAppCampaignRecipient model
   */
  interface WhatsAppCampaignRecipientFieldRefs {
    readonly id: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly campaignId: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly contactId: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly phoneE164: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly displayName: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly status: FieldRef<"WhatsAppCampaignRecipient", 'CampaignRecipientStatus'>
    readonly providerMessageId: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly lastAttemptAt: FieldRef<"WhatsAppCampaignRecipient", 'DateTime'>
    readonly deliveredAt: FieldRef<"WhatsAppCampaignRecipient", 'DateTime'>
    readonly readAt: FieldRef<"WhatsAppCampaignRecipient", 'DateTime'>
    readonly failureReason: FieldRef<"WhatsAppCampaignRecipient", 'String'>
    readonly metadata: FieldRef<"WhatsAppCampaignRecipient", 'Json'>
    readonly createdAt: FieldRef<"WhatsAppCampaignRecipient", 'DateTime'>
    readonly updatedAt: FieldRef<"WhatsAppCampaignRecipient", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WhatsAppCampaignRecipient findUnique
   */
  export type WhatsAppCampaignRecipientFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaignRecipient to fetch.
     */
    where: WhatsAppCampaignRecipientWhereUniqueInput
  }

  /**
   * WhatsAppCampaignRecipient findUniqueOrThrow
   */
  export type WhatsAppCampaignRecipientFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaignRecipient to fetch.
     */
    where: WhatsAppCampaignRecipientWhereUniqueInput
  }

  /**
   * WhatsAppCampaignRecipient findFirst
   */
  export type WhatsAppCampaignRecipientFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaignRecipient to fetch.
     */
    where?: WhatsAppCampaignRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaignRecipients to fetch.
     */
    orderBy?: WhatsAppCampaignRecipientOrderByWithRelationInput | WhatsAppCampaignRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppCampaignRecipients.
     */
    cursor?: WhatsAppCampaignRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaignRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaignRecipients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppCampaignRecipients.
     */
    distinct?: WhatsAppCampaignRecipientScalarFieldEnum | WhatsAppCampaignRecipientScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaignRecipient findFirstOrThrow
   */
  export type WhatsAppCampaignRecipientFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaignRecipient to fetch.
     */
    where?: WhatsAppCampaignRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaignRecipients to fetch.
     */
    orderBy?: WhatsAppCampaignRecipientOrderByWithRelationInput | WhatsAppCampaignRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WhatsAppCampaignRecipients.
     */
    cursor?: WhatsAppCampaignRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaignRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaignRecipients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WhatsAppCampaignRecipients.
     */
    distinct?: WhatsAppCampaignRecipientScalarFieldEnum | WhatsAppCampaignRecipientScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaignRecipient findMany
   */
  export type WhatsAppCampaignRecipientFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * Filter, which WhatsAppCampaignRecipients to fetch.
     */
    where?: WhatsAppCampaignRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WhatsAppCampaignRecipients to fetch.
     */
    orderBy?: WhatsAppCampaignRecipientOrderByWithRelationInput | WhatsAppCampaignRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WhatsAppCampaignRecipients.
     */
    cursor?: WhatsAppCampaignRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WhatsAppCampaignRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WhatsAppCampaignRecipients.
     */
    skip?: number
    distinct?: WhatsAppCampaignRecipientScalarFieldEnum | WhatsAppCampaignRecipientScalarFieldEnum[]
  }

  /**
   * WhatsAppCampaignRecipient create
   */
  export type WhatsAppCampaignRecipientCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * The data needed to create a WhatsAppCampaignRecipient.
     */
    data: XOR<WhatsAppCampaignRecipientCreateInput, WhatsAppCampaignRecipientUncheckedCreateInput>
  }

  /**
   * WhatsAppCampaignRecipient createMany
   */
  export type WhatsAppCampaignRecipientCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WhatsAppCampaignRecipients.
     */
    data: WhatsAppCampaignRecipientCreateManyInput | WhatsAppCampaignRecipientCreateManyInput[]
  }

  /**
   * WhatsAppCampaignRecipient update
   */
  export type WhatsAppCampaignRecipientUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * The data needed to update a WhatsAppCampaignRecipient.
     */
    data: XOR<WhatsAppCampaignRecipientUpdateInput, WhatsAppCampaignRecipientUncheckedUpdateInput>
    /**
     * Choose, which WhatsAppCampaignRecipient to update.
     */
    where: WhatsAppCampaignRecipientWhereUniqueInput
  }

  /**
   * WhatsAppCampaignRecipient updateMany
   */
  export type WhatsAppCampaignRecipientUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WhatsAppCampaignRecipients.
     */
    data: XOR<WhatsAppCampaignRecipientUpdateManyMutationInput, WhatsAppCampaignRecipientUncheckedUpdateManyInput>
    /**
     * Filter which WhatsAppCampaignRecipients to update
     */
    where?: WhatsAppCampaignRecipientWhereInput
    /**
     * Limit how many WhatsAppCampaignRecipients to update.
     */
    limit?: number
  }

  /**
   * WhatsAppCampaignRecipient upsert
   */
  export type WhatsAppCampaignRecipientUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * The filter to search for the WhatsAppCampaignRecipient to update in case it exists.
     */
    where: WhatsAppCampaignRecipientWhereUniqueInput
    /**
     * In case the WhatsAppCampaignRecipient found by the `where` argument doesn't exist, create a new WhatsAppCampaignRecipient with this data.
     */
    create: XOR<WhatsAppCampaignRecipientCreateInput, WhatsAppCampaignRecipientUncheckedCreateInput>
    /**
     * In case the WhatsAppCampaignRecipient was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WhatsAppCampaignRecipientUpdateInput, WhatsAppCampaignRecipientUncheckedUpdateInput>
  }

  /**
   * WhatsAppCampaignRecipient delete
   */
  export type WhatsAppCampaignRecipientDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
    /**
     * Filter which WhatsAppCampaignRecipient to delete.
     */
    where: WhatsAppCampaignRecipientWhereUniqueInput
  }

  /**
   * WhatsAppCampaignRecipient deleteMany
   */
  export type WhatsAppCampaignRecipientDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WhatsAppCampaignRecipients to delete
     */
    where?: WhatsAppCampaignRecipientWhereInput
    /**
     * Limit how many WhatsAppCampaignRecipients to delete.
     */
    limit?: number
  }

  /**
   * WhatsAppCampaignRecipient findRaw
   */
  export type WhatsAppCampaignRecipientFindRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The query predicate filter. If unspecified, then all documents in the collection will match the predicate. ${@link https://docs.mongodb.com/manual/reference/operator/query MongoDB Docs}.
     */
    filter?: InputJsonValue
    /**
     * Additional options to pass to the `find` command ${@link https://docs.mongodb.com/manual/reference/command/find/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppCampaignRecipient aggregateRaw
   */
  export type WhatsAppCampaignRecipientAggregateRawArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * An array of aggregation stages to process and transform the document stream via the aggregation pipeline. ${@link https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline MongoDB Docs}.
     */
    pipeline?: InputJsonValue[]
    /**
     * Additional options to pass to the `aggregate` command ${@link https://docs.mongodb.com/manual/reference/command/aggregate/#command-fields MongoDB Docs}.
     */
    options?: InputJsonValue
  }

  /**
   * WhatsAppCampaignRecipient.contact
   */
  export type WhatsAppCampaignRecipient$contactArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppContact
     */
    select?: WhatsAppContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppContact
     */
    omit?: WhatsAppContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppContactInclude<ExtArgs> | null
    where?: WhatsAppContactWhereInput
  }

  /**
   * WhatsAppCampaignRecipient without action
   */
  export type WhatsAppCampaignRecipientDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WhatsAppCampaignRecipient
     */
    select?: WhatsAppCampaignRecipientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WhatsAppCampaignRecipient
     */
    omit?: WhatsAppCampaignRecipientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WhatsAppCampaignRecipientInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const WhatsAppWorkspaceScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    coreOwnerUserId: 'coreOwnerUserId',
    timezone: 'timezone',
    status: 'status',
    settings: 'settings',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppWorkspaceScalarFieldEnum = (typeof WhatsAppWorkspaceScalarFieldEnum)[keyof typeof WhatsAppWorkspaceScalarFieldEnum]


  export const WhatsAppChannelScalarFieldEnum: {
    id: 'id',
    workspaceId: 'workspaceId',
    name: 'name',
    provider: 'provider',
    status: 'status',
    phoneNumber: 'phoneNumber',
    phoneNumberLabel: 'phoneNumberLabel',
    instanceKey: 'instanceKey',
    externalInstanceId: 'externalInstanceId',
    qrCode: 'qrCode',
    webhookUrl: 'webhookUrl',
    lastConnectedAt: 'lastConnectedAt',
    lastDisconnectedAt: 'lastDisconnectedAt',
    lastHeartbeatAt: 'lastHeartbeatAt',
    metadata: 'metadata',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppChannelScalarFieldEnum = (typeof WhatsAppChannelScalarFieldEnum)[keyof typeof WhatsAppChannelScalarFieldEnum]


  export const WhatsAppContactScalarFieldEnum: {
    id: 'id',
    workspaceId: 'workspaceId',
    displayName: 'displayName',
    firstName: 'firstName',
    lastName: 'lastName',
    phoneE164: 'phoneE164',
    email: 'email',
    avatarUrl: 'avatarUrl',
    tags: 'tags',
    notes: 'notes',
    coreUserId: 'coreUserId',
    coreCrmContactPipelineId: 'coreCrmContactPipelineId',
    metadata: 'metadata',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppContactScalarFieldEnum = (typeof WhatsAppContactScalarFieldEnum)[keyof typeof WhatsAppContactScalarFieldEnum]


  export const WhatsAppConversationScalarFieldEnum: {
    id: 'id',
    workspaceId: 'workspaceId',
    channelId: 'channelId',
    contactId: 'contactId',
    externalThreadId: 'externalThreadId',
    subject: 'subject',
    status: 'status',
    priority: 'priority',
    assigneeCoreUserId: 'assigneeCoreUserId',
    ownerCoreUserId: 'ownerCoreUserId',
    coreCrmContactPipelineId: 'coreCrmContactPipelineId',
    lastMessageAt: 'lastMessageAt',
    lastInboundAt: 'lastInboundAt',
    lastOutboundAt: 'lastOutboundAt',
    unreadCount: 'unreadCount',
    tags: 'tags',
    metadata: 'metadata',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppConversationScalarFieldEnum = (typeof WhatsAppConversationScalarFieldEnum)[keyof typeof WhatsAppConversationScalarFieldEnum]


  export const WhatsAppMessageScalarFieldEnum: {
    id: 'id',
    workspaceId: 'workspaceId',
    channelId: 'channelId',
    conversationId: 'conversationId',
    contactId: 'contactId',
    providerMessageId: 'providerMessageId',
    providerCorrelationId: 'providerCorrelationId',
    direction: 'direction',
    kind: 'kind',
    status: 'status',
    body: 'body',
    caption: 'caption',
    mediaUrl: 'mediaUrl',
    mimeType: 'mimeType',
    fileName: 'fileName',
    mediaSizeBytes: 'mediaSizeBytes',
    quotedMessageId: 'quotedMessageId',
    sentByCoreUserId: 'sentByCoreUserId',
    sentByAgentId: 'sentByAgentId',
    automationRunId: 'automationRunId',
    deliveredAt: 'deliveredAt',
    readAt: 'readAt',
    failedAt: 'failedAt',
    failureReason: 'failureReason',
    metadata: 'metadata',
    rawPayload: 'rawPayload',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppMessageScalarFieldEnum = (typeof WhatsAppMessageScalarFieldEnum)[keyof typeof WhatsAppMessageScalarFieldEnum]


  export const WhatsAppMessageEventScalarFieldEnum: {
    id: 'id',
    messageId: 'messageId',
    type: 'type',
    providerStatus: 'providerStatus',
    payload: 'payload',
    createdAt: 'createdAt'
  };

  export type WhatsAppMessageEventScalarFieldEnum = (typeof WhatsAppMessageEventScalarFieldEnum)[keyof typeof WhatsAppMessageEventScalarFieldEnum]


  export const WhatsAppWebhookEventScalarFieldEnum: {
    id: 'id',
    workspaceId: 'workspaceId',
    channelId: 'channelId',
    provider: 'provider',
    eventType: 'eventType',
    externalEventId: 'externalEventId',
    status: 'status',
    payload: 'payload',
    errorMessage: 'errorMessage',
    receivedAt: 'receivedAt',
    processedAt: 'processedAt'
  };

  export type WhatsAppWebhookEventScalarFieldEnum = (typeof WhatsAppWebhookEventScalarFieldEnum)[keyof typeof WhatsAppWebhookEventScalarFieldEnum]


  export const WhatsAppCampaignScalarFieldEnum: {
    id: 'id',
    workspaceId: 'workspaceId',
    channelId: 'channelId',
    name: 'name',
    description: 'description',
    status: 'status',
    audienceType: 'audienceType',
    audienceConfig: 'audienceConfig',
    template: 'template',
    totalRecipients: 'totalRecipients',
    totalQueued: 'totalQueued',
    totalSent: 'totalSent',
    totalDelivered: 'totalDelivered',
    totalRead: 'totalRead',
    totalFailed: 'totalFailed',
    scheduledAt: 'scheduledAt',
    startedAt: 'startedAt',
    finishedAt: 'finishedAt',
    createdByCoreUserId: 'createdByCoreUserId',
    metadata: 'metadata',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppCampaignScalarFieldEnum = (typeof WhatsAppCampaignScalarFieldEnum)[keyof typeof WhatsAppCampaignScalarFieldEnum]


  export const WhatsAppCampaignRecipientScalarFieldEnum: {
    id: 'id',
    campaignId: 'campaignId',
    contactId: 'contactId',
    phoneE164: 'phoneE164',
    displayName: 'displayName',
    status: 'status',
    providerMessageId: 'providerMessageId',
    lastAttemptAt: 'lastAttemptAt',
    deliveredAt: 'deliveredAt',
    readAt: 'readAt',
    failureReason: 'failureReason',
    metadata: 'metadata',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WhatsAppCampaignRecipientScalarFieldEnum = (typeof WhatsAppCampaignRecipientScalarFieldEnum)[keyof typeof WhatsAppCampaignRecipientScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'WorkspaceStatus'
   */
  export type EnumWorkspaceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WorkspaceStatus'>
    


  /**
   * Reference to a field of type 'WorkspaceStatus[]'
   */
  export type ListEnumWorkspaceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WorkspaceStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'WhatsAppProvider'
   */
  export type EnumWhatsAppProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WhatsAppProvider'>
    


  /**
   * Reference to a field of type 'WhatsAppProvider[]'
   */
  export type ListEnumWhatsAppProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WhatsAppProvider[]'>
    


  /**
   * Reference to a field of type 'ChannelStatus'
   */
  export type EnumChannelStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChannelStatus'>
    


  /**
   * Reference to a field of type 'ChannelStatus[]'
   */
  export type ListEnumChannelStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChannelStatus[]'>
    


  /**
   * Reference to a field of type 'ConversationStatus'
   */
  export type EnumConversationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ConversationStatus'>
    


  /**
   * Reference to a field of type 'ConversationStatus[]'
   */
  export type ListEnumConversationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ConversationStatus[]'>
    


  /**
   * Reference to a field of type 'ConversationPriority'
   */
  export type EnumConversationPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ConversationPriority'>
    


  /**
   * Reference to a field of type 'ConversationPriority[]'
   */
  export type ListEnumConversationPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ConversationPriority[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'MessageDirection'
   */
  export type EnumMessageDirectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageDirection'>
    


  /**
   * Reference to a field of type 'MessageDirection[]'
   */
  export type ListEnumMessageDirectionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageDirection[]'>
    


  /**
   * Reference to a field of type 'MessageKind'
   */
  export type EnumMessageKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageKind'>
    


  /**
   * Reference to a field of type 'MessageKind[]'
   */
  export type ListEnumMessageKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageKind[]'>
    


  /**
   * Reference to a field of type 'MessageStatus'
   */
  export type EnumMessageStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageStatus'>
    


  /**
   * Reference to a field of type 'MessageStatus[]'
   */
  export type ListEnumMessageStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageStatus[]'>
    


  /**
   * Reference to a field of type 'MessageEventType'
   */
  export type EnumMessageEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageEventType'>
    


  /**
   * Reference to a field of type 'MessageEventType[]'
   */
  export type ListEnumMessageEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MessageEventType[]'>
    


  /**
   * Reference to a field of type 'WebhookEventStatus'
   */
  export type EnumWebhookEventStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookEventStatus'>
    


  /**
   * Reference to a field of type 'WebhookEventStatus[]'
   */
  export type ListEnumWebhookEventStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookEventStatus[]'>
    


  /**
   * Reference to a field of type 'CampaignStatus'
   */
  export type EnumCampaignStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignStatus'>
    


  /**
   * Reference to a field of type 'CampaignStatus[]'
   */
  export type ListEnumCampaignStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignStatus[]'>
    


  /**
   * Reference to a field of type 'CampaignAudienceType'
   */
  export type EnumCampaignAudienceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignAudienceType'>
    


  /**
   * Reference to a field of type 'CampaignAudienceType[]'
   */
  export type ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignAudienceType[]'>
    


  /**
   * Reference to a field of type 'CampaignRecipientStatus'
   */
  export type EnumCampaignRecipientStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignRecipientStatus'>
    


  /**
   * Reference to a field of type 'CampaignRecipientStatus[]'
   */
  export type ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CampaignRecipientStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type WhatsAppWorkspaceWhereInput = {
    AND?: WhatsAppWorkspaceWhereInput | WhatsAppWorkspaceWhereInput[]
    OR?: WhatsAppWorkspaceWhereInput[]
    NOT?: WhatsAppWorkspaceWhereInput | WhatsAppWorkspaceWhereInput[]
    id?: StringFilter<"WhatsAppWorkspace"> | string
    name?: StringFilter<"WhatsAppWorkspace"> | string
    slug?: StringNullableFilter<"WhatsAppWorkspace"> | string | null
    coreOwnerUserId?: StringNullableFilter<"WhatsAppWorkspace"> | string | null
    timezone?: StringFilter<"WhatsAppWorkspace"> | string
    status?: EnumWorkspaceStatusFilter<"WhatsAppWorkspace"> | $Enums.WorkspaceStatus
    settings?: JsonNullableFilter<"WhatsAppWorkspace">
    createdAt?: DateTimeFilter<"WhatsAppWorkspace"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppWorkspace"> | Date | string
    channels?: WhatsAppChannelListRelationFilter
    campaigns?: WhatsAppCampaignListRelationFilter
    contacts?: WhatsAppContactListRelationFilter
    conversations?: WhatsAppConversationListRelationFilter
    messages?: WhatsAppMessageListRelationFilter
    webhooks?: WhatsAppWebhookEventListRelationFilter
  }

  export type WhatsAppWorkspaceOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    coreOwnerUserId?: SortOrder
    timezone?: SortOrder
    status?: SortOrder
    settings?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    channels?: WhatsAppChannelOrderByRelationAggregateInput
    campaigns?: WhatsAppCampaignOrderByRelationAggregateInput
    contacts?: WhatsAppContactOrderByRelationAggregateInput
    conversations?: WhatsAppConversationOrderByRelationAggregateInput
    messages?: WhatsAppMessageOrderByRelationAggregateInput
    webhooks?: WhatsAppWebhookEventOrderByRelationAggregateInput
  }

  export type WhatsAppWorkspaceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: WhatsAppWorkspaceWhereInput | WhatsAppWorkspaceWhereInput[]
    OR?: WhatsAppWorkspaceWhereInput[]
    NOT?: WhatsAppWorkspaceWhereInput | WhatsAppWorkspaceWhereInput[]
    name?: StringFilter<"WhatsAppWorkspace"> | string
    coreOwnerUserId?: StringNullableFilter<"WhatsAppWorkspace"> | string | null
    timezone?: StringFilter<"WhatsAppWorkspace"> | string
    status?: EnumWorkspaceStatusFilter<"WhatsAppWorkspace"> | $Enums.WorkspaceStatus
    settings?: JsonNullableFilter<"WhatsAppWorkspace">
    createdAt?: DateTimeFilter<"WhatsAppWorkspace"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppWorkspace"> | Date | string
    channels?: WhatsAppChannelListRelationFilter
    campaigns?: WhatsAppCampaignListRelationFilter
    contacts?: WhatsAppContactListRelationFilter
    conversations?: WhatsAppConversationListRelationFilter
    messages?: WhatsAppMessageListRelationFilter
    webhooks?: WhatsAppWebhookEventListRelationFilter
  }, "id" | "slug">

  export type WhatsAppWorkspaceOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    coreOwnerUserId?: SortOrder
    timezone?: SortOrder
    status?: SortOrder
    settings?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppWorkspaceCountOrderByAggregateInput
    _max?: WhatsAppWorkspaceMaxOrderByAggregateInput
    _min?: WhatsAppWorkspaceMinOrderByAggregateInput
  }

  export type WhatsAppWorkspaceScalarWhereWithAggregatesInput = {
    AND?: WhatsAppWorkspaceScalarWhereWithAggregatesInput | WhatsAppWorkspaceScalarWhereWithAggregatesInput[]
    OR?: WhatsAppWorkspaceScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppWorkspaceScalarWhereWithAggregatesInput | WhatsAppWorkspaceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppWorkspace"> | string
    name?: StringWithAggregatesFilter<"WhatsAppWorkspace"> | string
    slug?: StringNullableWithAggregatesFilter<"WhatsAppWorkspace"> | string | null
    coreOwnerUserId?: StringNullableWithAggregatesFilter<"WhatsAppWorkspace"> | string | null
    timezone?: StringWithAggregatesFilter<"WhatsAppWorkspace"> | string
    status?: EnumWorkspaceStatusWithAggregatesFilter<"WhatsAppWorkspace"> | $Enums.WorkspaceStatus
    settings?: JsonNullableWithAggregatesFilter<"WhatsAppWorkspace">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppWorkspace"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppWorkspace"> | Date | string
  }

  export type WhatsAppChannelWhereInput = {
    AND?: WhatsAppChannelWhereInput | WhatsAppChannelWhereInput[]
    OR?: WhatsAppChannelWhereInput[]
    NOT?: WhatsAppChannelWhereInput | WhatsAppChannelWhereInput[]
    id?: StringFilter<"WhatsAppChannel"> | string
    workspaceId?: StringFilter<"WhatsAppChannel"> | string
    name?: StringFilter<"WhatsAppChannel"> | string
    provider?: EnumWhatsAppProviderFilter<"WhatsAppChannel"> | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFilter<"WhatsAppChannel"> | $Enums.ChannelStatus
    phoneNumber?: StringNullableFilter<"WhatsAppChannel"> | string | null
    phoneNumberLabel?: StringNullableFilter<"WhatsAppChannel"> | string | null
    instanceKey?: StringNullableFilter<"WhatsAppChannel"> | string | null
    externalInstanceId?: StringNullableFilter<"WhatsAppChannel"> | string | null
    qrCode?: StringNullableFilter<"WhatsAppChannel"> | string | null
    webhookUrl?: StringNullableFilter<"WhatsAppChannel"> | string | null
    lastConnectedAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    lastDisconnectedAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    lastHeartbeatAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    metadata?: JsonNullableFilter<"WhatsAppChannel">
    createdAt?: DateTimeFilter<"WhatsAppChannel"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppChannel"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    campaigns?: WhatsAppCampaignListRelationFilter
    conversations?: WhatsAppConversationListRelationFilter
    messages?: WhatsAppMessageListRelationFilter
    webhooks?: WhatsAppWebhookEventListRelationFilter
  }

  export type WhatsAppChannelOrderByWithRelationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    name?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    phoneNumber?: SortOrder
    phoneNumberLabel?: SortOrder
    instanceKey?: SortOrder
    externalInstanceId?: SortOrder
    qrCode?: SortOrder
    webhookUrl?: SortOrder
    lastConnectedAt?: SortOrder
    lastDisconnectedAt?: SortOrder
    lastHeartbeatAt?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    workspace?: WhatsAppWorkspaceOrderByWithRelationInput
    campaigns?: WhatsAppCampaignOrderByRelationAggregateInput
    conversations?: WhatsAppConversationOrderByRelationAggregateInput
    messages?: WhatsAppMessageOrderByRelationAggregateInput
    webhooks?: WhatsAppWebhookEventOrderByRelationAggregateInput
  }

  export type WhatsAppChannelWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppChannelWhereInput | WhatsAppChannelWhereInput[]
    OR?: WhatsAppChannelWhereInput[]
    NOT?: WhatsAppChannelWhereInput | WhatsAppChannelWhereInput[]
    workspaceId?: StringFilter<"WhatsAppChannel"> | string
    name?: StringFilter<"WhatsAppChannel"> | string
    provider?: EnumWhatsAppProviderFilter<"WhatsAppChannel"> | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFilter<"WhatsAppChannel"> | $Enums.ChannelStatus
    phoneNumber?: StringNullableFilter<"WhatsAppChannel"> | string | null
    phoneNumberLabel?: StringNullableFilter<"WhatsAppChannel"> | string | null
    instanceKey?: StringNullableFilter<"WhatsAppChannel"> | string | null
    externalInstanceId?: StringNullableFilter<"WhatsAppChannel"> | string | null
    qrCode?: StringNullableFilter<"WhatsAppChannel"> | string | null
    webhookUrl?: StringNullableFilter<"WhatsAppChannel"> | string | null
    lastConnectedAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    lastDisconnectedAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    lastHeartbeatAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    metadata?: JsonNullableFilter<"WhatsAppChannel">
    createdAt?: DateTimeFilter<"WhatsAppChannel"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppChannel"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    campaigns?: WhatsAppCampaignListRelationFilter
    conversations?: WhatsAppConversationListRelationFilter
    messages?: WhatsAppMessageListRelationFilter
    webhooks?: WhatsAppWebhookEventListRelationFilter
  }, "id">

  export type WhatsAppChannelOrderByWithAggregationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    name?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    phoneNumber?: SortOrder
    phoneNumberLabel?: SortOrder
    instanceKey?: SortOrder
    externalInstanceId?: SortOrder
    qrCode?: SortOrder
    webhookUrl?: SortOrder
    lastConnectedAt?: SortOrder
    lastDisconnectedAt?: SortOrder
    lastHeartbeatAt?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppChannelCountOrderByAggregateInput
    _max?: WhatsAppChannelMaxOrderByAggregateInput
    _min?: WhatsAppChannelMinOrderByAggregateInput
  }

  export type WhatsAppChannelScalarWhereWithAggregatesInput = {
    AND?: WhatsAppChannelScalarWhereWithAggregatesInput | WhatsAppChannelScalarWhereWithAggregatesInput[]
    OR?: WhatsAppChannelScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppChannelScalarWhereWithAggregatesInput | WhatsAppChannelScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppChannel"> | string
    workspaceId?: StringWithAggregatesFilter<"WhatsAppChannel"> | string
    name?: StringWithAggregatesFilter<"WhatsAppChannel"> | string
    provider?: EnumWhatsAppProviderWithAggregatesFilter<"WhatsAppChannel"> | $Enums.WhatsAppProvider
    status?: EnumChannelStatusWithAggregatesFilter<"WhatsAppChannel"> | $Enums.ChannelStatus
    phoneNumber?: StringNullableWithAggregatesFilter<"WhatsAppChannel"> | string | null
    phoneNumberLabel?: StringNullableWithAggregatesFilter<"WhatsAppChannel"> | string | null
    instanceKey?: StringNullableWithAggregatesFilter<"WhatsAppChannel"> | string | null
    externalInstanceId?: StringNullableWithAggregatesFilter<"WhatsAppChannel"> | string | null
    qrCode?: StringNullableWithAggregatesFilter<"WhatsAppChannel"> | string | null
    webhookUrl?: StringNullableWithAggregatesFilter<"WhatsAppChannel"> | string | null
    lastConnectedAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppChannel"> | Date | string | null
    lastDisconnectedAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppChannel"> | Date | string | null
    lastHeartbeatAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppChannel"> | Date | string | null
    metadata?: JsonNullableWithAggregatesFilter<"WhatsAppChannel">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppChannel"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppChannel"> | Date | string
  }

  export type WhatsAppContactWhereInput = {
    AND?: WhatsAppContactWhereInput | WhatsAppContactWhereInput[]
    OR?: WhatsAppContactWhereInput[]
    NOT?: WhatsAppContactWhereInput | WhatsAppContactWhereInput[]
    id?: StringFilter<"WhatsAppContact"> | string
    workspaceId?: StringFilter<"WhatsAppContact"> | string
    displayName?: StringNullableFilter<"WhatsAppContact"> | string | null
    firstName?: StringNullableFilter<"WhatsAppContact"> | string | null
    lastName?: StringNullableFilter<"WhatsAppContact"> | string | null
    phoneE164?: StringFilter<"WhatsAppContact"> | string
    email?: StringNullableFilter<"WhatsAppContact"> | string | null
    avatarUrl?: StringNullableFilter<"WhatsAppContact"> | string | null
    tags?: StringNullableListFilter<"WhatsAppContact">
    notes?: StringNullableFilter<"WhatsAppContact"> | string | null
    coreUserId?: StringNullableFilter<"WhatsAppContact"> | string | null
    coreCrmContactPipelineId?: StringNullableFilter<"WhatsAppContact"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppContact">
    createdAt?: DateTimeFilter<"WhatsAppContact"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppContact"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    campaignRecipients?: WhatsAppCampaignRecipientListRelationFilter
    conversations?: WhatsAppConversationListRelationFilter
    messages?: WhatsAppMessageListRelationFilter
  }

  export type WhatsAppContactOrderByWithRelationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    displayName?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phoneE164?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    tags?: SortOrder
    notes?: SortOrder
    coreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    workspace?: WhatsAppWorkspaceOrderByWithRelationInput
    campaignRecipients?: WhatsAppCampaignRecipientOrderByRelationAggregateInput
    conversations?: WhatsAppConversationOrderByRelationAggregateInput
    messages?: WhatsAppMessageOrderByRelationAggregateInput
  }

  export type WhatsAppContactWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    workspaceId_phoneE164?: WhatsAppContactWorkspaceIdPhoneE164CompoundUniqueInput
    AND?: WhatsAppContactWhereInput | WhatsAppContactWhereInput[]
    OR?: WhatsAppContactWhereInput[]
    NOT?: WhatsAppContactWhereInput | WhatsAppContactWhereInput[]
    workspaceId?: StringFilter<"WhatsAppContact"> | string
    displayName?: StringNullableFilter<"WhatsAppContact"> | string | null
    firstName?: StringNullableFilter<"WhatsAppContact"> | string | null
    lastName?: StringNullableFilter<"WhatsAppContact"> | string | null
    phoneE164?: StringFilter<"WhatsAppContact"> | string
    email?: StringNullableFilter<"WhatsAppContact"> | string | null
    avatarUrl?: StringNullableFilter<"WhatsAppContact"> | string | null
    tags?: StringNullableListFilter<"WhatsAppContact">
    notes?: StringNullableFilter<"WhatsAppContact"> | string | null
    coreUserId?: StringNullableFilter<"WhatsAppContact"> | string | null
    coreCrmContactPipelineId?: StringNullableFilter<"WhatsAppContact"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppContact">
    createdAt?: DateTimeFilter<"WhatsAppContact"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppContact"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    campaignRecipients?: WhatsAppCampaignRecipientListRelationFilter
    conversations?: WhatsAppConversationListRelationFilter
    messages?: WhatsAppMessageListRelationFilter
  }, "id" | "workspaceId_phoneE164">

  export type WhatsAppContactOrderByWithAggregationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    displayName?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phoneE164?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    tags?: SortOrder
    notes?: SortOrder
    coreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppContactCountOrderByAggregateInput
    _max?: WhatsAppContactMaxOrderByAggregateInput
    _min?: WhatsAppContactMinOrderByAggregateInput
  }

  export type WhatsAppContactScalarWhereWithAggregatesInput = {
    AND?: WhatsAppContactScalarWhereWithAggregatesInput | WhatsAppContactScalarWhereWithAggregatesInput[]
    OR?: WhatsAppContactScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppContactScalarWhereWithAggregatesInput | WhatsAppContactScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppContact"> | string
    workspaceId?: StringWithAggregatesFilter<"WhatsAppContact"> | string
    displayName?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    firstName?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    lastName?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    phoneE164?: StringWithAggregatesFilter<"WhatsAppContact"> | string
    email?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    avatarUrl?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    tags?: StringNullableListFilter<"WhatsAppContact">
    notes?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    coreUserId?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    coreCrmContactPipelineId?: StringNullableWithAggregatesFilter<"WhatsAppContact"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"WhatsAppContact">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppContact"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppContact"> | Date | string
  }

  export type WhatsAppConversationWhereInput = {
    AND?: WhatsAppConversationWhereInput | WhatsAppConversationWhereInput[]
    OR?: WhatsAppConversationWhereInput[]
    NOT?: WhatsAppConversationWhereInput | WhatsAppConversationWhereInput[]
    id?: StringFilter<"WhatsAppConversation"> | string
    workspaceId?: StringFilter<"WhatsAppConversation"> | string
    channelId?: StringFilter<"WhatsAppConversation"> | string
    contactId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    externalThreadId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    subject?: StringNullableFilter<"WhatsAppConversation"> | string | null
    status?: EnumConversationStatusFilter<"WhatsAppConversation"> | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFilter<"WhatsAppConversation"> | $Enums.ConversationPriority
    assigneeCoreUserId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    ownerCoreUserId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    coreCrmContactPipelineId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    lastMessageAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    lastInboundAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    lastOutboundAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    unreadCount?: IntFilter<"WhatsAppConversation"> | number
    tags?: StringNullableListFilter<"WhatsAppConversation">
    metadata?: JsonNullableFilter<"WhatsAppConversation">
    createdAt?: DateTimeFilter<"WhatsAppConversation"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppConversation"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    channel?: XOR<WhatsAppChannelScalarRelationFilter, WhatsAppChannelWhereInput>
    contact?: XOR<WhatsAppContactNullableScalarRelationFilter, WhatsAppContactWhereInput> | null
    messages?: WhatsAppMessageListRelationFilter
  }

  export type WhatsAppConversationOrderByWithRelationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    contactId?: SortOrder
    externalThreadId?: SortOrder
    subject?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    assigneeCoreUserId?: SortOrder
    ownerCoreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    lastMessageAt?: SortOrder
    lastInboundAt?: SortOrder
    lastOutboundAt?: SortOrder
    unreadCount?: SortOrder
    tags?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    workspace?: WhatsAppWorkspaceOrderByWithRelationInput
    channel?: WhatsAppChannelOrderByWithRelationInput
    contact?: WhatsAppContactOrderByWithRelationInput
    messages?: WhatsAppMessageOrderByRelationAggregateInput
  }

  export type WhatsAppConversationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppConversationWhereInput | WhatsAppConversationWhereInput[]
    OR?: WhatsAppConversationWhereInput[]
    NOT?: WhatsAppConversationWhereInput | WhatsAppConversationWhereInput[]
    workspaceId?: StringFilter<"WhatsAppConversation"> | string
    channelId?: StringFilter<"WhatsAppConversation"> | string
    contactId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    externalThreadId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    subject?: StringNullableFilter<"WhatsAppConversation"> | string | null
    status?: EnumConversationStatusFilter<"WhatsAppConversation"> | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFilter<"WhatsAppConversation"> | $Enums.ConversationPriority
    assigneeCoreUserId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    ownerCoreUserId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    coreCrmContactPipelineId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    lastMessageAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    lastInboundAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    lastOutboundAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    unreadCount?: IntFilter<"WhatsAppConversation"> | number
    tags?: StringNullableListFilter<"WhatsAppConversation">
    metadata?: JsonNullableFilter<"WhatsAppConversation">
    createdAt?: DateTimeFilter<"WhatsAppConversation"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppConversation"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    channel?: XOR<WhatsAppChannelScalarRelationFilter, WhatsAppChannelWhereInput>
    contact?: XOR<WhatsAppContactNullableScalarRelationFilter, WhatsAppContactWhereInput> | null
    messages?: WhatsAppMessageListRelationFilter
  }, "id">

  export type WhatsAppConversationOrderByWithAggregationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    contactId?: SortOrder
    externalThreadId?: SortOrder
    subject?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    assigneeCoreUserId?: SortOrder
    ownerCoreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    lastMessageAt?: SortOrder
    lastInboundAt?: SortOrder
    lastOutboundAt?: SortOrder
    unreadCount?: SortOrder
    tags?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppConversationCountOrderByAggregateInput
    _avg?: WhatsAppConversationAvgOrderByAggregateInput
    _max?: WhatsAppConversationMaxOrderByAggregateInput
    _min?: WhatsAppConversationMinOrderByAggregateInput
    _sum?: WhatsAppConversationSumOrderByAggregateInput
  }

  export type WhatsAppConversationScalarWhereWithAggregatesInput = {
    AND?: WhatsAppConversationScalarWhereWithAggregatesInput | WhatsAppConversationScalarWhereWithAggregatesInput[]
    OR?: WhatsAppConversationScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppConversationScalarWhereWithAggregatesInput | WhatsAppConversationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppConversation"> | string
    workspaceId?: StringWithAggregatesFilter<"WhatsAppConversation"> | string
    channelId?: StringWithAggregatesFilter<"WhatsAppConversation"> | string
    contactId?: StringNullableWithAggregatesFilter<"WhatsAppConversation"> | string | null
    externalThreadId?: StringNullableWithAggregatesFilter<"WhatsAppConversation"> | string | null
    subject?: StringNullableWithAggregatesFilter<"WhatsAppConversation"> | string | null
    status?: EnumConversationStatusWithAggregatesFilter<"WhatsAppConversation"> | $Enums.ConversationStatus
    priority?: EnumConversationPriorityWithAggregatesFilter<"WhatsAppConversation"> | $Enums.ConversationPriority
    assigneeCoreUserId?: StringNullableWithAggregatesFilter<"WhatsAppConversation"> | string | null
    ownerCoreUserId?: StringNullableWithAggregatesFilter<"WhatsAppConversation"> | string | null
    coreCrmContactPipelineId?: StringNullableWithAggregatesFilter<"WhatsAppConversation"> | string | null
    lastMessageAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppConversation"> | Date | string | null
    lastInboundAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppConversation"> | Date | string | null
    lastOutboundAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppConversation"> | Date | string | null
    unreadCount?: IntWithAggregatesFilter<"WhatsAppConversation"> | number
    tags?: StringNullableListFilter<"WhatsAppConversation">
    metadata?: JsonNullableWithAggregatesFilter<"WhatsAppConversation">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppConversation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppConversation"> | Date | string
  }

  export type WhatsAppMessageWhereInput = {
    AND?: WhatsAppMessageWhereInput | WhatsAppMessageWhereInput[]
    OR?: WhatsAppMessageWhereInput[]
    NOT?: WhatsAppMessageWhereInput | WhatsAppMessageWhereInput[]
    id?: StringFilter<"WhatsAppMessage"> | string
    workspaceId?: StringFilter<"WhatsAppMessage"> | string
    channelId?: StringFilter<"WhatsAppMessage"> | string
    conversationId?: StringFilter<"WhatsAppMessage"> | string
    contactId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    providerMessageId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    providerCorrelationId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    direction?: EnumMessageDirectionFilter<"WhatsAppMessage"> | $Enums.MessageDirection
    kind?: EnumMessageKindFilter<"WhatsAppMessage"> | $Enums.MessageKind
    status?: EnumMessageStatusFilter<"WhatsAppMessage"> | $Enums.MessageStatus
    body?: StringNullableFilter<"WhatsAppMessage"> | string | null
    caption?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mediaUrl?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mimeType?: StringNullableFilter<"WhatsAppMessage"> | string | null
    fileName?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mediaSizeBytes?: IntNullableFilter<"WhatsAppMessage"> | number | null
    quotedMessageId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    sentByCoreUserId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    sentByAgentId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    automationRunId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    deliveredAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    readAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    failedAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    failureReason?: StringNullableFilter<"WhatsAppMessage"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppMessage">
    rawPayload?: JsonNullableFilter<"WhatsAppMessage">
    createdAt?: DateTimeFilter<"WhatsAppMessage"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppMessage"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    channel?: XOR<WhatsAppChannelScalarRelationFilter, WhatsAppChannelWhereInput>
    conversation?: XOR<WhatsAppConversationScalarRelationFilter, WhatsAppConversationWhereInput>
    contact?: XOR<WhatsAppContactNullableScalarRelationFilter, WhatsAppContactWhereInput> | null
    events?: WhatsAppMessageEventListRelationFilter
  }

  export type WhatsAppMessageOrderByWithRelationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    conversationId?: SortOrder
    contactId?: SortOrder
    providerMessageId?: SortOrder
    providerCorrelationId?: SortOrder
    direction?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    body?: SortOrder
    caption?: SortOrder
    mediaUrl?: SortOrder
    mimeType?: SortOrder
    fileName?: SortOrder
    mediaSizeBytes?: SortOrder
    quotedMessageId?: SortOrder
    sentByCoreUserId?: SortOrder
    sentByAgentId?: SortOrder
    automationRunId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failedAt?: SortOrder
    failureReason?: SortOrder
    metadata?: SortOrder
    rawPayload?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    workspace?: WhatsAppWorkspaceOrderByWithRelationInput
    channel?: WhatsAppChannelOrderByWithRelationInput
    conversation?: WhatsAppConversationOrderByWithRelationInput
    contact?: WhatsAppContactOrderByWithRelationInput
    events?: WhatsAppMessageEventOrderByRelationAggregateInput
  }

  export type WhatsAppMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppMessageWhereInput | WhatsAppMessageWhereInput[]
    OR?: WhatsAppMessageWhereInput[]
    NOT?: WhatsAppMessageWhereInput | WhatsAppMessageWhereInput[]
    workspaceId?: StringFilter<"WhatsAppMessage"> | string
    channelId?: StringFilter<"WhatsAppMessage"> | string
    conversationId?: StringFilter<"WhatsAppMessage"> | string
    contactId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    providerMessageId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    providerCorrelationId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    direction?: EnumMessageDirectionFilter<"WhatsAppMessage"> | $Enums.MessageDirection
    kind?: EnumMessageKindFilter<"WhatsAppMessage"> | $Enums.MessageKind
    status?: EnumMessageStatusFilter<"WhatsAppMessage"> | $Enums.MessageStatus
    body?: StringNullableFilter<"WhatsAppMessage"> | string | null
    caption?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mediaUrl?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mimeType?: StringNullableFilter<"WhatsAppMessage"> | string | null
    fileName?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mediaSizeBytes?: IntNullableFilter<"WhatsAppMessage"> | number | null
    quotedMessageId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    sentByCoreUserId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    sentByAgentId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    automationRunId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    deliveredAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    readAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    failedAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    failureReason?: StringNullableFilter<"WhatsAppMessage"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppMessage">
    rawPayload?: JsonNullableFilter<"WhatsAppMessage">
    createdAt?: DateTimeFilter<"WhatsAppMessage"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppMessage"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    channel?: XOR<WhatsAppChannelScalarRelationFilter, WhatsAppChannelWhereInput>
    conversation?: XOR<WhatsAppConversationScalarRelationFilter, WhatsAppConversationWhereInput>
    contact?: XOR<WhatsAppContactNullableScalarRelationFilter, WhatsAppContactWhereInput> | null
    events?: WhatsAppMessageEventListRelationFilter
  }, "id">

  export type WhatsAppMessageOrderByWithAggregationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    conversationId?: SortOrder
    contactId?: SortOrder
    providerMessageId?: SortOrder
    providerCorrelationId?: SortOrder
    direction?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    body?: SortOrder
    caption?: SortOrder
    mediaUrl?: SortOrder
    mimeType?: SortOrder
    fileName?: SortOrder
    mediaSizeBytes?: SortOrder
    quotedMessageId?: SortOrder
    sentByCoreUserId?: SortOrder
    sentByAgentId?: SortOrder
    automationRunId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failedAt?: SortOrder
    failureReason?: SortOrder
    metadata?: SortOrder
    rawPayload?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppMessageCountOrderByAggregateInput
    _avg?: WhatsAppMessageAvgOrderByAggregateInput
    _max?: WhatsAppMessageMaxOrderByAggregateInput
    _min?: WhatsAppMessageMinOrderByAggregateInput
    _sum?: WhatsAppMessageSumOrderByAggregateInput
  }

  export type WhatsAppMessageScalarWhereWithAggregatesInput = {
    AND?: WhatsAppMessageScalarWhereWithAggregatesInput | WhatsAppMessageScalarWhereWithAggregatesInput[]
    OR?: WhatsAppMessageScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppMessageScalarWhereWithAggregatesInput | WhatsAppMessageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppMessage"> | string
    workspaceId?: StringWithAggregatesFilter<"WhatsAppMessage"> | string
    channelId?: StringWithAggregatesFilter<"WhatsAppMessage"> | string
    conversationId?: StringWithAggregatesFilter<"WhatsAppMessage"> | string
    contactId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    providerMessageId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    providerCorrelationId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    direction?: EnumMessageDirectionWithAggregatesFilter<"WhatsAppMessage"> | $Enums.MessageDirection
    kind?: EnumMessageKindWithAggregatesFilter<"WhatsAppMessage"> | $Enums.MessageKind
    status?: EnumMessageStatusWithAggregatesFilter<"WhatsAppMessage"> | $Enums.MessageStatus
    body?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    caption?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    mediaUrl?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    mimeType?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    fileName?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    mediaSizeBytes?: IntNullableWithAggregatesFilter<"WhatsAppMessage"> | number | null
    quotedMessageId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    sentByCoreUserId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    sentByAgentId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    automationRunId?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    deliveredAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppMessage"> | Date | string | null
    readAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppMessage"> | Date | string | null
    failedAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppMessage"> | Date | string | null
    failureReason?: StringNullableWithAggregatesFilter<"WhatsAppMessage"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"WhatsAppMessage">
    rawPayload?: JsonNullableWithAggregatesFilter<"WhatsAppMessage">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppMessage"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppMessage"> | Date | string
  }

  export type WhatsAppMessageEventWhereInput = {
    AND?: WhatsAppMessageEventWhereInput | WhatsAppMessageEventWhereInput[]
    OR?: WhatsAppMessageEventWhereInput[]
    NOT?: WhatsAppMessageEventWhereInput | WhatsAppMessageEventWhereInput[]
    id?: StringFilter<"WhatsAppMessageEvent"> | string
    messageId?: StringFilter<"WhatsAppMessageEvent"> | string
    type?: EnumMessageEventTypeFilter<"WhatsAppMessageEvent"> | $Enums.MessageEventType
    providerStatus?: StringNullableFilter<"WhatsAppMessageEvent"> | string | null
    payload?: JsonNullableFilter<"WhatsAppMessageEvent">
    createdAt?: DateTimeFilter<"WhatsAppMessageEvent"> | Date | string
    message?: XOR<WhatsAppMessageScalarRelationFilter, WhatsAppMessageWhereInput>
  }

  export type WhatsAppMessageEventOrderByWithRelationInput = {
    id?: SortOrder
    messageId?: SortOrder
    type?: SortOrder
    providerStatus?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    message?: WhatsAppMessageOrderByWithRelationInput
  }

  export type WhatsAppMessageEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppMessageEventWhereInput | WhatsAppMessageEventWhereInput[]
    OR?: WhatsAppMessageEventWhereInput[]
    NOT?: WhatsAppMessageEventWhereInput | WhatsAppMessageEventWhereInput[]
    messageId?: StringFilter<"WhatsAppMessageEvent"> | string
    type?: EnumMessageEventTypeFilter<"WhatsAppMessageEvent"> | $Enums.MessageEventType
    providerStatus?: StringNullableFilter<"WhatsAppMessageEvent"> | string | null
    payload?: JsonNullableFilter<"WhatsAppMessageEvent">
    createdAt?: DateTimeFilter<"WhatsAppMessageEvent"> | Date | string
    message?: XOR<WhatsAppMessageScalarRelationFilter, WhatsAppMessageWhereInput>
  }, "id">

  export type WhatsAppMessageEventOrderByWithAggregationInput = {
    id?: SortOrder
    messageId?: SortOrder
    type?: SortOrder
    providerStatus?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    _count?: WhatsAppMessageEventCountOrderByAggregateInput
    _max?: WhatsAppMessageEventMaxOrderByAggregateInput
    _min?: WhatsAppMessageEventMinOrderByAggregateInput
  }

  export type WhatsAppMessageEventScalarWhereWithAggregatesInput = {
    AND?: WhatsAppMessageEventScalarWhereWithAggregatesInput | WhatsAppMessageEventScalarWhereWithAggregatesInput[]
    OR?: WhatsAppMessageEventScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppMessageEventScalarWhereWithAggregatesInput | WhatsAppMessageEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppMessageEvent"> | string
    messageId?: StringWithAggregatesFilter<"WhatsAppMessageEvent"> | string
    type?: EnumMessageEventTypeWithAggregatesFilter<"WhatsAppMessageEvent"> | $Enums.MessageEventType
    providerStatus?: StringNullableWithAggregatesFilter<"WhatsAppMessageEvent"> | string | null
    payload?: JsonNullableWithAggregatesFilter<"WhatsAppMessageEvent">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppMessageEvent"> | Date | string
  }

  export type WhatsAppWebhookEventWhereInput = {
    AND?: WhatsAppWebhookEventWhereInput | WhatsAppWebhookEventWhereInput[]
    OR?: WhatsAppWebhookEventWhereInput[]
    NOT?: WhatsAppWebhookEventWhereInput | WhatsAppWebhookEventWhereInput[]
    id?: StringFilter<"WhatsAppWebhookEvent"> | string
    workspaceId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    channelId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    provider?: EnumWhatsAppProviderFilter<"WhatsAppWebhookEvent"> | $Enums.WhatsAppProvider
    eventType?: StringFilter<"WhatsAppWebhookEvent"> | string
    externalEventId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    status?: EnumWebhookEventStatusFilter<"WhatsAppWebhookEvent"> | $Enums.WebhookEventStatus
    payload?: JsonFilter<"WhatsAppWebhookEvent">
    errorMessage?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    receivedAt?: DateTimeFilter<"WhatsAppWebhookEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"WhatsAppWebhookEvent"> | Date | string | null
    workspace?: XOR<WhatsAppWorkspaceNullableScalarRelationFilter, WhatsAppWorkspaceWhereInput> | null
    channel?: XOR<WhatsAppChannelNullableScalarRelationFilter, WhatsAppChannelWhereInput> | null
  }

  export type WhatsAppWebhookEventOrderByWithRelationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    provider?: SortOrder
    eventType?: SortOrder
    externalEventId?: SortOrder
    status?: SortOrder
    payload?: SortOrder
    errorMessage?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
    workspace?: WhatsAppWorkspaceOrderByWithRelationInput
    channel?: WhatsAppChannelOrderByWithRelationInput
  }

  export type WhatsAppWebhookEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppWebhookEventWhereInput | WhatsAppWebhookEventWhereInput[]
    OR?: WhatsAppWebhookEventWhereInput[]
    NOT?: WhatsAppWebhookEventWhereInput | WhatsAppWebhookEventWhereInput[]
    workspaceId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    channelId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    provider?: EnumWhatsAppProviderFilter<"WhatsAppWebhookEvent"> | $Enums.WhatsAppProvider
    eventType?: StringFilter<"WhatsAppWebhookEvent"> | string
    externalEventId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    status?: EnumWebhookEventStatusFilter<"WhatsAppWebhookEvent"> | $Enums.WebhookEventStatus
    payload?: JsonFilter<"WhatsAppWebhookEvent">
    errorMessage?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    receivedAt?: DateTimeFilter<"WhatsAppWebhookEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"WhatsAppWebhookEvent"> | Date | string | null
    workspace?: XOR<WhatsAppWorkspaceNullableScalarRelationFilter, WhatsAppWorkspaceWhereInput> | null
    channel?: XOR<WhatsAppChannelNullableScalarRelationFilter, WhatsAppChannelWhereInput> | null
  }, "id">

  export type WhatsAppWebhookEventOrderByWithAggregationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    provider?: SortOrder
    eventType?: SortOrder
    externalEventId?: SortOrder
    status?: SortOrder
    payload?: SortOrder
    errorMessage?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
    _count?: WhatsAppWebhookEventCountOrderByAggregateInput
    _max?: WhatsAppWebhookEventMaxOrderByAggregateInput
    _min?: WhatsAppWebhookEventMinOrderByAggregateInput
  }

  export type WhatsAppWebhookEventScalarWhereWithAggregatesInput = {
    AND?: WhatsAppWebhookEventScalarWhereWithAggregatesInput | WhatsAppWebhookEventScalarWhereWithAggregatesInput[]
    OR?: WhatsAppWebhookEventScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppWebhookEventScalarWhereWithAggregatesInput | WhatsAppWebhookEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppWebhookEvent"> | string
    workspaceId?: StringNullableWithAggregatesFilter<"WhatsAppWebhookEvent"> | string | null
    channelId?: StringNullableWithAggregatesFilter<"WhatsAppWebhookEvent"> | string | null
    provider?: EnumWhatsAppProviderWithAggregatesFilter<"WhatsAppWebhookEvent"> | $Enums.WhatsAppProvider
    eventType?: StringWithAggregatesFilter<"WhatsAppWebhookEvent"> | string
    externalEventId?: StringNullableWithAggregatesFilter<"WhatsAppWebhookEvent"> | string | null
    status?: EnumWebhookEventStatusWithAggregatesFilter<"WhatsAppWebhookEvent"> | $Enums.WebhookEventStatus
    payload?: JsonWithAggregatesFilter<"WhatsAppWebhookEvent">
    errorMessage?: StringNullableWithAggregatesFilter<"WhatsAppWebhookEvent"> | string | null
    receivedAt?: DateTimeWithAggregatesFilter<"WhatsAppWebhookEvent"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppWebhookEvent"> | Date | string | null
  }

  export type WhatsAppCampaignWhereInput = {
    AND?: WhatsAppCampaignWhereInput | WhatsAppCampaignWhereInput[]
    OR?: WhatsAppCampaignWhereInput[]
    NOT?: WhatsAppCampaignWhereInput | WhatsAppCampaignWhereInput[]
    id?: StringFilter<"WhatsAppCampaign"> | string
    workspaceId?: StringFilter<"WhatsAppCampaign"> | string
    channelId?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    name?: StringFilter<"WhatsAppCampaign"> | string
    description?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    status?: EnumCampaignStatusFilter<"WhatsAppCampaign"> | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFilter<"WhatsAppCampaign"> | $Enums.CampaignAudienceType
    audienceConfig?: JsonNullableFilter<"WhatsAppCampaign">
    template?: JsonNullableFilter<"WhatsAppCampaign">
    totalRecipients?: IntFilter<"WhatsAppCampaign"> | number
    totalQueued?: IntFilter<"WhatsAppCampaign"> | number
    totalSent?: IntFilter<"WhatsAppCampaign"> | number
    totalDelivered?: IntFilter<"WhatsAppCampaign"> | number
    totalRead?: IntFilter<"WhatsAppCampaign"> | number
    totalFailed?: IntFilter<"WhatsAppCampaign"> | number
    scheduledAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    startedAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    finishedAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    createdByCoreUserId?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppCampaign">
    createdAt?: DateTimeFilter<"WhatsAppCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppCampaign"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    channel?: XOR<WhatsAppChannelNullableScalarRelationFilter, WhatsAppChannelWhereInput> | null
    recipients?: WhatsAppCampaignRecipientListRelationFilter
  }

  export type WhatsAppCampaignOrderByWithRelationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    audienceType?: SortOrder
    audienceConfig?: SortOrder
    template?: SortOrder
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
    scheduledAt?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    createdByCoreUserId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    workspace?: WhatsAppWorkspaceOrderByWithRelationInput
    channel?: WhatsAppChannelOrderByWithRelationInput
    recipients?: WhatsAppCampaignRecipientOrderByRelationAggregateInput
  }

  export type WhatsAppCampaignWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppCampaignWhereInput | WhatsAppCampaignWhereInput[]
    OR?: WhatsAppCampaignWhereInput[]
    NOT?: WhatsAppCampaignWhereInput | WhatsAppCampaignWhereInput[]
    workspaceId?: StringFilter<"WhatsAppCampaign"> | string
    channelId?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    name?: StringFilter<"WhatsAppCampaign"> | string
    description?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    status?: EnumCampaignStatusFilter<"WhatsAppCampaign"> | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFilter<"WhatsAppCampaign"> | $Enums.CampaignAudienceType
    audienceConfig?: JsonNullableFilter<"WhatsAppCampaign">
    template?: JsonNullableFilter<"WhatsAppCampaign">
    totalRecipients?: IntFilter<"WhatsAppCampaign"> | number
    totalQueued?: IntFilter<"WhatsAppCampaign"> | number
    totalSent?: IntFilter<"WhatsAppCampaign"> | number
    totalDelivered?: IntFilter<"WhatsAppCampaign"> | number
    totalRead?: IntFilter<"WhatsAppCampaign"> | number
    totalFailed?: IntFilter<"WhatsAppCampaign"> | number
    scheduledAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    startedAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    finishedAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    createdByCoreUserId?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppCampaign">
    createdAt?: DateTimeFilter<"WhatsAppCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppCampaign"> | Date | string
    workspace?: XOR<WhatsAppWorkspaceScalarRelationFilter, WhatsAppWorkspaceWhereInput>
    channel?: XOR<WhatsAppChannelNullableScalarRelationFilter, WhatsAppChannelWhereInput> | null
    recipients?: WhatsAppCampaignRecipientListRelationFilter
  }, "id">

  export type WhatsAppCampaignOrderByWithAggregationInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    audienceType?: SortOrder
    audienceConfig?: SortOrder
    template?: SortOrder
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
    scheduledAt?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    createdByCoreUserId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppCampaignCountOrderByAggregateInput
    _avg?: WhatsAppCampaignAvgOrderByAggregateInput
    _max?: WhatsAppCampaignMaxOrderByAggregateInput
    _min?: WhatsAppCampaignMinOrderByAggregateInput
    _sum?: WhatsAppCampaignSumOrderByAggregateInput
  }

  export type WhatsAppCampaignScalarWhereWithAggregatesInput = {
    AND?: WhatsAppCampaignScalarWhereWithAggregatesInput | WhatsAppCampaignScalarWhereWithAggregatesInput[]
    OR?: WhatsAppCampaignScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppCampaignScalarWhereWithAggregatesInput | WhatsAppCampaignScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppCampaign"> | string
    workspaceId?: StringWithAggregatesFilter<"WhatsAppCampaign"> | string
    channelId?: StringNullableWithAggregatesFilter<"WhatsAppCampaign"> | string | null
    name?: StringWithAggregatesFilter<"WhatsAppCampaign"> | string
    description?: StringNullableWithAggregatesFilter<"WhatsAppCampaign"> | string | null
    status?: EnumCampaignStatusWithAggregatesFilter<"WhatsAppCampaign"> | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeWithAggregatesFilter<"WhatsAppCampaign"> | $Enums.CampaignAudienceType
    audienceConfig?: JsonNullableWithAggregatesFilter<"WhatsAppCampaign">
    template?: JsonNullableWithAggregatesFilter<"WhatsAppCampaign">
    totalRecipients?: IntWithAggregatesFilter<"WhatsAppCampaign"> | number
    totalQueued?: IntWithAggregatesFilter<"WhatsAppCampaign"> | number
    totalSent?: IntWithAggregatesFilter<"WhatsAppCampaign"> | number
    totalDelivered?: IntWithAggregatesFilter<"WhatsAppCampaign"> | number
    totalRead?: IntWithAggregatesFilter<"WhatsAppCampaign"> | number
    totalFailed?: IntWithAggregatesFilter<"WhatsAppCampaign"> | number
    scheduledAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppCampaign"> | Date | string | null
    startedAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppCampaign"> | Date | string | null
    finishedAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppCampaign"> | Date | string | null
    createdByCoreUserId?: StringNullableWithAggregatesFilter<"WhatsAppCampaign"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"WhatsAppCampaign">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppCampaign"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppCampaign"> | Date | string
  }

  export type WhatsAppCampaignRecipientWhereInput = {
    AND?: WhatsAppCampaignRecipientWhereInput | WhatsAppCampaignRecipientWhereInput[]
    OR?: WhatsAppCampaignRecipientWhereInput[]
    NOT?: WhatsAppCampaignRecipientWhereInput | WhatsAppCampaignRecipientWhereInput[]
    id?: StringFilter<"WhatsAppCampaignRecipient"> | string
    campaignId?: StringFilter<"WhatsAppCampaignRecipient"> | string
    contactId?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    phoneE164?: StringFilter<"WhatsAppCampaignRecipient"> | string
    displayName?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    status?: EnumCampaignRecipientStatusFilter<"WhatsAppCampaignRecipient"> | $Enums.CampaignRecipientStatus
    providerMessageId?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    lastAttemptAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    deliveredAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    readAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    failureReason?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppCampaignRecipient">
    createdAt?: DateTimeFilter<"WhatsAppCampaignRecipient"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppCampaignRecipient"> | Date | string
    campaign?: XOR<WhatsAppCampaignScalarRelationFilter, WhatsAppCampaignWhereInput>
    contact?: XOR<WhatsAppContactNullableScalarRelationFilter, WhatsAppContactWhereInput> | null
  }

  export type WhatsAppCampaignRecipientOrderByWithRelationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    contactId?: SortOrder
    phoneE164?: SortOrder
    displayName?: SortOrder
    status?: SortOrder
    providerMessageId?: SortOrder
    lastAttemptAt?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failureReason?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    campaign?: WhatsAppCampaignOrderByWithRelationInput
    contact?: WhatsAppContactOrderByWithRelationInput
  }

  export type WhatsAppCampaignRecipientWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WhatsAppCampaignRecipientWhereInput | WhatsAppCampaignRecipientWhereInput[]
    OR?: WhatsAppCampaignRecipientWhereInput[]
    NOT?: WhatsAppCampaignRecipientWhereInput | WhatsAppCampaignRecipientWhereInput[]
    campaignId?: StringFilter<"WhatsAppCampaignRecipient"> | string
    contactId?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    phoneE164?: StringFilter<"WhatsAppCampaignRecipient"> | string
    displayName?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    status?: EnumCampaignRecipientStatusFilter<"WhatsAppCampaignRecipient"> | $Enums.CampaignRecipientStatus
    providerMessageId?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    lastAttemptAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    deliveredAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    readAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    failureReason?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppCampaignRecipient">
    createdAt?: DateTimeFilter<"WhatsAppCampaignRecipient"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppCampaignRecipient"> | Date | string
    campaign?: XOR<WhatsAppCampaignScalarRelationFilter, WhatsAppCampaignWhereInput>
    contact?: XOR<WhatsAppContactNullableScalarRelationFilter, WhatsAppContactWhereInput> | null
  }, "id">

  export type WhatsAppCampaignRecipientOrderByWithAggregationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    contactId?: SortOrder
    phoneE164?: SortOrder
    displayName?: SortOrder
    status?: SortOrder
    providerMessageId?: SortOrder
    lastAttemptAt?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failureReason?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WhatsAppCampaignRecipientCountOrderByAggregateInput
    _max?: WhatsAppCampaignRecipientMaxOrderByAggregateInput
    _min?: WhatsAppCampaignRecipientMinOrderByAggregateInput
  }

  export type WhatsAppCampaignRecipientScalarWhereWithAggregatesInput = {
    AND?: WhatsAppCampaignRecipientScalarWhereWithAggregatesInput | WhatsAppCampaignRecipientScalarWhereWithAggregatesInput[]
    OR?: WhatsAppCampaignRecipientScalarWhereWithAggregatesInput[]
    NOT?: WhatsAppCampaignRecipientScalarWhereWithAggregatesInput | WhatsAppCampaignRecipientScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string
    campaignId?: StringWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string
    contactId?: StringNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string | null
    phoneE164?: StringWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string
    displayName?: StringNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string | null
    status?: EnumCampaignRecipientStatusWithAggregatesFilter<"WhatsAppCampaignRecipient"> | $Enums.CampaignRecipientStatus
    providerMessageId?: StringNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string | null
    lastAttemptAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    deliveredAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    readAt?: DateTimeNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    failureReason?: StringNullableWithAggregatesFilter<"WhatsAppCampaignRecipient"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"WhatsAppCampaignRecipient">
    createdAt?: DateTimeWithAggregatesFilter<"WhatsAppCampaignRecipient"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WhatsAppCampaignRecipient"> | Date | string
  }

  export type WhatsAppWorkspaceCreateInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceCreateManyInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppWorkspaceUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppWorkspaceUncheckedUpdateManyInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppChannelCreateInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutChannelsInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUncheckedCreateInput = {
    id?: string
    workspaceId: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutChannelsNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelCreateManyInput = {
    id?: string
    workspaceId: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppChannelUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppChannelUncheckedUpdateManyInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppContactCreateInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutContactsInput
    campaignRecipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutContactInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactUncheckedCreateInput = {
    id?: string
    workspaceId: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutContactInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactUpdateInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutContactsNestedInput
    campaignRecipients?: WhatsAppCampaignRecipientUpdateManyWithoutContactNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactUncheckedUpdateInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactCreateManyInput = {
    id?: string
    workspaceId: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppContactUpdateManyMutationInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppContactUncheckedUpdateManyInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppConversationCreateInput = {
    id?: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutConversationsInput
    channel: WhatsAppChannelCreateNestedOneWithoutConversationsInput
    contact?: WhatsAppContactCreateNestedOneWithoutConversationsInput
    messages?: WhatsAppMessageCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationUncheckedCreateInput = {
    id?: string
    workspaceId: string
    channelId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationUpdateInput = {
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutConversationsNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutConversationsNestedInput
    contact?: WhatsAppContactUpdateOneWithoutConversationsNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationCreateManyInput = {
    id?: string
    workspaceId: string
    channelId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppConversationUpdateManyMutationInput = {
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppConversationUncheckedUpdateManyInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageCreateInput = {
    id?: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutMessagesInput
    channel: WhatsAppChannelCreateNestedOneWithoutMessagesInput
    conversation: WhatsAppConversationCreateNestedOneWithoutMessagesInput
    contact?: WhatsAppContactCreateNestedOneWithoutMessagesInput
    events?: WhatsAppMessageEventCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageUncheckedCreateInput = {
    id?: string
    workspaceId: string
    channelId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: WhatsAppMessageEventUncheckedCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageUpdateInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutMessagesNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutMessagesNestedInput
    conversation?: WhatsAppConversationUpdateOneRequiredWithoutMessagesNestedInput
    contact?: WhatsAppContactUpdateOneWithoutMessagesNestedInput
    events?: WhatsAppMessageEventUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: WhatsAppMessageEventUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageCreateManyInput = {
    id?: string
    workspaceId: string
    channelId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppMessageUpdateManyMutationInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageUncheckedUpdateManyInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageEventCreateInput = {
    id?: string
    type: $Enums.MessageEventType
    providerStatus?: string | null
    payload?: InputJsonValue | null
    createdAt?: Date | string
    message: WhatsAppMessageCreateNestedOneWithoutEventsInput
  }

  export type WhatsAppMessageEventUncheckedCreateInput = {
    id?: string
    messageId: string
    type: $Enums.MessageEventType
    providerStatus?: string | null
    payload?: InputJsonValue | null
    createdAt?: Date | string
  }

  export type WhatsAppMessageEventUpdateInput = {
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: WhatsAppMessageUpdateOneRequiredWithoutEventsNestedInput
  }

  export type WhatsAppMessageEventUncheckedUpdateInput = {
    messageId?: StringFieldUpdateOperationsInput | string
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageEventCreateManyInput = {
    id?: string
    messageId: string
    type: $Enums.MessageEventType
    providerStatus?: string | null
    payload?: InputJsonValue | null
    createdAt?: Date | string
  }

  export type WhatsAppMessageEventUpdateManyMutationInput = {
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageEventUncheckedUpdateManyInput = {
    messageId?: StringFieldUpdateOperationsInput | string
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppWebhookEventCreateInput = {
    id?: string
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
    workspace?: WhatsAppWorkspaceCreateNestedOneWithoutWebhooksInput
    channel?: WhatsAppChannelCreateNestedOneWithoutWebhooksInput
  }

  export type WhatsAppWebhookEventUncheckedCreateInput = {
    id?: string
    workspaceId?: string | null
    channelId?: string | null
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type WhatsAppWebhookEventUpdateInput = {
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    workspace?: WhatsAppWorkspaceUpdateOneWithoutWebhooksNestedInput
    channel?: WhatsAppChannelUpdateOneWithoutWebhooksNestedInput
  }

  export type WhatsAppWebhookEventUncheckedUpdateInput = {
    workspaceId?: NullableStringFieldUpdateOperationsInput | string | null
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppWebhookEventCreateManyInput = {
    id?: string
    workspaceId?: string | null
    channelId?: string | null
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type WhatsAppWebhookEventUpdateManyMutationInput = {
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppWebhookEventUncheckedUpdateManyInput = {
    workspaceId?: NullableStringFieldUpdateOperationsInput | string | null
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppCampaignCreateInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutCampaignsInput
    channel?: WhatsAppChannelCreateNestedOneWithoutCampaignsInput
    recipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutCampaignInput
  }

  export type WhatsAppCampaignUncheckedCreateInput = {
    id?: string
    workspaceId: string
    channelId?: string | null
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    recipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type WhatsAppCampaignUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutCampaignsNestedInput
    channel?: WhatsAppChannelUpdateOneWithoutCampaignsNestedInput
    recipients?: WhatsAppCampaignRecipientUpdateManyWithoutCampaignNestedInput
  }

  export type WhatsAppCampaignUncheckedUpdateInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type WhatsAppCampaignCreateManyInput = {
    id?: string
    workspaceId: string
    channelId?: string | null
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignUncheckedUpdateManyInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignRecipientCreateInput = {
    id?: string
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaign: WhatsAppCampaignCreateNestedOneWithoutRecipientsInput
    contact?: WhatsAppContactCreateNestedOneWithoutCampaignRecipientsInput
  }

  export type WhatsAppCampaignRecipientUncheckedCreateInput = {
    id?: string
    campaignId: string
    contactId?: string | null
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignRecipientUpdateInput = {
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaign?: WhatsAppCampaignUpdateOneRequiredWithoutRecipientsNestedInput
    contact?: WhatsAppContactUpdateOneWithoutCampaignRecipientsNestedInput
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateInput = {
    campaignId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignRecipientCreateManyInput = {
    id?: string
    campaignId: string
    contactId?: string | null
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignRecipientUpdateManyMutationInput = {
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateManyInput = {
    campaignId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
    isSet?: boolean
  }

  export type EnumWorkspaceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkspaceStatus | EnumWorkspaceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkspaceStatusFilter<$PrismaModel> | $Enums.WorkspaceStatus
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    isSet?: boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type WhatsAppChannelListRelationFilter = {
    every?: WhatsAppChannelWhereInput
    some?: WhatsAppChannelWhereInput
    none?: WhatsAppChannelWhereInput
  }

  export type WhatsAppCampaignListRelationFilter = {
    every?: WhatsAppCampaignWhereInput
    some?: WhatsAppCampaignWhereInput
    none?: WhatsAppCampaignWhereInput
  }

  export type WhatsAppContactListRelationFilter = {
    every?: WhatsAppContactWhereInput
    some?: WhatsAppContactWhereInput
    none?: WhatsAppContactWhereInput
  }

  export type WhatsAppConversationListRelationFilter = {
    every?: WhatsAppConversationWhereInput
    some?: WhatsAppConversationWhereInput
    none?: WhatsAppConversationWhereInput
  }

  export type WhatsAppMessageListRelationFilter = {
    every?: WhatsAppMessageWhereInput
    some?: WhatsAppMessageWhereInput
    none?: WhatsAppMessageWhereInput
  }

  export type WhatsAppWebhookEventListRelationFilter = {
    every?: WhatsAppWebhookEventWhereInput
    some?: WhatsAppWebhookEventWhereInput
    none?: WhatsAppWebhookEventWhereInput
  }

  export type WhatsAppChannelOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppCampaignOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppContactOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppConversationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppWebhookEventOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppWorkspaceCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    coreOwnerUserId?: SortOrder
    timezone?: SortOrder
    status?: SortOrder
    settings?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppWorkspaceMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    coreOwnerUserId?: SortOrder
    timezone?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppWorkspaceMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    coreOwnerUserId?: SortOrder
    timezone?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type EnumWorkspaceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkspaceStatus | EnumWorkspaceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkspaceStatusWithAggregatesFilter<$PrismaModel> | $Enums.WorkspaceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWorkspaceStatusFilter<$PrismaModel>
    _max?: NestedEnumWorkspaceStatusFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumWhatsAppProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.WhatsAppProvider | EnumWhatsAppProviderFieldRefInput<$PrismaModel>
    in?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumWhatsAppProviderFilter<$PrismaModel> | $Enums.WhatsAppProvider
  }

  export type EnumChannelStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ChannelStatus | EnumChannelStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumChannelStatusFilter<$PrismaModel> | $Enums.ChannelStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
    isSet?: boolean
  }

  export type WhatsAppWorkspaceScalarRelationFilter = {
    is?: WhatsAppWorkspaceWhereInput
    isNot?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppChannelCountOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    name?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    phoneNumber?: SortOrder
    phoneNumberLabel?: SortOrder
    instanceKey?: SortOrder
    externalInstanceId?: SortOrder
    qrCode?: SortOrder
    webhookUrl?: SortOrder
    lastConnectedAt?: SortOrder
    lastDisconnectedAt?: SortOrder
    lastHeartbeatAt?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppChannelMaxOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    name?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    phoneNumber?: SortOrder
    phoneNumberLabel?: SortOrder
    instanceKey?: SortOrder
    externalInstanceId?: SortOrder
    qrCode?: SortOrder
    webhookUrl?: SortOrder
    lastConnectedAt?: SortOrder
    lastDisconnectedAt?: SortOrder
    lastHeartbeatAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppChannelMinOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    name?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    phoneNumber?: SortOrder
    phoneNumberLabel?: SortOrder
    instanceKey?: SortOrder
    externalInstanceId?: SortOrder
    qrCode?: SortOrder
    webhookUrl?: SortOrder
    lastConnectedAt?: SortOrder
    lastDisconnectedAt?: SortOrder
    lastHeartbeatAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumWhatsAppProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WhatsAppProvider | EnumWhatsAppProviderFieldRefInput<$PrismaModel>
    in?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumWhatsAppProviderWithAggregatesFilter<$PrismaModel> | $Enums.WhatsAppProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWhatsAppProviderFilter<$PrismaModel>
    _max?: NestedEnumWhatsAppProviderFilter<$PrismaModel>
  }

  export type EnumChannelStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChannelStatus | EnumChannelStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumChannelStatusWithAggregatesFilter<$PrismaModel> | $Enums.ChannelStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumChannelStatusFilter<$PrismaModel>
    _max?: NestedEnumChannelStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type WhatsAppCampaignRecipientListRelationFilter = {
    every?: WhatsAppCampaignRecipientWhereInput
    some?: WhatsAppCampaignRecipientWhereInput
    none?: WhatsAppCampaignRecipientWhereInput
  }

  export type WhatsAppCampaignRecipientOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppContactWorkspaceIdPhoneE164CompoundUniqueInput = {
    workspaceId: string
    phoneE164: string
  }

  export type WhatsAppContactCountOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    displayName?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phoneE164?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    tags?: SortOrder
    notes?: SortOrder
    coreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppContactMaxOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    displayName?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phoneE164?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    notes?: SortOrder
    coreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppContactMinOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    displayName?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phoneE164?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    notes?: SortOrder
    coreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumConversationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationStatus | EnumConversationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationStatusFilter<$PrismaModel> | $Enums.ConversationStatus
  }

  export type EnumConversationPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationPriority | EnumConversationPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationPriorityFilter<$PrismaModel> | $Enums.ConversationPriority
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type WhatsAppChannelScalarRelationFilter = {
    is?: WhatsAppChannelWhereInput
    isNot?: WhatsAppChannelWhereInput
  }

  export type WhatsAppContactNullableScalarRelationFilter = {
    is?: WhatsAppContactWhereInput | null
    isNot?: WhatsAppContactWhereInput | null
  }

  export type WhatsAppConversationCountOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    contactId?: SortOrder
    externalThreadId?: SortOrder
    subject?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    assigneeCoreUserId?: SortOrder
    ownerCoreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    lastMessageAt?: SortOrder
    lastInboundAt?: SortOrder
    lastOutboundAt?: SortOrder
    unreadCount?: SortOrder
    tags?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppConversationAvgOrderByAggregateInput = {
    unreadCount?: SortOrder
  }

  export type WhatsAppConversationMaxOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    contactId?: SortOrder
    externalThreadId?: SortOrder
    subject?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    assigneeCoreUserId?: SortOrder
    ownerCoreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    lastMessageAt?: SortOrder
    lastInboundAt?: SortOrder
    lastOutboundAt?: SortOrder
    unreadCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppConversationMinOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    contactId?: SortOrder
    externalThreadId?: SortOrder
    subject?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    assigneeCoreUserId?: SortOrder
    ownerCoreUserId?: SortOrder
    coreCrmContactPipelineId?: SortOrder
    lastMessageAt?: SortOrder
    lastInboundAt?: SortOrder
    lastOutboundAt?: SortOrder
    unreadCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppConversationSumOrderByAggregateInput = {
    unreadCount?: SortOrder
  }

  export type EnumConversationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationStatus | EnumConversationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ConversationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumConversationStatusFilter<$PrismaModel>
    _max?: NestedEnumConversationStatusFilter<$PrismaModel>
  }

  export type EnumConversationPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationPriority | EnumConversationPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationPriorityWithAggregatesFilter<$PrismaModel> | $Enums.ConversationPriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumConversationPriorityFilter<$PrismaModel>
    _max?: NestedEnumConversationPriorityFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumMessageDirectionFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageDirection | EnumMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageDirectionFilter<$PrismaModel> | $Enums.MessageDirection
  }

  export type EnumMessageKindFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageKind | EnumMessageKindFieldRefInput<$PrismaModel>
    in?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageKindFilter<$PrismaModel> | $Enums.MessageKind
  }

  export type EnumMessageStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageStatus | EnumMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageStatusFilter<$PrismaModel> | $Enums.MessageStatus
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
    isSet?: boolean
  }

  export type WhatsAppConversationScalarRelationFilter = {
    is?: WhatsAppConversationWhereInput
    isNot?: WhatsAppConversationWhereInput
  }

  export type WhatsAppMessageEventListRelationFilter = {
    every?: WhatsAppMessageEventWhereInput
    some?: WhatsAppMessageEventWhereInput
    none?: WhatsAppMessageEventWhereInput
  }

  export type WhatsAppMessageEventOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WhatsAppMessageCountOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    conversationId?: SortOrder
    contactId?: SortOrder
    providerMessageId?: SortOrder
    providerCorrelationId?: SortOrder
    direction?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    body?: SortOrder
    caption?: SortOrder
    mediaUrl?: SortOrder
    mimeType?: SortOrder
    fileName?: SortOrder
    mediaSizeBytes?: SortOrder
    quotedMessageId?: SortOrder
    sentByCoreUserId?: SortOrder
    sentByAgentId?: SortOrder
    automationRunId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failedAt?: SortOrder
    failureReason?: SortOrder
    metadata?: SortOrder
    rawPayload?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppMessageAvgOrderByAggregateInput = {
    mediaSizeBytes?: SortOrder
  }

  export type WhatsAppMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    conversationId?: SortOrder
    contactId?: SortOrder
    providerMessageId?: SortOrder
    providerCorrelationId?: SortOrder
    direction?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    body?: SortOrder
    caption?: SortOrder
    mediaUrl?: SortOrder
    mimeType?: SortOrder
    fileName?: SortOrder
    mediaSizeBytes?: SortOrder
    quotedMessageId?: SortOrder
    sentByCoreUserId?: SortOrder
    sentByAgentId?: SortOrder
    automationRunId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failedAt?: SortOrder
    failureReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppMessageMinOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    conversationId?: SortOrder
    contactId?: SortOrder
    providerMessageId?: SortOrder
    providerCorrelationId?: SortOrder
    direction?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    body?: SortOrder
    caption?: SortOrder
    mediaUrl?: SortOrder
    mimeType?: SortOrder
    fileName?: SortOrder
    mediaSizeBytes?: SortOrder
    quotedMessageId?: SortOrder
    sentByCoreUserId?: SortOrder
    sentByAgentId?: SortOrder
    automationRunId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failedAt?: SortOrder
    failureReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppMessageSumOrderByAggregateInput = {
    mediaSizeBytes?: SortOrder
  }

  export type EnumMessageDirectionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageDirection | EnumMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageDirectionWithAggregatesFilter<$PrismaModel> | $Enums.MessageDirection
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageDirectionFilter<$PrismaModel>
    _max?: NestedEnumMessageDirectionFilter<$PrismaModel>
  }

  export type EnumMessageKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageKind | EnumMessageKindFieldRefInput<$PrismaModel>
    in?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageKindWithAggregatesFilter<$PrismaModel> | $Enums.MessageKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageKindFilter<$PrismaModel>
    _max?: NestedEnumMessageKindFilter<$PrismaModel>
  }

  export type EnumMessageStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageStatus | EnumMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageStatusWithAggregatesFilter<$PrismaModel> | $Enums.MessageStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageStatusFilter<$PrismaModel>
    _max?: NestedEnumMessageStatusFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type EnumMessageEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageEventType | EnumMessageEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageEventTypeFilter<$PrismaModel> | $Enums.MessageEventType
  }

  export type WhatsAppMessageScalarRelationFilter = {
    is?: WhatsAppMessageWhereInput
    isNot?: WhatsAppMessageWhereInput
  }

  export type WhatsAppMessageEventCountOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    type?: SortOrder
    providerStatus?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
  }

  export type WhatsAppMessageEventMaxOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    type?: SortOrder
    providerStatus?: SortOrder
    createdAt?: SortOrder
  }

  export type WhatsAppMessageEventMinOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    type?: SortOrder
    providerStatus?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumMessageEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageEventType | EnumMessageEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.MessageEventType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageEventTypeFilter<$PrismaModel>
    _max?: NestedEnumMessageEventTypeFilter<$PrismaModel>
  }

  export type EnumWebhookEventStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusFilter<$PrismaModel> | $Enums.WebhookEventStatus
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
  }

  export type WhatsAppWorkspaceNullableScalarRelationFilter = {
    is?: WhatsAppWorkspaceWhereInput | null
    isNot?: WhatsAppWorkspaceWhereInput | null
  }

  export type WhatsAppChannelNullableScalarRelationFilter = {
    is?: WhatsAppChannelWhereInput | null
    isNot?: WhatsAppChannelWhereInput | null
  }

  export type WhatsAppWebhookEventCountOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    provider?: SortOrder
    eventType?: SortOrder
    externalEventId?: SortOrder
    status?: SortOrder
    payload?: SortOrder
    errorMessage?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
  }

  export type WhatsAppWebhookEventMaxOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    provider?: SortOrder
    eventType?: SortOrder
    externalEventId?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
  }

  export type WhatsAppWebhookEventMinOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    provider?: SortOrder
    eventType?: SortOrder
    externalEventId?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
  }

  export type EnumWebhookEventStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookEventStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
    _max?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumCampaignStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusFilter<$PrismaModel> | $Enums.CampaignStatus
  }

  export type EnumCampaignAudienceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignAudienceType | EnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignAudienceTypeFilter<$PrismaModel> | $Enums.CampaignAudienceType
  }

  export type WhatsAppCampaignCountOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    audienceType?: SortOrder
    audienceConfig?: SortOrder
    template?: SortOrder
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
    scheduledAt?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    createdByCoreUserId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppCampaignAvgOrderByAggregateInput = {
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
  }

  export type WhatsAppCampaignMaxOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    audienceType?: SortOrder
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
    scheduledAt?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    createdByCoreUserId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppCampaignMinOrderByAggregateInput = {
    id?: SortOrder
    workspaceId?: SortOrder
    channelId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    audienceType?: SortOrder
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
    scheduledAt?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    createdByCoreUserId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppCampaignSumOrderByAggregateInput = {
    totalRecipients?: SortOrder
    totalQueued?: SortOrder
    totalSent?: SortOrder
    totalDelivered?: SortOrder
    totalRead?: SortOrder
    totalFailed?: SortOrder
  }

  export type EnumCampaignStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusWithAggregatesFilter<$PrismaModel> | $Enums.CampaignStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignStatusFilter<$PrismaModel>
    _max?: NestedEnumCampaignStatusFilter<$PrismaModel>
  }

  export type EnumCampaignAudienceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignAudienceType | EnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignAudienceTypeWithAggregatesFilter<$PrismaModel> | $Enums.CampaignAudienceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignAudienceTypeFilter<$PrismaModel>
    _max?: NestedEnumCampaignAudienceTypeFilter<$PrismaModel>
  }

  export type EnumCampaignRecipientStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignRecipientStatus | EnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignRecipientStatusFilter<$PrismaModel> | $Enums.CampaignRecipientStatus
  }

  export type WhatsAppCampaignScalarRelationFilter = {
    is?: WhatsAppCampaignWhereInput
    isNot?: WhatsAppCampaignWhereInput
  }

  export type WhatsAppCampaignRecipientCountOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    contactId?: SortOrder
    phoneE164?: SortOrder
    displayName?: SortOrder
    status?: SortOrder
    providerMessageId?: SortOrder
    lastAttemptAt?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failureReason?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppCampaignRecipientMaxOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    contactId?: SortOrder
    phoneE164?: SortOrder
    displayName?: SortOrder
    status?: SortOrder
    providerMessageId?: SortOrder
    lastAttemptAt?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failureReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WhatsAppCampaignRecipientMinOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    contactId?: SortOrder
    phoneE164?: SortOrder
    displayName?: SortOrder
    status?: SortOrder
    providerMessageId?: SortOrder
    lastAttemptAt?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
    failureReason?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumCampaignRecipientStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignRecipientStatus | EnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignRecipientStatusWithAggregatesFilter<$PrismaModel> | $Enums.CampaignRecipientStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignRecipientStatusFilter<$PrismaModel>
    _max?: NestedEnumCampaignRecipientStatusFilter<$PrismaModel>
  }

  export type WhatsAppChannelCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppChannelCreateWithoutWorkspaceInput, WhatsAppChannelUncheckedCreateWithoutWorkspaceInput> | WhatsAppChannelCreateWithoutWorkspaceInput[] | WhatsAppChannelUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutWorkspaceInput | WhatsAppChannelCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppChannelCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
  }

  export type WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutWorkspaceInput, WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput> | WhatsAppCampaignCreateWithoutWorkspaceInput[] | WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput | WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppCampaignCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
  }

  export type WhatsAppContactCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppContactCreateWithoutWorkspaceInput, WhatsAppContactUncheckedCreateWithoutWorkspaceInput> | WhatsAppContactCreateWithoutWorkspaceInput[] | WhatsAppContactUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutWorkspaceInput | WhatsAppContactCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppContactCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
  }

  export type WhatsAppConversationCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppConversationCreateWithoutWorkspaceInput, WhatsAppConversationUncheckedCreateWithoutWorkspaceInput> | WhatsAppConversationCreateWithoutWorkspaceInput[] | WhatsAppConversationUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutWorkspaceInput | WhatsAppConversationCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppConversationCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
  }

  export type WhatsAppMessageCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppMessageCreateWithoutWorkspaceInput, WhatsAppMessageUncheckedCreateWithoutWorkspaceInput> | WhatsAppMessageCreateWithoutWorkspaceInput[] | WhatsAppMessageUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutWorkspaceInput | WhatsAppMessageCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppMessageCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput> | WhatsAppWebhookEventCreateWithoutWorkspaceInput[] | WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput | WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppWebhookEventCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
  }

  export type WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppChannelCreateWithoutWorkspaceInput, WhatsAppChannelUncheckedCreateWithoutWorkspaceInput> | WhatsAppChannelCreateWithoutWorkspaceInput[] | WhatsAppChannelUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutWorkspaceInput | WhatsAppChannelCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppChannelCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
  }

  export type WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutWorkspaceInput, WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput> | WhatsAppCampaignCreateWithoutWorkspaceInput[] | WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput | WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppCampaignCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
  }

  export type WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppContactCreateWithoutWorkspaceInput, WhatsAppContactUncheckedCreateWithoutWorkspaceInput> | WhatsAppContactCreateWithoutWorkspaceInput[] | WhatsAppContactUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutWorkspaceInput | WhatsAppContactCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppContactCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
  }

  export type WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppConversationCreateWithoutWorkspaceInput, WhatsAppConversationUncheckedCreateWithoutWorkspaceInput> | WhatsAppConversationCreateWithoutWorkspaceInput[] | WhatsAppConversationUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutWorkspaceInput | WhatsAppConversationCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppConversationCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
  }

  export type WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppMessageCreateWithoutWorkspaceInput, WhatsAppMessageUncheckedCreateWithoutWorkspaceInput> | WhatsAppMessageCreateWithoutWorkspaceInput[] | WhatsAppMessageUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutWorkspaceInput | WhatsAppMessageCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppMessageCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput> | WhatsAppWebhookEventCreateWithoutWorkspaceInput[] | WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput | WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput[]
    createMany?: WhatsAppWebhookEventCreateManyWorkspaceInputEnvelope
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
    unset?: boolean
  }

  export type EnumWorkspaceStatusFieldUpdateOperationsInput = {
    set?: $Enums.WorkspaceStatus
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppChannelCreateWithoutWorkspaceInput, WhatsAppChannelUncheckedCreateWithoutWorkspaceInput> | WhatsAppChannelCreateWithoutWorkspaceInput[] | WhatsAppChannelUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutWorkspaceInput | WhatsAppChannelCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppChannelUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppChannelUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppChannelCreateManyWorkspaceInputEnvelope
    set?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    disconnect?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    delete?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    connect?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    update?: WhatsAppChannelUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppChannelUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppChannelUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppChannelUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppChannelScalarWhereInput | WhatsAppChannelScalarWhereInput[]
  }

  export type WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutWorkspaceInput, WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput> | WhatsAppCampaignCreateWithoutWorkspaceInput[] | WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput | WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppCampaignUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppCampaignUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppCampaignCreateManyWorkspaceInputEnvelope
    set?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    disconnect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    delete?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    update?: WhatsAppCampaignUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppCampaignUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppCampaignUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppCampaignUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppCampaignScalarWhereInput | WhatsAppCampaignScalarWhereInput[]
  }

  export type WhatsAppContactUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppContactCreateWithoutWorkspaceInput, WhatsAppContactUncheckedCreateWithoutWorkspaceInput> | WhatsAppContactCreateWithoutWorkspaceInput[] | WhatsAppContactUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutWorkspaceInput | WhatsAppContactCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppContactUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppContactUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppContactCreateManyWorkspaceInputEnvelope
    set?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    disconnect?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    delete?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    connect?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    update?: WhatsAppContactUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppContactUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppContactUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppContactUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppContactScalarWhereInput | WhatsAppContactScalarWhereInput[]
  }

  export type WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutWorkspaceInput, WhatsAppConversationUncheckedCreateWithoutWorkspaceInput> | WhatsAppConversationCreateWithoutWorkspaceInput[] | WhatsAppConversationUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutWorkspaceInput | WhatsAppConversationCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppConversationUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppConversationUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppConversationCreateManyWorkspaceInputEnvelope
    set?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    disconnect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    delete?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    update?: WhatsAppConversationUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppConversationUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppConversationUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppConversationUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
  }

  export type WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutWorkspaceInput, WhatsAppMessageUncheckedCreateWithoutWorkspaceInput> | WhatsAppMessageCreateWithoutWorkspaceInput[] | WhatsAppMessageUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutWorkspaceInput | WhatsAppMessageCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppMessageUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppMessageCreateManyWorkspaceInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppMessageUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppMessageUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput> | WhatsAppWebhookEventCreateWithoutWorkspaceInput[] | WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput | WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppWebhookEventUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppWebhookEventUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppWebhookEventCreateManyWorkspaceInputEnvelope
    set?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    disconnect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    delete?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    update?: WhatsAppWebhookEventUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppWebhookEventUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppWebhookEventUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppWebhookEventUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppWebhookEventScalarWhereInput | WhatsAppWebhookEventScalarWhereInput[]
  }

  export type WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppChannelCreateWithoutWorkspaceInput, WhatsAppChannelUncheckedCreateWithoutWorkspaceInput> | WhatsAppChannelCreateWithoutWorkspaceInput[] | WhatsAppChannelUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutWorkspaceInput | WhatsAppChannelCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppChannelUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppChannelUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppChannelCreateManyWorkspaceInputEnvelope
    set?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    disconnect?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    delete?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    connect?: WhatsAppChannelWhereUniqueInput | WhatsAppChannelWhereUniqueInput[]
    update?: WhatsAppChannelUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppChannelUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppChannelUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppChannelUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppChannelScalarWhereInput | WhatsAppChannelScalarWhereInput[]
  }

  export type WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutWorkspaceInput, WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput> | WhatsAppCampaignCreateWithoutWorkspaceInput[] | WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput | WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppCampaignUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppCampaignUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppCampaignCreateManyWorkspaceInputEnvelope
    set?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    disconnect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    delete?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    update?: WhatsAppCampaignUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppCampaignUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppCampaignUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppCampaignUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppCampaignScalarWhereInput | WhatsAppCampaignScalarWhereInput[]
  }

  export type WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppContactCreateWithoutWorkspaceInput, WhatsAppContactUncheckedCreateWithoutWorkspaceInput> | WhatsAppContactCreateWithoutWorkspaceInput[] | WhatsAppContactUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutWorkspaceInput | WhatsAppContactCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppContactUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppContactUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppContactCreateManyWorkspaceInputEnvelope
    set?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    disconnect?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    delete?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    connect?: WhatsAppContactWhereUniqueInput | WhatsAppContactWhereUniqueInput[]
    update?: WhatsAppContactUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppContactUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppContactUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppContactUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppContactScalarWhereInput | WhatsAppContactScalarWhereInput[]
  }

  export type WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutWorkspaceInput, WhatsAppConversationUncheckedCreateWithoutWorkspaceInput> | WhatsAppConversationCreateWithoutWorkspaceInput[] | WhatsAppConversationUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutWorkspaceInput | WhatsAppConversationCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppConversationUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppConversationUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppConversationCreateManyWorkspaceInputEnvelope
    set?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    disconnect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    delete?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    update?: WhatsAppConversationUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppConversationUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppConversationUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppConversationUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutWorkspaceInput, WhatsAppMessageUncheckedCreateWithoutWorkspaceInput> | WhatsAppMessageCreateWithoutWorkspaceInput[] | WhatsAppMessageUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutWorkspaceInput | WhatsAppMessageCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppMessageUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppMessageCreateManyWorkspaceInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppMessageUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppMessageUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput> | WhatsAppWebhookEventCreateWithoutWorkspaceInput[] | WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput | WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput[]
    upsert?: WhatsAppWebhookEventUpsertWithWhereUniqueWithoutWorkspaceInput | WhatsAppWebhookEventUpsertWithWhereUniqueWithoutWorkspaceInput[]
    createMany?: WhatsAppWebhookEventCreateManyWorkspaceInputEnvelope
    set?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    disconnect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    delete?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    update?: WhatsAppWebhookEventUpdateWithWhereUniqueWithoutWorkspaceInput | WhatsAppWebhookEventUpdateWithWhereUniqueWithoutWorkspaceInput[]
    updateMany?: WhatsAppWebhookEventUpdateManyWithWhereWithoutWorkspaceInput | WhatsAppWebhookEventUpdateManyWithWhereWithoutWorkspaceInput[]
    deleteMany?: WhatsAppWebhookEventScalarWhereInput | WhatsAppWebhookEventScalarWhereInput[]
  }

  export type WhatsAppWorkspaceCreateNestedOneWithoutChannelsInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutChannelsInput, WhatsAppWorkspaceUncheckedCreateWithoutChannelsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutChannelsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
  }

  export type WhatsAppCampaignCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutChannelInput, WhatsAppCampaignUncheckedCreateWithoutChannelInput> | WhatsAppCampaignCreateWithoutChannelInput[] | WhatsAppCampaignUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutChannelInput | WhatsAppCampaignCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppCampaignCreateManyChannelInputEnvelope
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
  }

  export type WhatsAppConversationCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppConversationCreateWithoutChannelInput, WhatsAppConversationUncheckedCreateWithoutChannelInput> | WhatsAppConversationCreateWithoutChannelInput[] | WhatsAppConversationUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutChannelInput | WhatsAppConversationCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppConversationCreateManyChannelInputEnvelope
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
  }

  export type WhatsAppMessageCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppMessageCreateWithoutChannelInput, WhatsAppMessageUncheckedCreateWithoutChannelInput> | WhatsAppMessageCreateWithoutChannelInput[] | WhatsAppMessageUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutChannelInput | WhatsAppMessageCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppMessageCreateManyChannelInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppWebhookEventCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutChannelInput, WhatsAppWebhookEventUncheckedCreateWithoutChannelInput> | WhatsAppWebhookEventCreateWithoutChannelInput[] | WhatsAppWebhookEventUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutChannelInput | WhatsAppWebhookEventCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppWebhookEventCreateManyChannelInputEnvelope
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
  }

  export type WhatsAppCampaignUncheckedCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutChannelInput, WhatsAppCampaignUncheckedCreateWithoutChannelInput> | WhatsAppCampaignCreateWithoutChannelInput[] | WhatsAppCampaignUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutChannelInput | WhatsAppCampaignCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppCampaignCreateManyChannelInputEnvelope
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
  }

  export type WhatsAppConversationUncheckedCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppConversationCreateWithoutChannelInput, WhatsAppConversationUncheckedCreateWithoutChannelInput> | WhatsAppConversationCreateWithoutChannelInput[] | WhatsAppConversationUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutChannelInput | WhatsAppConversationCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppConversationCreateManyChannelInputEnvelope
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
  }

  export type WhatsAppMessageUncheckedCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppMessageCreateWithoutChannelInput, WhatsAppMessageUncheckedCreateWithoutChannelInput> | WhatsAppMessageCreateWithoutChannelInput[] | WhatsAppMessageUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutChannelInput | WhatsAppMessageCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppMessageCreateManyChannelInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppWebhookEventUncheckedCreateNestedManyWithoutChannelInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutChannelInput, WhatsAppWebhookEventUncheckedCreateWithoutChannelInput> | WhatsAppWebhookEventCreateWithoutChannelInput[] | WhatsAppWebhookEventUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutChannelInput | WhatsAppWebhookEventCreateOrConnectWithoutChannelInput[]
    createMany?: WhatsAppWebhookEventCreateManyChannelInputEnvelope
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
  }

  export type EnumWhatsAppProviderFieldUpdateOperationsInput = {
    set?: $Enums.WhatsAppProvider
  }

  export type EnumChannelStatusFieldUpdateOperationsInput = {
    set?: $Enums.ChannelStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
    unset?: boolean
  }

  export type WhatsAppWorkspaceUpdateOneRequiredWithoutChannelsNestedInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutChannelsInput, WhatsAppWorkspaceUncheckedCreateWithoutChannelsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutChannelsInput
    upsert?: WhatsAppWorkspaceUpsertWithoutChannelsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
    update?: XOR<XOR<WhatsAppWorkspaceUpdateToOneWithWhereWithoutChannelsInput, WhatsAppWorkspaceUpdateWithoutChannelsInput>, WhatsAppWorkspaceUncheckedUpdateWithoutChannelsInput>
  }

  export type WhatsAppCampaignUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutChannelInput, WhatsAppCampaignUncheckedCreateWithoutChannelInput> | WhatsAppCampaignCreateWithoutChannelInput[] | WhatsAppCampaignUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutChannelInput | WhatsAppCampaignCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppCampaignUpsertWithWhereUniqueWithoutChannelInput | WhatsAppCampaignUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppCampaignCreateManyChannelInputEnvelope
    set?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    disconnect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    delete?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    update?: WhatsAppCampaignUpdateWithWhereUniqueWithoutChannelInput | WhatsAppCampaignUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppCampaignUpdateManyWithWhereWithoutChannelInput | WhatsAppCampaignUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppCampaignScalarWhereInput | WhatsAppCampaignScalarWhereInput[]
  }

  export type WhatsAppConversationUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutChannelInput, WhatsAppConversationUncheckedCreateWithoutChannelInput> | WhatsAppConversationCreateWithoutChannelInput[] | WhatsAppConversationUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutChannelInput | WhatsAppConversationCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppConversationUpsertWithWhereUniqueWithoutChannelInput | WhatsAppConversationUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppConversationCreateManyChannelInputEnvelope
    set?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    disconnect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    delete?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    update?: WhatsAppConversationUpdateWithWhereUniqueWithoutChannelInput | WhatsAppConversationUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppConversationUpdateManyWithWhereWithoutChannelInput | WhatsAppConversationUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
  }

  export type WhatsAppMessageUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutChannelInput, WhatsAppMessageUncheckedCreateWithoutChannelInput> | WhatsAppMessageCreateWithoutChannelInput[] | WhatsAppMessageUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutChannelInput | WhatsAppMessageCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutChannelInput | WhatsAppMessageUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppMessageCreateManyChannelInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutChannelInput | WhatsAppMessageUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutChannelInput | WhatsAppMessageUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppWebhookEventUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutChannelInput, WhatsAppWebhookEventUncheckedCreateWithoutChannelInput> | WhatsAppWebhookEventCreateWithoutChannelInput[] | WhatsAppWebhookEventUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutChannelInput | WhatsAppWebhookEventCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppWebhookEventUpsertWithWhereUniqueWithoutChannelInput | WhatsAppWebhookEventUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppWebhookEventCreateManyChannelInputEnvelope
    set?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    disconnect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    delete?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    update?: WhatsAppWebhookEventUpdateWithWhereUniqueWithoutChannelInput | WhatsAppWebhookEventUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppWebhookEventUpdateManyWithWhereWithoutChannelInput | WhatsAppWebhookEventUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppWebhookEventScalarWhereInput | WhatsAppWebhookEventScalarWhereInput[]
  }

  export type WhatsAppCampaignUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutChannelInput, WhatsAppCampaignUncheckedCreateWithoutChannelInput> | WhatsAppCampaignCreateWithoutChannelInput[] | WhatsAppCampaignUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutChannelInput | WhatsAppCampaignCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppCampaignUpsertWithWhereUniqueWithoutChannelInput | WhatsAppCampaignUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppCampaignCreateManyChannelInputEnvelope
    set?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    disconnect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    delete?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    connect?: WhatsAppCampaignWhereUniqueInput | WhatsAppCampaignWhereUniqueInput[]
    update?: WhatsAppCampaignUpdateWithWhereUniqueWithoutChannelInput | WhatsAppCampaignUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppCampaignUpdateManyWithWhereWithoutChannelInput | WhatsAppCampaignUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppCampaignScalarWhereInput | WhatsAppCampaignScalarWhereInput[]
  }

  export type WhatsAppConversationUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutChannelInput, WhatsAppConversationUncheckedCreateWithoutChannelInput> | WhatsAppConversationCreateWithoutChannelInput[] | WhatsAppConversationUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutChannelInput | WhatsAppConversationCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppConversationUpsertWithWhereUniqueWithoutChannelInput | WhatsAppConversationUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppConversationCreateManyChannelInputEnvelope
    set?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    disconnect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    delete?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    update?: WhatsAppConversationUpdateWithWhereUniqueWithoutChannelInput | WhatsAppConversationUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppConversationUpdateManyWithWhereWithoutChannelInput | WhatsAppConversationUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutChannelInput, WhatsAppMessageUncheckedCreateWithoutChannelInput> | WhatsAppMessageCreateWithoutChannelInput[] | WhatsAppMessageUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutChannelInput | WhatsAppMessageCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutChannelInput | WhatsAppMessageUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppMessageCreateManyChannelInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutChannelInput | WhatsAppMessageUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutChannelInput | WhatsAppMessageUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: XOR<WhatsAppWebhookEventCreateWithoutChannelInput, WhatsAppWebhookEventUncheckedCreateWithoutChannelInput> | WhatsAppWebhookEventCreateWithoutChannelInput[] | WhatsAppWebhookEventUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: WhatsAppWebhookEventCreateOrConnectWithoutChannelInput | WhatsAppWebhookEventCreateOrConnectWithoutChannelInput[]
    upsert?: WhatsAppWebhookEventUpsertWithWhereUniqueWithoutChannelInput | WhatsAppWebhookEventUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: WhatsAppWebhookEventCreateManyChannelInputEnvelope
    set?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    disconnect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    delete?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    connect?: WhatsAppWebhookEventWhereUniqueInput | WhatsAppWebhookEventWhereUniqueInput[]
    update?: WhatsAppWebhookEventUpdateWithWhereUniqueWithoutChannelInput | WhatsAppWebhookEventUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: WhatsAppWebhookEventUpdateManyWithWhereWithoutChannelInput | WhatsAppWebhookEventUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: WhatsAppWebhookEventScalarWhereInput | WhatsAppWebhookEventScalarWhereInput[]
  }

  export type WhatsAppContactCreatetagsInput = {
    set: string[]
  }

  export type WhatsAppWorkspaceCreateNestedOneWithoutContactsInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutContactsInput, WhatsAppWorkspaceUncheckedCreateWithoutContactsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutContactsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
  }

  export type WhatsAppCampaignRecipientCreateNestedManyWithoutContactInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutContactInput, WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput> | WhatsAppCampaignRecipientCreateWithoutContactInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput | WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyContactInputEnvelope
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
  }

  export type WhatsAppConversationCreateNestedManyWithoutContactInput = {
    create?: XOR<WhatsAppConversationCreateWithoutContactInput, WhatsAppConversationUncheckedCreateWithoutContactInput> | WhatsAppConversationCreateWithoutContactInput[] | WhatsAppConversationUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutContactInput | WhatsAppConversationCreateOrConnectWithoutContactInput[]
    createMany?: WhatsAppConversationCreateManyContactInputEnvelope
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
  }

  export type WhatsAppMessageCreateNestedManyWithoutContactInput = {
    create?: XOR<WhatsAppMessageCreateWithoutContactInput, WhatsAppMessageUncheckedCreateWithoutContactInput> | WhatsAppMessageCreateWithoutContactInput[] | WhatsAppMessageUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutContactInput | WhatsAppMessageCreateOrConnectWithoutContactInput[]
    createMany?: WhatsAppMessageCreateManyContactInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutContactInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutContactInput, WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput> | WhatsAppCampaignRecipientCreateWithoutContactInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput | WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyContactInputEnvelope
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
  }

  export type WhatsAppConversationUncheckedCreateNestedManyWithoutContactInput = {
    create?: XOR<WhatsAppConversationCreateWithoutContactInput, WhatsAppConversationUncheckedCreateWithoutContactInput> | WhatsAppConversationCreateWithoutContactInput[] | WhatsAppConversationUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutContactInput | WhatsAppConversationCreateOrConnectWithoutContactInput[]
    createMany?: WhatsAppConversationCreateManyContactInputEnvelope
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
  }

  export type WhatsAppMessageUncheckedCreateNestedManyWithoutContactInput = {
    create?: XOR<WhatsAppMessageCreateWithoutContactInput, WhatsAppMessageUncheckedCreateWithoutContactInput> | WhatsAppMessageCreateWithoutContactInput[] | WhatsAppMessageUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutContactInput | WhatsAppMessageCreateOrConnectWithoutContactInput[]
    createMany?: WhatsAppMessageCreateManyContactInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppContactUpdatetagsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type WhatsAppWorkspaceUpdateOneRequiredWithoutContactsNestedInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutContactsInput, WhatsAppWorkspaceUncheckedCreateWithoutContactsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutContactsInput
    upsert?: WhatsAppWorkspaceUpsertWithoutContactsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
    update?: XOR<XOR<WhatsAppWorkspaceUpdateToOneWithWhereWithoutContactsInput, WhatsAppWorkspaceUpdateWithoutContactsInput>, WhatsAppWorkspaceUncheckedUpdateWithoutContactsInput>
  }

  export type WhatsAppCampaignRecipientUpdateManyWithoutContactNestedInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutContactInput, WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput> | WhatsAppCampaignRecipientCreateWithoutContactInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput | WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput[]
    upsert?: WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutContactInput | WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyContactInputEnvelope
    set?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    disconnect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    delete?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    update?: WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutContactInput | WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: WhatsAppCampaignRecipientUpdateManyWithWhereWithoutContactInput | WhatsAppCampaignRecipientUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: WhatsAppCampaignRecipientScalarWhereInput | WhatsAppCampaignRecipientScalarWhereInput[]
  }

  export type WhatsAppConversationUpdateManyWithoutContactNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutContactInput, WhatsAppConversationUncheckedCreateWithoutContactInput> | WhatsAppConversationCreateWithoutContactInput[] | WhatsAppConversationUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutContactInput | WhatsAppConversationCreateOrConnectWithoutContactInput[]
    upsert?: WhatsAppConversationUpsertWithWhereUniqueWithoutContactInput | WhatsAppConversationUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: WhatsAppConversationCreateManyContactInputEnvelope
    set?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    disconnect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    delete?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    update?: WhatsAppConversationUpdateWithWhereUniqueWithoutContactInput | WhatsAppConversationUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: WhatsAppConversationUpdateManyWithWhereWithoutContactInput | WhatsAppConversationUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
  }

  export type WhatsAppMessageUpdateManyWithoutContactNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutContactInput, WhatsAppMessageUncheckedCreateWithoutContactInput> | WhatsAppMessageCreateWithoutContactInput[] | WhatsAppMessageUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutContactInput | WhatsAppMessageCreateOrConnectWithoutContactInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutContactInput | WhatsAppMessageUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: WhatsAppMessageCreateManyContactInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutContactInput | WhatsAppMessageUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutContactInput | WhatsAppMessageUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactNestedInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutContactInput, WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput> | WhatsAppCampaignRecipientCreateWithoutContactInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput | WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput[]
    upsert?: WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutContactInput | WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyContactInputEnvelope
    set?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    disconnect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    delete?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    update?: WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutContactInput | WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: WhatsAppCampaignRecipientUpdateManyWithWhereWithoutContactInput | WhatsAppCampaignRecipientUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: WhatsAppCampaignRecipientScalarWhereInput | WhatsAppCampaignRecipientScalarWhereInput[]
  }

  export type WhatsAppConversationUncheckedUpdateManyWithoutContactNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutContactInput, WhatsAppConversationUncheckedCreateWithoutContactInput> | WhatsAppConversationCreateWithoutContactInput[] | WhatsAppConversationUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutContactInput | WhatsAppConversationCreateOrConnectWithoutContactInput[]
    upsert?: WhatsAppConversationUpsertWithWhereUniqueWithoutContactInput | WhatsAppConversationUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: WhatsAppConversationCreateManyContactInputEnvelope
    set?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    disconnect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    delete?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    connect?: WhatsAppConversationWhereUniqueInput | WhatsAppConversationWhereUniqueInput[]
    update?: WhatsAppConversationUpdateWithWhereUniqueWithoutContactInput | WhatsAppConversationUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: WhatsAppConversationUpdateManyWithWhereWithoutContactInput | WhatsAppConversationUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutContactNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutContactInput, WhatsAppMessageUncheckedCreateWithoutContactInput> | WhatsAppMessageCreateWithoutContactInput[] | WhatsAppMessageUncheckedCreateWithoutContactInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutContactInput | WhatsAppMessageCreateOrConnectWithoutContactInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutContactInput | WhatsAppMessageUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: WhatsAppMessageCreateManyContactInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutContactInput | WhatsAppMessageUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutContactInput | WhatsAppMessageUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppConversationCreatetagsInput = {
    set: string[]
  }

  export type WhatsAppWorkspaceCreateNestedOneWithoutConversationsInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutConversationsInput, WhatsAppWorkspaceUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutConversationsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
  }

  export type WhatsAppChannelCreateNestedOneWithoutConversationsInput = {
    create?: XOR<WhatsAppChannelCreateWithoutConversationsInput, WhatsAppChannelUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutConversationsInput
    connect?: WhatsAppChannelWhereUniqueInput
  }

  export type WhatsAppContactCreateNestedOneWithoutConversationsInput = {
    create?: XOR<WhatsAppContactCreateWithoutConversationsInput, WhatsAppContactUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutConversationsInput
    connect?: WhatsAppContactWhereUniqueInput
  }

  export type WhatsAppMessageCreateNestedManyWithoutConversationInput = {
    create?: XOR<WhatsAppMessageCreateWithoutConversationInput, WhatsAppMessageUncheckedCreateWithoutConversationInput> | WhatsAppMessageCreateWithoutConversationInput[] | WhatsAppMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutConversationInput | WhatsAppMessageCreateOrConnectWithoutConversationInput[]
    createMany?: WhatsAppMessageCreateManyConversationInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type WhatsAppMessageUncheckedCreateNestedManyWithoutConversationInput = {
    create?: XOR<WhatsAppMessageCreateWithoutConversationInput, WhatsAppMessageUncheckedCreateWithoutConversationInput> | WhatsAppMessageCreateWithoutConversationInput[] | WhatsAppMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutConversationInput | WhatsAppMessageCreateOrConnectWithoutConversationInput[]
    createMany?: WhatsAppMessageCreateManyConversationInputEnvelope
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
  }

  export type EnumConversationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ConversationStatus
  }

  export type EnumConversationPriorityFieldUpdateOperationsInput = {
    set?: $Enums.ConversationPriority
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WhatsAppConversationUpdatetagsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type WhatsAppWorkspaceUpdateOneRequiredWithoutConversationsNestedInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutConversationsInput, WhatsAppWorkspaceUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutConversationsInput
    upsert?: WhatsAppWorkspaceUpsertWithoutConversationsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
    update?: XOR<XOR<WhatsAppWorkspaceUpdateToOneWithWhereWithoutConversationsInput, WhatsAppWorkspaceUpdateWithoutConversationsInput>, WhatsAppWorkspaceUncheckedUpdateWithoutConversationsInput>
  }

  export type WhatsAppChannelUpdateOneRequiredWithoutConversationsNestedInput = {
    create?: XOR<WhatsAppChannelCreateWithoutConversationsInput, WhatsAppChannelUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutConversationsInput
    upsert?: WhatsAppChannelUpsertWithoutConversationsInput
    connect?: WhatsAppChannelWhereUniqueInput
    update?: XOR<XOR<WhatsAppChannelUpdateToOneWithWhereWithoutConversationsInput, WhatsAppChannelUpdateWithoutConversationsInput>, WhatsAppChannelUncheckedUpdateWithoutConversationsInput>
  }

  export type WhatsAppContactUpdateOneWithoutConversationsNestedInput = {
    create?: XOR<WhatsAppContactCreateWithoutConversationsInput, WhatsAppContactUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutConversationsInput
    upsert?: WhatsAppContactUpsertWithoutConversationsInput
    disconnect?: boolean
    delete?: WhatsAppContactWhereInput | boolean
    connect?: WhatsAppContactWhereUniqueInput
    update?: XOR<XOR<WhatsAppContactUpdateToOneWithWhereWithoutConversationsInput, WhatsAppContactUpdateWithoutConversationsInput>, WhatsAppContactUncheckedUpdateWithoutConversationsInput>
  }

  export type WhatsAppMessageUpdateManyWithoutConversationNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutConversationInput, WhatsAppMessageUncheckedCreateWithoutConversationInput> | WhatsAppMessageCreateWithoutConversationInput[] | WhatsAppMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutConversationInput | WhatsAppMessageCreateOrConnectWithoutConversationInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutConversationInput | WhatsAppMessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: WhatsAppMessageCreateManyConversationInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutConversationInput | WhatsAppMessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutConversationInput | WhatsAppMessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutConversationNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutConversationInput, WhatsAppMessageUncheckedCreateWithoutConversationInput> | WhatsAppMessageCreateWithoutConversationInput[] | WhatsAppMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutConversationInput | WhatsAppMessageCreateOrConnectWithoutConversationInput[]
    upsert?: WhatsAppMessageUpsertWithWhereUniqueWithoutConversationInput | WhatsAppMessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: WhatsAppMessageCreateManyConversationInputEnvelope
    set?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    disconnect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    delete?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    connect?: WhatsAppMessageWhereUniqueInput | WhatsAppMessageWhereUniqueInput[]
    update?: WhatsAppMessageUpdateWithWhereUniqueWithoutConversationInput | WhatsAppMessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: WhatsAppMessageUpdateManyWithWhereWithoutConversationInput | WhatsAppMessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
  }

  export type WhatsAppWorkspaceCreateNestedOneWithoutMessagesInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutMessagesInput, WhatsAppWorkspaceUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutMessagesInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
  }

  export type WhatsAppChannelCreateNestedOneWithoutMessagesInput = {
    create?: XOR<WhatsAppChannelCreateWithoutMessagesInput, WhatsAppChannelUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutMessagesInput
    connect?: WhatsAppChannelWhereUniqueInput
  }

  export type WhatsAppConversationCreateNestedOneWithoutMessagesInput = {
    create?: XOR<WhatsAppConversationCreateWithoutMessagesInput, WhatsAppConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutMessagesInput
    connect?: WhatsAppConversationWhereUniqueInput
  }

  export type WhatsAppContactCreateNestedOneWithoutMessagesInput = {
    create?: XOR<WhatsAppContactCreateWithoutMessagesInput, WhatsAppContactUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutMessagesInput
    connect?: WhatsAppContactWhereUniqueInput
  }

  export type WhatsAppMessageEventCreateNestedManyWithoutMessageInput = {
    create?: XOR<WhatsAppMessageEventCreateWithoutMessageInput, WhatsAppMessageEventUncheckedCreateWithoutMessageInput> | WhatsAppMessageEventCreateWithoutMessageInput[] | WhatsAppMessageEventUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: WhatsAppMessageEventCreateOrConnectWithoutMessageInput | WhatsAppMessageEventCreateOrConnectWithoutMessageInput[]
    createMany?: WhatsAppMessageEventCreateManyMessageInputEnvelope
    connect?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
  }

  export type WhatsAppMessageEventUncheckedCreateNestedManyWithoutMessageInput = {
    create?: XOR<WhatsAppMessageEventCreateWithoutMessageInput, WhatsAppMessageEventUncheckedCreateWithoutMessageInput> | WhatsAppMessageEventCreateWithoutMessageInput[] | WhatsAppMessageEventUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: WhatsAppMessageEventCreateOrConnectWithoutMessageInput | WhatsAppMessageEventCreateOrConnectWithoutMessageInput[]
    createMany?: WhatsAppMessageEventCreateManyMessageInputEnvelope
    connect?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
  }

  export type EnumMessageDirectionFieldUpdateOperationsInput = {
    set?: $Enums.MessageDirection
  }

  export type EnumMessageKindFieldUpdateOperationsInput = {
    set?: $Enums.MessageKind
  }

  export type EnumMessageStatusFieldUpdateOperationsInput = {
    set?: $Enums.MessageStatus
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
    unset?: boolean
  }

  export type WhatsAppWorkspaceUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutMessagesInput, WhatsAppWorkspaceUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutMessagesInput
    upsert?: WhatsAppWorkspaceUpsertWithoutMessagesInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
    update?: XOR<XOR<WhatsAppWorkspaceUpdateToOneWithWhereWithoutMessagesInput, WhatsAppWorkspaceUpdateWithoutMessagesInput>, WhatsAppWorkspaceUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppChannelUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<WhatsAppChannelCreateWithoutMessagesInput, WhatsAppChannelUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutMessagesInput
    upsert?: WhatsAppChannelUpsertWithoutMessagesInput
    connect?: WhatsAppChannelWhereUniqueInput
    update?: XOR<XOR<WhatsAppChannelUpdateToOneWithWhereWithoutMessagesInput, WhatsAppChannelUpdateWithoutMessagesInput>, WhatsAppChannelUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppConversationUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<WhatsAppConversationCreateWithoutMessagesInput, WhatsAppConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppConversationCreateOrConnectWithoutMessagesInput
    upsert?: WhatsAppConversationUpsertWithoutMessagesInput
    connect?: WhatsAppConversationWhereUniqueInput
    update?: XOR<XOR<WhatsAppConversationUpdateToOneWithWhereWithoutMessagesInput, WhatsAppConversationUpdateWithoutMessagesInput>, WhatsAppConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppContactUpdateOneWithoutMessagesNestedInput = {
    create?: XOR<WhatsAppContactCreateWithoutMessagesInput, WhatsAppContactUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutMessagesInput
    upsert?: WhatsAppContactUpsertWithoutMessagesInput
    disconnect?: boolean
    delete?: WhatsAppContactWhereInput | boolean
    connect?: WhatsAppContactWhereUniqueInput
    update?: XOR<XOR<WhatsAppContactUpdateToOneWithWhereWithoutMessagesInput, WhatsAppContactUpdateWithoutMessagesInput>, WhatsAppContactUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppMessageEventUpdateManyWithoutMessageNestedInput = {
    create?: XOR<WhatsAppMessageEventCreateWithoutMessageInput, WhatsAppMessageEventUncheckedCreateWithoutMessageInput> | WhatsAppMessageEventCreateWithoutMessageInput[] | WhatsAppMessageEventUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: WhatsAppMessageEventCreateOrConnectWithoutMessageInput | WhatsAppMessageEventCreateOrConnectWithoutMessageInput[]
    upsert?: WhatsAppMessageEventUpsertWithWhereUniqueWithoutMessageInput | WhatsAppMessageEventUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: WhatsAppMessageEventCreateManyMessageInputEnvelope
    set?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    disconnect?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    delete?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    connect?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    update?: WhatsAppMessageEventUpdateWithWhereUniqueWithoutMessageInput | WhatsAppMessageEventUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: WhatsAppMessageEventUpdateManyWithWhereWithoutMessageInput | WhatsAppMessageEventUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: WhatsAppMessageEventScalarWhereInput | WhatsAppMessageEventScalarWhereInput[]
  }

  export type WhatsAppMessageEventUncheckedUpdateManyWithoutMessageNestedInput = {
    create?: XOR<WhatsAppMessageEventCreateWithoutMessageInput, WhatsAppMessageEventUncheckedCreateWithoutMessageInput> | WhatsAppMessageEventCreateWithoutMessageInput[] | WhatsAppMessageEventUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: WhatsAppMessageEventCreateOrConnectWithoutMessageInput | WhatsAppMessageEventCreateOrConnectWithoutMessageInput[]
    upsert?: WhatsAppMessageEventUpsertWithWhereUniqueWithoutMessageInput | WhatsAppMessageEventUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: WhatsAppMessageEventCreateManyMessageInputEnvelope
    set?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    disconnect?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    delete?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    connect?: WhatsAppMessageEventWhereUniqueInput | WhatsAppMessageEventWhereUniqueInput[]
    update?: WhatsAppMessageEventUpdateWithWhereUniqueWithoutMessageInput | WhatsAppMessageEventUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: WhatsAppMessageEventUpdateManyWithWhereWithoutMessageInput | WhatsAppMessageEventUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: WhatsAppMessageEventScalarWhereInput | WhatsAppMessageEventScalarWhereInput[]
  }

  export type WhatsAppMessageCreateNestedOneWithoutEventsInput = {
    create?: XOR<WhatsAppMessageCreateWithoutEventsInput, WhatsAppMessageUncheckedCreateWithoutEventsInput>
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutEventsInput
    connect?: WhatsAppMessageWhereUniqueInput
  }

  export type EnumMessageEventTypeFieldUpdateOperationsInput = {
    set?: $Enums.MessageEventType
  }

  export type WhatsAppMessageUpdateOneRequiredWithoutEventsNestedInput = {
    create?: XOR<WhatsAppMessageCreateWithoutEventsInput, WhatsAppMessageUncheckedCreateWithoutEventsInput>
    connectOrCreate?: WhatsAppMessageCreateOrConnectWithoutEventsInput
    upsert?: WhatsAppMessageUpsertWithoutEventsInput
    connect?: WhatsAppMessageWhereUniqueInput
    update?: XOR<XOR<WhatsAppMessageUpdateToOneWithWhereWithoutEventsInput, WhatsAppMessageUpdateWithoutEventsInput>, WhatsAppMessageUncheckedUpdateWithoutEventsInput>
  }

  export type WhatsAppWorkspaceCreateNestedOneWithoutWebhooksInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutWebhooksInput, WhatsAppWorkspaceUncheckedCreateWithoutWebhooksInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutWebhooksInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
  }

  export type WhatsAppChannelCreateNestedOneWithoutWebhooksInput = {
    create?: XOR<WhatsAppChannelCreateWithoutWebhooksInput, WhatsAppChannelUncheckedCreateWithoutWebhooksInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutWebhooksInput
    connect?: WhatsAppChannelWhereUniqueInput
  }

  export type EnumWebhookEventStatusFieldUpdateOperationsInput = {
    set?: $Enums.WebhookEventStatus
  }

  export type WhatsAppWorkspaceUpdateOneWithoutWebhooksNestedInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutWebhooksInput, WhatsAppWorkspaceUncheckedCreateWithoutWebhooksInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutWebhooksInput
    upsert?: WhatsAppWorkspaceUpsertWithoutWebhooksInput
    disconnect?: boolean
    delete?: WhatsAppWorkspaceWhereInput | boolean
    connect?: WhatsAppWorkspaceWhereUniqueInput
    update?: XOR<XOR<WhatsAppWorkspaceUpdateToOneWithWhereWithoutWebhooksInput, WhatsAppWorkspaceUpdateWithoutWebhooksInput>, WhatsAppWorkspaceUncheckedUpdateWithoutWebhooksInput>
  }

  export type WhatsAppChannelUpdateOneWithoutWebhooksNestedInput = {
    create?: XOR<WhatsAppChannelCreateWithoutWebhooksInput, WhatsAppChannelUncheckedCreateWithoutWebhooksInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutWebhooksInput
    upsert?: WhatsAppChannelUpsertWithoutWebhooksInput
    disconnect?: boolean
    delete?: WhatsAppChannelWhereInput | boolean
    connect?: WhatsAppChannelWhereUniqueInput
    update?: XOR<XOR<WhatsAppChannelUpdateToOneWithWhereWithoutWebhooksInput, WhatsAppChannelUpdateWithoutWebhooksInput>, WhatsAppChannelUncheckedUpdateWithoutWebhooksInput>
  }

  export type WhatsAppWorkspaceCreateNestedOneWithoutCampaignsInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutCampaignsInput, WhatsAppWorkspaceUncheckedCreateWithoutCampaignsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutCampaignsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
  }

  export type WhatsAppChannelCreateNestedOneWithoutCampaignsInput = {
    create?: XOR<WhatsAppChannelCreateWithoutCampaignsInput, WhatsAppChannelUncheckedCreateWithoutCampaignsInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutCampaignsInput
    connect?: WhatsAppChannelWhereUniqueInput
  }

  export type WhatsAppCampaignRecipientCreateNestedManyWithoutCampaignInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput> | WhatsAppCampaignRecipientCreateWithoutCampaignInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput | WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyCampaignInputEnvelope
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
  }

  export type WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutCampaignInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput> | WhatsAppCampaignRecipientCreateWithoutCampaignInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput | WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyCampaignInputEnvelope
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
  }

  export type EnumCampaignStatusFieldUpdateOperationsInput = {
    set?: $Enums.CampaignStatus
  }

  export type EnumCampaignAudienceTypeFieldUpdateOperationsInput = {
    set?: $Enums.CampaignAudienceType
  }

  export type WhatsAppWorkspaceUpdateOneRequiredWithoutCampaignsNestedInput = {
    create?: XOR<WhatsAppWorkspaceCreateWithoutCampaignsInput, WhatsAppWorkspaceUncheckedCreateWithoutCampaignsInput>
    connectOrCreate?: WhatsAppWorkspaceCreateOrConnectWithoutCampaignsInput
    upsert?: WhatsAppWorkspaceUpsertWithoutCampaignsInput
    connect?: WhatsAppWorkspaceWhereUniqueInput
    update?: XOR<XOR<WhatsAppWorkspaceUpdateToOneWithWhereWithoutCampaignsInput, WhatsAppWorkspaceUpdateWithoutCampaignsInput>, WhatsAppWorkspaceUncheckedUpdateWithoutCampaignsInput>
  }

  export type WhatsAppChannelUpdateOneWithoutCampaignsNestedInput = {
    create?: XOR<WhatsAppChannelCreateWithoutCampaignsInput, WhatsAppChannelUncheckedCreateWithoutCampaignsInput>
    connectOrCreate?: WhatsAppChannelCreateOrConnectWithoutCampaignsInput
    upsert?: WhatsAppChannelUpsertWithoutCampaignsInput
    disconnect?: boolean
    delete?: WhatsAppChannelWhereInput | boolean
    connect?: WhatsAppChannelWhereUniqueInput
    update?: XOR<XOR<WhatsAppChannelUpdateToOneWithWhereWithoutCampaignsInput, WhatsAppChannelUpdateWithoutCampaignsInput>, WhatsAppChannelUncheckedUpdateWithoutCampaignsInput>
  }

  export type WhatsAppCampaignRecipientUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput> | WhatsAppCampaignRecipientCreateWithoutCampaignInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput | WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput[]
    upsert?: WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutCampaignInput | WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyCampaignInputEnvelope
    set?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    disconnect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    delete?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    update?: WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutCampaignInput | WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: WhatsAppCampaignRecipientUpdateManyWithWhereWithoutCampaignInput | WhatsAppCampaignRecipientUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: WhatsAppCampaignRecipientScalarWhereInput | WhatsAppCampaignRecipientScalarWhereInput[]
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<WhatsAppCampaignRecipientCreateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput> | WhatsAppCampaignRecipientCreateWithoutCampaignInput[] | WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput | WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput[]
    upsert?: WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutCampaignInput | WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: WhatsAppCampaignRecipientCreateManyCampaignInputEnvelope
    set?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    disconnect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    delete?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    connect?: WhatsAppCampaignRecipientWhereUniqueInput | WhatsAppCampaignRecipientWhereUniqueInput[]
    update?: WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutCampaignInput | WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: WhatsAppCampaignRecipientUpdateManyWithWhereWithoutCampaignInput | WhatsAppCampaignRecipientUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: WhatsAppCampaignRecipientScalarWhereInput | WhatsAppCampaignRecipientScalarWhereInput[]
  }

  export type WhatsAppCampaignCreateNestedOneWithoutRecipientsInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutRecipientsInput, WhatsAppCampaignUncheckedCreateWithoutRecipientsInput>
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutRecipientsInput
    connect?: WhatsAppCampaignWhereUniqueInput
  }

  export type WhatsAppContactCreateNestedOneWithoutCampaignRecipientsInput = {
    create?: XOR<WhatsAppContactCreateWithoutCampaignRecipientsInput, WhatsAppContactUncheckedCreateWithoutCampaignRecipientsInput>
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutCampaignRecipientsInput
    connect?: WhatsAppContactWhereUniqueInput
  }

  export type EnumCampaignRecipientStatusFieldUpdateOperationsInput = {
    set?: $Enums.CampaignRecipientStatus
  }

  export type WhatsAppCampaignUpdateOneRequiredWithoutRecipientsNestedInput = {
    create?: XOR<WhatsAppCampaignCreateWithoutRecipientsInput, WhatsAppCampaignUncheckedCreateWithoutRecipientsInput>
    connectOrCreate?: WhatsAppCampaignCreateOrConnectWithoutRecipientsInput
    upsert?: WhatsAppCampaignUpsertWithoutRecipientsInput
    connect?: WhatsAppCampaignWhereUniqueInput
    update?: XOR<XOR<WhatsAppCampaignUpdateToOneWithWhereWithoutRecipientsInput, WhatsAppCampaignUpdateWithoutRecipientsInput>, WhatsAppCampaignUncheckedUpdateWithoutRecipientsInput>
  }

  export type WhatsAppContactUpdateOneWithoutCampaignRecipientsNestedInput = {
    create?: XOR<WhatsAppContactCreateWithoutCampaignRecipientsInput, WhatsAppContactUncheckedCreateWithoutCampaignRecipientsInput>
    connectOrCreate?: WhatsAppContactCreateOrConnectWithoutCampaignRecipientsInput
    upsert?: WhatsAppContactUpsertWithoutCampaignRecipientsInput
    disconnect?: boolean
    delete?: WhatsAppContactWhereInput | boolean
    connect?: WhatsAppContactWhereUniqueInput
    update?: XOR<XOR<WhatsAppContactUpdateToOneWithWhereWithoutCampaignRecipientsInput, WhatsAppContactUpdateWithoutCampaignRecipientsInput>, WhatsAppContactUncheckedUpdateWithoutCampaignRecipientsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
    isSet?: boolean
  }

  export type NestedEnumWorkspaceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkspaceStatus | EnumWorkspaceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkspaceStatusFilter<$PrismaModel> | $Enums.WorkspaceStatus
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
    isSet?: boolean
  }

  export type NestedEnumWorkspaceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WorkspaceStatus | EnumWorkspaceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WorkspaceStatus[] | ListEnumWorkspaceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWorkspaceStatusWithAggregatesFilter<$PrismaModel> | $Enums.WorkspaceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWorkspaceStatusFilter<$PrismaModel>
    _max?: NestedEnumWorkspaceStatusFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    isSet?: boolean
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumWhatsAppProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.WhatsAppProvider | EnumWhatsAppProviderFieldRefInput<$PrismaModel>
    in?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumWhatsAppProviderFilter<$PrismaModel> | $Enums.WhatsAppProvider
  }

  export type NestedEnumChannelStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ChannelStatus | EnumChannelStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumChannelStatusFilter<$PrismaModel> | $Enums.ChannelStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
    isSet?: boolean
  }

  export type NestedEnumWhatsAppProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WhatsAppProvider | EnumWhatsAppProviderFieldRefInput<$PrismaModel>
    in?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.WhatsAppProvider[] | ListEnumWhatsAppProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumWhatsAppProviderWithAggregatesFilter<$PrismaModel> | $Enums.WhatsAppProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWhatsAppProviderFilter<$PrismaModel>
    _max?: NestedEnumWhatsAppProviderFilter<$PrismaModel>
  }

  export type NestedEnumChannelStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChannelStatus | EnumChannelStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ChannelStatus[] | ListEnumChannelStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumChannelStatusWithAggregatesFilter<$PrismaModel> | $Enums.ChannelStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumChannelStatusFilter<$PrismaModel>
    _max?: NestedEnumChannelStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedEnumConversationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationStatus | EnumConversationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationStatusFilter<$PrismaModel> | $Enums.ConversationStatus
  }

  export type NestedEnumConversationPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationPriority | EnumConversationPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationPriorityFilter<$PrismaModel> | $Enums.ConversationPriority
  }

  export type NestedEnumConversationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationStatus | EnumConversationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationStatus[] | ListEnumConversationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ConversationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumConversationStatusFilter<$PrismaModel>
    _max?: NestedEnumConversationStatusFilter<$PrismaModel>
  }

  export type NestedEnumConversationPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ConversationPriority | EnumConversationPriorityFieldRefInput<$PrismaModel>
    in?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ConversationPriority[] | ListEnumConversationPriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumConversationPriorityWithAggregatesFilter<$PrismaModel> | $Enums.ConversationPriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumConversationPriorityFilter<$PrismaModel>
    _max?: NestedEnumConversationPriorityFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumMessageDirectionFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageDirection | EnumMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageDirectionFilter<$PrismaModel> | $Enums.MessageDirection
  }

  export type NestedEnumMessageKindFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageKind | EnumMessageKindFieldRefInput<$PrismaModel>
    in?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageKindFilter<$PrismaModel> | $Enums.MessageKind
  }

  export type NestedEnumMessageStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageStatus | EnumMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageStatusFilter<$PrismaModel> | $Enums.MessageStatus
  }

  export type NestedEnumMessageDirectionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageDirection | EnumMessageDirectionFieldRefInput<$PrismaModel>
    in?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageDirection[] | ListEnumMessageDirectionFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageDirectionWithAggregatesFilter<$PrismaModel> | $Enums.MessageDirection
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageDirectionFilter<$PrismaModel>
    _max?: NestedEnumMessageDirectionFilter<$PrismaModel>
  }

  export type NestedEnumMessageKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageKind | EnumMessageKindFieldRefInput<$PrismaModel>
    in?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageKind[] | ListEnumMessageKindFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageKindWithAggregatesFilter<$PrismaModel> | $Enums.MessageKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageKindFilter<$PrismaModel>
    _max?: NestedEnumMessageKindFilter<$PrismaModel>
  }

  export type NestedEnumMessageStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageStatus | EnumMessageStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageStatus[] | ListEnumMessageStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageStatusWithAggregatesFilter<$PrismaModel> | $Enums.MessageStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageStatusFilter<$PrismaModel>
    _max?: NestedEnumMessageStatusFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
    isSet?: boolean
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
    isSet?: boolean
  }

  export type NestedEnumMessageEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageEventType | EnumMessageEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageEventTypeFilter<$PrismaModel> | $Enums.MessageEventType
  }

  export type NestedEnumMessageEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MessageEventType | EnumMessageEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MessageEventType[] | ListEnumMessageEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMessageEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.MessageEventType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMessageEventTypeFilter<$PrismaModel>
    _max?: NestedEnumMessageEventTypeFilter<$PrismaModel>
  }

  export type NestedEnumWebhookEventStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusFilter<$PrismaModel> | $Enums.WebhookEventStatus
  }

  export type NestedEnumWebhookEventStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookEventStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
    _max?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
  }

  export type NestedEnumCampaignStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusFilter<$PrismaModel> | $Enums.CampaignStatus
  }

  export type NestedEnumCampaignAudienceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignAudienceType | EnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignAudienceTypeFilter<$PrismaModel> | $Enums.CampaignAudienceType
  }

  export type NestedEnumCampaignStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignStatus | EnumCampaignStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignStatus[] | ListEnumCampaignStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignStatusWithAggregatesFilter<$PrismaModel> | $Enums.CampaignStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignStatusFilter<$PrismaModel>
    _max?: NestedEnumCampaignStatusFilter<$PrismaModel>
  }

  export type NestedEnumCampaignAudienceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignAudienceType | EnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignAudienceType[] | ListEnumCampaignAudienceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignAudienceTypeWithAggregatesFilter<$PrismaModel> | $Enums.CampaignAudienceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignAudienceTypeFilter<$PrismaModel>
    _max?: NestedEnumCampaignAudienceTypeFilter<$PrismaModel>
  }

  export type NestedEnumCampaignRecipientStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignRecipientStatus | EnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignRecipientStatusFilter<$PrismaModel> | $Enums.CampaignRecipientStatus
  }

  export type NestedEnumCampaignRecipientStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CampaignRecipientStatus | EnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CampaignRecipientStatus[] | ListEnumCampaignRecipientStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCampaignRecipientStatusWithAggregatesFilter<$PrismaModel> | $Enums.CampaignRecipientStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCampaignRecipientStatusFilter<$PrismaModel>
    _max?: NestedEnumCampaignRecipientStatusFilter<$PrismaModel>
  }

  export type WhatsAppChannelCreateWithoutWorkspaceInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUncheckedCreateWithoutWorkspaceInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelCreateOrConnectWithoutWorkspaceInput = {
    where: WhatsAppChannelWhereUniqueInput
    create: XOR<WhatsAppChannelCreateWithoutWorkspaceInput, WhatsAppChannelUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppChannelCreateManyWorkspaceInputEnvelope = {
    data: WhatsAppChannelCreateManyWorkspaceInput | WhatsAppChannelCreateManyWorkspaceInput[]
  }

  export type WhatsAppCampaignCreateWithoutWorkspaceInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channel?: WhatsAppChannelCreateNestedOneWithoutCampaignsInput
    recipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutCampaignInput
  }

  export type WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput = {
    id?: string
    channelId?: string | null
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    recipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type WhatsAppCampaignCreateOrConnectWithoutWorkspaceInput = {
    where: WhatsAppCampaignWhereUniqueInput
    create: XOR<WhatsAppCampaignCreateWithoutWorkspaceInput, WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppCampaignCreateManyWorkspaceInputEnvelope = {
    data: WhatsAppCampaignCreateManyWorkspaceInput | WhatsAppCampaignCreateManyWorkspaceInput[]
  }

  export type WhatsAppContactCreateWithoutWorkspaceInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaignRecipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutContactInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactUncheckedCreateWithoutWorkspaceInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutContactInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactCreateOrConnectWithoutWorkspaceInput = {
    where: WhatsAppContactWhereUniqueInput
    create: XOR<WhatsAppContactCreateWithoutWorkspaceInput, WhatsAppContactUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppContactCreateManyWorkspaceInputEnvelope = {
    data: WhatsAppContactCreateManyWorkspaceInput | WhatsAppContactCreateManyWorkspaceInput[]
  }

  export type WhatsAppConversationCreateWithoutWorkspaceInput = {
    id?: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channel: WhatsAppChannelCreateNestedOneWithoutConversationsInput
    contact?: WhatsAppContactCreateNestedOneWithoutConversationsInput
    messages?: WhatsAppMessageCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationUncheckedCreateWithoutWorkspaceInput = {
    id?: string
    channelId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationCreateOrConnectWithoutWorkspaceInput = {
    where: WhatsAppConversationWhereUniqueInput
    create: XOR<WhatsAppConversationCreateWithoutWorkspaceInput, WhatsAppConversationUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppConversationCreateManyWorkspaceInputEnvelope = {
    data: WhatsAppConversationCreateManyWorkspaceInput | WhatsAppConversationCreateManyWorkspaceInput[]
  }

  export type WhatsAppMessageCreateWithoutWorkspaceInput = {
    id?: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channel: WhatsAppChannelCreateNestedOneWithoutMessagesInput
    conversation: WhatsAppConversationCreateNestedOneWithoutMessagesInput
    contact?: WhatsAppContactCreateNestedOneWithoutMessagesInput
    events?: WhatsAppMessageEventCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageUncheckedCreateWithoutWorkspaceInput = {
    id?: string
    channelId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: WhatsAppMessageEventUncheckedCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageCreateOrConnectWithoutWorkspaceInput = {
    where: WhatsAppMessageWhereUniqueInput
    create: XOR<WhatsAppMessageCreateWithoutWorkspaceInput, WhatsAppMessageUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppMessageCreateManyWorkspaceInputEnvelope = {
    data: WhatsAppMessageCreateManyWorkspaceInput | WhatsAppMessageCreateManyWorkspaceInput[]
  }

  export type WhatsAppWebhookEventCreateWithoutWorkspaceInput = {
    id?: string
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
    channel?: WhatsAppChannelCreateNestedOneWithoutWebhooksInput
  }

  export type WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput = {
    id?: string
    channelId?: string | null
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type WhatsAppWebhookEventCreateOrConnectWithoutWorkspaceInput = {
    where: WhatsAppWebhookEventWhereUniqueInput
    create: XOR<WhatsAppWebhookEventCreateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppWebhookEventCreateManyWorkspaceInputEnvelope = {
    data: WhatsAppWebhookEventCreateManyWorkspaceInput | WhatsAppWebhookEventCreateManyWorkspaceInput[]
  }

  export type WhatsAppChannelUpsertWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppChannelWhereUniqueInput
    update: XOR<WhatsAppChannelUpdateWithoutWorkspaceInput, WhatsAppChannelUncheckedUpdateWithoutWorkspaceInput>
    create: XOR<WhatsAppChannelCreateWithoutWorkspaceInput, WhatsAppChannelUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppChannelUpdateWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppChannelWhereUniqueInput
    data: XOR<WhatsAppChannelUpdateWithoutWorkspaceInput, WhatsAppChannelUncheckedUpdateWithoutWorkspaceInput>
  }

  export type WhatsAppChannelUpdateManyWithWhereWithoutWorkspaceInput = {
    where: WhatsAppChannelScalarWhereInput
    data: XOR<WhatsAppChannelUpdateManyMutationInput, WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceInput>
  }

  export type WhatsAppChannelScalarWhereInput = {
    AND?: WhatsAppChannelScalarWhereInput | WhatsAppChannelScalarWhereInput[]
    OR?: WhatsAppChannelScalarWhereInput[]
    NOT?: WhatsAppChannelScalarWhereInput | WhatsAppChannelScalarWhereInput[]
    id?: StringFilter<"WhatsAppChannel"> | string
    workspaceId?: StringFilter<"WhatsAppChannel"> | string
    name?: StringFilter<"WhatsAppChannel"> | string
    provider?: EnumWhatsAppProviderFilter<"WhatsAppChannel"> | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFilter<"WhatsAppChannel"> | $Enums.ChannelStatus
    phoneNumber?: StringNullableFilter<"WhatsAppChannel"> | string | null
    phoneNumberLabel?: StringNullableFilter<"WhatsAppChannel"> | string | null
    instanceKey?: StringNullableFilter<"WhatsAppChannel"> | string | null
    externalInstanceId?: StringNullableFilter<"WhatsAppChannel"> | string | null
    qrCode?: StringNullableFilter<"WhatsAppChannel"> | string | null
    webhookUrl?: StringNullableFilter<"WhatsAppChannel"> | string | null
    lastConnectedAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    lastDisconnectedAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    lastHeartbeatAt?: DateTimeNullableFilter<"WhatsAppChannel"> | Date | string | null
    metadata?: JsonNullableFilter<"WhatsAppChannel">
    createdAt?: DateTimeFilter<"WhatsAppChannel"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppChannel"> | Date | string
  }

  export type WhatsAppCampaignUpsertWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppCampaignWhereUniqueInput
    update: XOR<WhatsAppCampaignUpdateWithoutWorkspaceInput, WhatsAppCampaignUncheckedUpdateWithoutWorkspaceInput>
    create: XOR<WhatsAppCampaignCreateWithoutWorkspaceInput, WhatsAppCampaignUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppCampaignUpdateWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppCampaignWhereUniqueInput
    data: XOR<WhatsAppCampaignUpdateWithoutWorkspaceInput, WhatsAppCampaignUncheckedUpdateWithoutWorkspaceInput>
  }

  export type WhatsAppCampaignUpdateManyWithWhereWithoutWorkspaceInput = {
    where: WhatsAppCampaignScalarWhereInput
    data: XOR<WhatsAppCampaignUpdateManyMutationInput, WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceInput>
  }

  export type WhatsAppCampaignScalarWhereInput = {
    AND?: WhatsAppCampaignScalarWhereInput | WhatsAppCampaignScalarWhereInput[]
    OR?: WhatsAppCampaignScalarWhereInput[]
    NOT?: WhatsAppCampaignScalarWhereInput | WhatsAppCampaignScalarWhereInput[]
    id?: StringFilter<"WhatsAppCampaign"> | string
    workspaceId?: StringFilter<"WhatsAppCampaign"> | string
    channelId?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    name?: StringFilter<"WhatsAppCampaign"> | string
    description?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    status?: EnumCampaignStatusFilter<"WhatsAppCampaign"> | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFilter<"WhatsAppCampaign"> | $Enums.CampaignAudienceType
    audienceConfig?: JsonNullableFilter<"WhatsAppCampaign">
    template?: JsonNullableFilter<"WhatsAppCampaign">
    totalRecipients?: IntFilter<"WhatsAppCampaign"> | number
    totalQueued?: IntFilter<"WhatsAppCampaign"> | number
    totalSent?: IntFilter<"WhatsAppCampaign"> | number
    totalDelivered?: IntFilter<"WhatsAppCampaign"> | number
    totalRead?: IntFilter<"WhatsAppCampaign"> | number
    totalFailed?: IntFilter<"WhatsAppCampaign"> | number
    scheduledAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    startedAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    finishedAt?: DateTimeNullableFilter<"WhatsAppCampaign"> | Date | string | null
    createdByCoreUserId?: StringNullableFilter<"WhatsAppCampaign"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppCampaign">
    createdAt?: DateTimeFilter<"WhatsAppCampaign"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppCampaign"> | Date | string
  }

  export type WhatsAppContactUpsertWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppContactWhereUniqueInput
    update: XOR<WhatsAppContactUpdateWithoutWorkspaceInput, WhatsAppContactUncheckedUpdateWithoutWorkspaceInput>
    create: XOR<WhatsAppContactCreateWithoutWorkspaceInput, WhatsAppContactUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppContactUpdateWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppContactWhereUniqueInput
    data: XOR<WhatsAppContactUpdateWithoutWorkspaceInput, WhatsAppContactUncheckedUpdateWithoutWorkspaceInput>
  }

  export type WhatsAppContactUpdateManyWithWhereWithoutWorkspaceInput = {
    where: WhatsAppContactScalarWhereInput
    data: XOR<WhatsAppContactUpdateManyMutationInput, WhatsAppContactUncheckedUpdateManyWithoutWorkspaceInput>
  }

  export type WhatsAppContactScalarWhereInput = {
    AND?: WhatsAppContactScalarWhereInput | WhatsAppContactScalarWhereInput[]
    OR?: WhatsAppContactScalarWhereInput[]
    NOT?: WhatsAppContactScalarWhereInput | WhatsAppContactScalarWhereInput[]
    id?: StringFilter<"WhatsAppContact"> | string
    workspaceId?: StringFilter<"WhatsAppContact"> | string
    displayName?: StringNullableFilter<"WhatsAppContact"> | string | null
    firstName?: StringNullableFilter<"WhatsAppContact"> | string | null
    lastName?: StringNullableFilter<"WhatsAppContact"> | string | null
    phoneE164?: StringFilter<"WhatsAppContact"> | string
    email?: StringNullableFilter<"WhatsAppContact"> | string | null
    avatarUrl?: StringNullableFilter<"WhatsAppContact"> | string | null
    tags?: StringNullableListFilter<"WhatsAppContact">
    notes?: StringNullableFilter<"WhatsAppContact"> | string | null
    coreUserId?: StringNullableFilter<"WhatsAppContact"> | string | null
    coreCrmContactPipelineId?: StringNullableFilter<"WhatsAppContact"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppContact">
    createdAt?: DateTimeFilter<"WhatsAppContact"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppContact"> | Date | string
  }

  export type WhatsAppConversationUpsertWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppConversationWhereUniqueInput
    update: XOR<WhatsAppConversationUpdateWithoutWorkspaceInput, WhatsAppConversationUncheckedUpdateWithoutWorkspaceInput>
    create: XOR<WhatsAppConversationCreateWithoutWorkspaceInput, WhatsAppConversationUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppConversationUpdateWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppConversationWhereUniqueInput
    data: XOR<WhatsAppConversationUpdateWithoutWorkspaceInput, WhatsAppConversationUncheckedUpdateWithoutWorkspaceInput>
  }

  export type WhatsAppConversationUpdateManyWithWhereWithoutWorkspaceInput = {
    where: WhatsAppConversationScalarWhereInput
    data: XOR<WhatsAppConversationUpdateManyMutationInput, WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceInput>
  }

  export type WhatsAppConversationScalarWhereInput = {
    AND?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
    OR?: WhatsAppConversationScalarWhereInput[]
    NOT?: WhatsAppConversationScalarWhereInput | WhatsAppConversationScalarWhereInput[]
    id?: StringFilter<"WhatsAppConversation"> | string
    workspaceId?: StringFilter<"WhatsAppConversation"> | string
    channelId?: StringFilter<"WhatsAppConversation"> | string
    contactId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    externalThreadId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    subject?: StringNullableFilter<"WhatsAppConversation"> | string | null
    status?: EnumConversationStatusFilter<"WhatsAppConversation"> | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFilter<"WhatsAppConversation"> | $Enums.ConversationPriority
    assigneeCoreUserId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    ownerCoreUserId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    coreCrmContactPipelineId?: StringNullableFilter<"WhatsAppConversation"> | string | null
    lastMessageAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    lastInboundAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    lastOutboundAt?: DateTimeNullableFilter<"WhatsAppConversation"> | Date | string | null
    unreadCount?: IntFilter<"WhatsAppConversation"> | number
    tags?: StringNullableListFilter<"WhatsAppConversation">
    metadata?: JsonNullableFilter<"WhatsAppConversation">
    createdAt?: DateTimeFilter<"WhatsAppConversation"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppConversation"> | Date | string
  }

  export type WhatsAppMessageUpsertWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppMessageWhereUniqueInput
    update: XOR<WhatsAppMessageUpdateWithoutWorkspaceInput, WhatsAppMessageUncheckedUpdateWithoutWorkspaceInput>
    create: XOR<WhatsAppMessageCreateWithoutWorkspaceInput, WhatsAppMessageUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppMessageUpdateWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppMessageWhereUniqueInput
    data: XOR<WhatsAppMessageUpdateWithoutWorkspaceInput, WhatsAppMessageUncheckedUpdateWithoutWorkspaceInput>
  }

  export type WhatsAppMessageUpdateManyWithWhereWithoutWorkspaceInput = {
    where: WhatsAppMessageScalarWhereInput
    data: XOR<WhatsAppMessageUpdateManyMutationInput, WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceInput>
  }

  export type WhatsAppMessageScalarWhereInput = {
    AND?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
    OR?: WhatsAppMessageScalarWhereInput[]
    NOT?: WhatsAppMessageScalarWhereInput | WhatsAppMessageScalarWhereInput[]
    id?: StringFilter<"WhatsAppMessage"> | string
    workspaceId?: StringFilter<"WhatsAppMessage"> | string
    channelId?: StringFilter<"WhatsAppMessage"> | string
    conversationId?: StringFilter<"WhatsAppMessage"> | string
    contactId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    providerMessageId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    providerCorrelationId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    direction?: EnumMessageDirectionFilter<"WhatsAppMessage"> | $Enums.MessageDirection
    kind?: EnumMessageKindFilter<"WhatsAppMessage"> | $Enums.MessageKind
    status?: EnumMessageStatusFilter<"WhatsAppMessage"> | $Enums.MessageStatus
    body?: StringNullableFilter<"WhatsAppMessage"> | string | null
    caption?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mediaUrl?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mimeType?: StringNullableFilter<"WhatsAppMessage"> | string | null
    fileName?: StringNullableFilter<"WhatsAppMessage"> | string | null
    mediaSizeBytes?: IntNullableFilter<"WhatsAppMessage"> | number | null
    quotedMessageId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    sentByCoreUserId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    sentByAgentId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    automationRunId?: StringNullableFilter<"WhatsAppMessage"> | string | null
    deliveredAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    readAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    failedAt?: DateTimeNullableFilter<"WhatsAppMessage"> | Date | string | null
    failureReason?: StringNullableFilter<"WhatsAppMessage"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppMessage">
    rawPayload?: JsonNullableFilter<"WhatsAppMessage">
    createdAt?: DateTimeFilter<"WhatsAppMessage"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppMessage"> | Date | string
  }

  export type WhatsAppWebhookEventUpsertWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppWebhookEventWhereUniqueInput
    update: XOR<WhatsAppWebhookEventUpdateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedUpdateWithoutWorkspaceInput>
    create: XOR<WhatsAppWebhookEventCreateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedCreateWithoutWorkspaceInput>
  }

  export type WhatsAppWebhookEventUpdateWithWhereUniqueWithoutWorkspaceInput = {
    where: WhatsAppWebhookEventWhereUniqueInput
    data: XOR<WhatsAppWebhookEventUpdateWithoutWorkspaceInput, WhatsAppWebhookEventUncheckedUpdateWithoutWorkspaceInput>
  }

  export type WhatsAppWebhookEventUpdateManyWithWhereWithoutWorkspaceInput = {
    where: WhatsAppWebhookEventScalarWhereInput
    data: XOR<WhatsAppWebhookEventUpdateManyMutationInput, WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceInput>
  }

  export type WhatsAppWebhookEventScalarWhereInput = {
    AND?: WhatsAppWebhookEventScalarWhereInput | WhatsAppWebhookEventScalarWhereInput[]
    OR?: WhatsAppWebhookEventScalarWhereInput[]
    NOT?: WhatsAppWebhookEventScalarWhereInput | WhatsAppWebhookEventScalarWhereInput[]
    id?: StringFilter<"WhatsAppWebhookEvent"> | string
    workspaceId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    channelId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    provider?: EnumWhatsAppProviderFilter<"WhatsAppWebhookEvent"> | $Enums.WhatsAppProvider
    eventType?: StringFilter<"WhatsAppWebhookEvent"> | string
    externalEventId?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    status?: EnumWebhookEventStatusFilter<"WhatsAppWebhookEvent"> | $Enums.WebhookEventStatus
    payload?: JsonFilter<"WhatsAppWebhookEvent">
    errorMessage?: StringNullableFilter<"WhatsAppWebhookEvent"> | string | null
    receivedAt?: DateTimeFilter<"WhatsAppWebhookEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"WhatsAppWebhookEvent"> | Date | string | null
  }

  export type WhatsAppWorkspaceCreateWithoutChannelsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateWithoutChannelsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceCreateOrConnectWithoutChannelsInput = {
    where: WhatsAppWorkspaceWhereUniqueInput
    create: XOR<WhatsAppWorkspaceCreateWithoutChannelsInput, WhatsAppWorkspaceUncheckedCreateWithoutChannelsInput>
  }

  export type WhatsAppCampaignCreateWithoutChannelInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutCampaignsInput
    recipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutCampaignInput
  }

  export type WhatsAppCampaignUncheckedCreateWithoutChannelInput = {
    id?: string
    workspaceId: string
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    recipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type WhatsAppCampaignCreateOrConnectWithoutChannelInput = {
    where: WhatsAppCampaignWhereUniqueInput
    create: XOR<WhatsAppCampaignCreateWithoutChannelInput, WhatsAppCampaignUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppCampaignCreateManyChannelInputEnvelope = {
    data: WhatsAppCampaignCreateManyChannelInput | WhatsAppCampaignCreateManyChannelInput[]
  }

  export type WhatsAppConversationCreateWithoutChannelInput = {
    id?: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutConversationsInput
    contact?: WhatsAppContactCreateNestedOneWithoutConversationsInput
    messages?: WhatsAppMessageCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationUncheckedCreateWithoutChannelInput = {
    id?: string
    workspaceId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationCreateOrConnectWithoutChannelInput = {
    where: WhatsAppConversationWhereUniqueInput
    create: XOR<WhatsAppConversationCreateWithoutChannelInput, WhatsAppConversationUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppConversationCreateManyChannelInputEnvelope = {
    data: WhatsAppConversationCreateManyChannelInput | WhatsAppConversationCreateManyChannelInput[]
  }

  export type WhatsAppMessageCreateWithoutChannelInput = {
    id?: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutMessagesInput
    conversation: WhatsAppConversationCreateNestedOneWithoutMessagesInput
    contact?: WhatsAppContactCreateNestedOneWithoutMessagesInput
    events?: WhatsAppMessageEventCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageUncheckedCreateWithoutChannelInput = {
    id?: string
    workspaceId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: WhatsAppMessageEventUncheckedCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageCreateOrConnectWithoutChannelInput = {
    where: WhatsAppMessageWhereUniqueInput
    create: XOR<WhatsAppMessageCreateWithoutChannelInput, WhatsAppMessageUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppMessageCreateManyChannelInputEnvelope = {
    data: WhatsAppMessageCreateManyChannelInput | WhatsAppMessageCreateManyChannelInput[]
  }

  export type WhatsAppWebhookEventCreateWithoutChannelInput = {
    id?: string
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
    workspace?: WhatsAppWorkspaceCreateNestedOneWithoutWebhooksInput
  }

  export type WhatsAppWebhookEventUncheckedCreateWithoutChannelInput = {
    id?: string
    workspaceId?: string | null
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type WhatsAppWebhookEventCreateOrConnectWithoutChannelInput = {
    where: WhatsAppWebhookEventWhereUniqueInput
    create: XOR<WhatsAppWebhookEventCreateWithoutChannelInput, WhatsAppWebhookEventUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppWebhookEventCreateManyChannelInputEnvelope = {
    data: WhatsAppWebhookEventCreateManyChannelInput | WhatsAppWebhookEventCreateManyChannelInput[]
  }

  export type WhatsAppWorkspaceUpsertWithoutChannelsInput = {
    update: XOR<WhatsAppWorkspaceUpdateWithoutChannelsInput, WhatsAppWorkspaceUncheckedUpdateWithoutChannelsInput>
    create: XOR<WhatsAppWorkspaceCreateWithoutChannelsInput, WhatsAppWorkspaceUncheckedCreateWithoutChannelsInput>
    where?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppWorkspaceUpdateToOneWithWhereWithoutChannelsInput = {
    where?: WhatsAppWorkspaceWhereInput
    data: XOR<WhatsAppWorkspaceUpdateWithoutChannelsInput, WhatsAppWorkspaceUncheckedUpdateWithoutChannelsInput>
  }

  export type WhatsAppWorkspaceUpdateWithoutChannelsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateWithoutChannelsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppCampaignUpsertWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppCampaignWhereUniqueInput
    update: XOR<WhatsAppCampaignUpdateWithoutChannelInput, WhatsAppCampaignUncheckedUpdateWithoutChannelInput>
    create: XOR<WhatsAppCampaignCreateWithoutChannelInput, WhatsAppCampaignUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppCampaignUpdateWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppCampaignWhereUniqueInput
    data: XOR<WhatsAppCampaignUpdateWithoutChannelInput, WhatsAppCampaignUncheckedUpdateWithoutChannelInput>
  }

  export type WhatsAppCampaignUpdateManyWithWhereWithoutChannelInput = {
    where: WhatsAppCampaignScalarWhereInput
    data: XOR<WhatsAppCampaignUpdateManyMutationInput, WhatsAppCampaignUncheckedUpdateManyWithoutChannelInput>
  }

  export type WhatsAppConversationUpsertWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppConversationWhereUniqueInput
    update: XOR<WhatsAppConversationUpdateWithoutChannelInput, WhatsAppConversationUncheckedUpdateWithoutChannelInput>
    create: XOR<WhatsAppConversationCreateWithoutChannelInput, WhatsAppConversationUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppConversationUpdateWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppConversationWhereUniqueInput
    data: XOR<WhatsAppConversationUpdateWithoutChannelInput, WhatsAppConversationUncheckedUpdateWithoutChannelInput>
  }

  export type WhatsAppConversationUpdateManyWithWhereWithoutChannelInput = {
    where: WhatsAppConversationScalarWhereInput
    data: XOR<WhatsAppConversationUpdateManyMutationInput, WhatsAppConversationUncheckedUpdateManyWithoutChannelInput>
  }

  export type WhatsAppMessageUpsertWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppMessageWhereUniqueInput
    update: XOR<WhatsAppMessageUpdateWithoutChannelInput, WhatsAppMessageUncheckedUpdateWithoutChannelInput>
    create: XOR<WhatsAppMessageCreateWithoutChannelInput, WhatsAppMessageUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppMessageUpdateWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppMessageWhereUniqueInput
    data: XOR<WhatsAppMessageUpdateWithoutChannelInput, WhatsAppMessageUncheckedUpdateWithoutChannelInput>
  }

  export type WhatsAppMessageUpdateManyWithWhereWithoutChannelInput = {
    where: WhatsAppMessageScalarWhereInput
    data: XOR<WhatsAppMessageUpdateManyMutationInput, WhatsAppMessageUncheckedUpdateManyWithoutChannelInput>
  }

  export type WhatsAppWebhookEventUpsertWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppWebhookEventWhereUniqueInput
    update: XOR<WhatsAppWebhookEventUpdateWithoutChannelInput, WhatsAppWebhookEventUncheckedUpdateWithoutChannelInput>
    create: XOR<WhatsAppWebhookEventCreateWithoutChannelInput, WhatsAppWebhookEventUncheckedCreateWithoutChannelInput>
  }

  export type WhatsAppWebhookEventUpdateWithWhereUniqueWithoutChannelInput = {
    where: WhatsAppWebhookEventWhereUniqueInput
    data: XOR<WhatsAppWebhookEventUpdateWithoutChannelInput, WhatsAppWebhookEventUncheckedUpdateWithoutChannelInput>
  }

  export type WhatsAppWebhookEventUpdateManyWithWhereWithoutChannelInput = {
    where: WhatsAppWebhookEventScalarWhereInput
    data: XOR<WhatsAppWebhookEventUpdateManyMutationInput, WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelInput>
  }

  export type WhatsAppWorkspaceCreateWithoutContactsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateWithoutContactsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceCreateOrConnectWithoutContactsInput = {
    where: WhatsAppWorkspaceWhereUniqueInput
    create: XOR<WhatsAppWorkspaceCreateWithoutContactsInput, WhatsAppWorkspaceUncheckedCreateWithoutContactsInput>
  }

  export type WhatsAppCampaignRecipientCreateWithoutContactInput = {
    id?: string
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaign: WhatsAppCampaignCreateNestedOneWithoutRecipientsInput
  }

  export type WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput = {
    id?: string
    campaignId: string
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignRecipientCreateOrConnectWithoutContactInput = {
    where: WhatsAppCampaignRecipientWhereUniqueInput
    create: XOR<WhatsAppCampaignRecipientCreateWithoutContactInput, WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput>
  }

  export type WhatsAppCampaignRecipientCreateManyContactInputEnvelope = {
    data: WhatsAppCampaignRecipientCreateManyContactInput | WhatsAppCampaignRecipientCreateManyContactInput[]
  }

  export type WhatsAppConversationCreateWithoutContactInput = {
    id?: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutConversationsInput
    channel: WhatsAppChannelCreateNestedOneWithoutConversationsInput
    messages?: WhatsAppMessageCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationUncheckedCreateWithoutContactInput = {
    id?: string
    workspaceId: string
    channelId: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type WhatsAppConversationCreateOrConnectWithoutContactInput = {
    where: WhatsAppConversationWhereUniqueInput
    create: XOR<WhatsAppConversationCreateWithoutContactInput, WhatsAppConversationUncheckedCreateWithoutContactInput>
  }

  export type WhatsAppConversationCreateManyContactInputEnvelope = {
    data: WhatsAppConversationCreateManyContactInput | WhatsAppConversationCreateManyContactInput[]
  }

  export type WhatsAppMessageCreateWithoutContactInput = {
    id?: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutMessagesInput
    channel: WhatsAppChannelCreateNestedOneWithoutMessagesInput
    conversation: WhatsAppConversationCreateNestedOneWithoutMessagesInput
    events?: WhatsAppMessageEventCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageUncheckedCreateWithoutContactInput = {
    id?: string
    workspaceId: string
    channelId: string
    conversationId: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: WhatsAppMessageEventUncheckedCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageCreateOrConnectWithoutContactInput = {
    where: WhatsAppMessageWhereUniqueInput
    create: XOR<WhatsAppMessageCreateWithoutContactInput, WhatsAppMessageUncheckedCreateWithoutContactInput>
  }

  export type WhatsAppMessageCreateManyContactInputEnvelope = {
    data: WhatsAppMessageCreateManyContactInput | WhatsAppMessageCreateManyContactInput[]
  }

  export type WhatsAppWorkspaceUpsertWithoutContactsInput = {
    update: XOR<WhatsAppWorkspaceUpdateWithoutContactsInput, WhatsAppWorkspaceUncheckedUpdateWithoutContactsInput>
    create: XOR<WhatsAppWorkspaceCreateWithoutContactsInput, WhatsAppWorkspaceUncheckedCreateWithoutContactsInput>
    where?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppWorkspaceUpdateToOneWithWhereWithoutContactsInput = {
    where?: WhatsAppWorkspaceWhereInput
    data: XOR<WhatsAppWorkspaceUpdateWithoutContactsInput, WhatsAppWorkspaceUncheckedUpdateWithoutContactsInput>
  }

  export type WhatsAppWorkspaceUpdateWithoutContactsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateWithoutContactsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutContactInput = {
    where: WhatsAppCampaignRecipientWhereUniqueInput
    update: XOR<WhatsAppCampaignRecipientUpdateWithoutContactInput, WhatsAppCampaignRecipientUncheckedUpdateWithoutContactInput>
    create: XOR<WhatsAppCampaignRecipientCreateWithoutContactInput, WhatsAppCampaignRecipientUncheckedCreateWithoutContactInput>
  }

  export type WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutContactInput = {
    where: WhatsAppCampaignRecipientWhereUniqueInput
    data: XOR<WhatsAppCampaignRecipientUpdateWithoutContactInput, WhatsAppCampaignRecipientUncheckedUpdateWithoutContactInput>
  }

  export type WhatsAppCampaignRecipientUpdateManyWithWhereWithoutContactInput = {
    where: WhatsAppCampaignRecipientScalarWhereInput
    data: XOR<WhatsAppCampaignRecipientUpdateManyMutationInput, WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactInput>
  }

  export type WhatsAppCampaignRecipientScalarWhereInput = {
    AND?: WhatsAppCampaignRecipientScalarWhereInput | WhatsAppCampaignRecipientScalarWhereInput[]
    OR?: WhatsAppCampaignRecipientScalarWhereInput[]
    NOT?: WhatsAppCampaignRecipientScalarWhereInput | WhatsAppCampaignRecipientScalarWhereInput[]
    id?: StringFilter<"WhatsAppCampaignRecipient"> | string
    campaignId?: StringFilter<"WhatsAppCampaignRecipient"> | string
    contactId?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    phoneE164?: StringFilter<"WhatsAppCampaignRecipient"> | string
    displayName?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    status?: EnumCampaignRecipientStatusFilter<"WhatsAppCampaignRecipient"> | $Enums.CampaignRecipientStatus
    providerMessageId?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    lastAttemptAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    deliveredAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    readAt?: DateTimeNullableFilter<"WhatsAppCampaignRecipient"> | Date | string | null
    failureReason?: StringNullableFilter<"WhatsAppCampaignRecipient"> | string | null
    metadata?: JsonNullableFilter<"WhatsAppCampaignRecipient">
    createdAt?: DateTimeFilter<"WhatsAppCampaignRecipient"> | Date | string
    updatedAt?: DateTimeFilter<"WhatsAppCampaignRecipient"> | Date | string
  }

  export type WhatsAppConversationUpsertWithWhereUniqueWithoutContactInput = {
    where: WhatsAppConversationWhereUniqueInput
    update: XOR<WhatsAppConversationUpdateWithoutContactInput, WhatsAppConversationUncheckedUpdateWithoutContactInput>
    create: XOR<WhatsAppConversationCreateWithoutContactInput, WhatsAppConversationUncheckedCreateWithoutContactInput>
  }

  export type WhatsAppConversationUpdateWithWhereUniqueWithoutContactInput = {
    where: WhatsAppConversationWhereUniqueInput
    data: XOR<WhatsAppConversationUpdateWithoutContactInput, WhatsAppConversationUncheckedUpdateWithoutContactInput>
  }

  export type WhatsAppConversationUpdateManyWithWhereWithoutContactInput = {
    where: WhatsAppConversationScalarWhereInput
    data: XOR<WhatsAppConversationUpdateManyMutationInput, WhatsAppConversationUncheckedUpdateManyWithoutContactInput>
  }

  export type WhatsAppMessageUpsertWithWhereUniqueWithoutContactInput = {
    where: WhatsAppMessageWhereUniqueInput
    update: XOR<WhatsAppMessageUpdateWithoutContactInput, WhatsAppMessageUncheckedUpdateWithoutContactInput>
    create: XOR<WhatsAppMessageCreateWithoutContactInput, WhatsAppMessageUncheckedCreateWithoutContactInput>
  }

  export type WhatsAppMessageUpdateWithWhereUniqueWithoutContactInput = {
    where: WhatsAppMessageWhereUniqueInput
    data: XOR<WhatsAppMessageUpdateWithoutContactInput, WhatsAppMessageUncheckedUpdateWithoutContactInput>
  }

  export type WhatsAppMessageUpdateManyWithWhereWithoutContactInput = {
    where: WhatsAppMessageScalarWhereInput
    data: XOR<WhatsAppMessageUpdateManyMutationInput, WhatsAppMessageUncheckedUpdateManyWithoutContactInput>
  }

  export type WhatsAppWorkspaceCreateWithoutConversationsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateWithoutConversationsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceCreateOrConnectWithoutConversationsInput = {
    where: WhatsAppWorkspaceWhereUniqueInput
    create: XOR<WhatsAppWorkspaceCreateWithoutConversationsInput, WhatsAppWorkspaceUncheckedCreateWithoutConversationsInput>
  }

  export type WhatsAppChannelCreateWithoutConversationsInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutChannelsInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUncheckedCreateWithoutConversationsInput = {
    id?: string
    workspaceId: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelCreateOrConnectWithoutConversationsInput = {
    where: WhatsAppChannelWhereUniqueInput
    create: XOR<WhatsAppChannelCreateWithoutConversationsInput, WhatsAppChannelUncheckedCreateWithoutConversationsInput>
  }

  export type WhatsAppContactCreateWithoutConversationsInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutContactsInput
    campaignRecipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactUncheckedCreateWithoutConversationsInput = {
    id?: string
    workspaceId: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactCreateOrConnectWithoutConversationsInput = {
    where: WhatsAppContactWhereUniqueInput
    create: XOR<WhatsAppContactCreateWithoutConversationsInput, WhatsAppContactUncheckedCreateWithoutConversationsInput>
  }

  export type WhatsAppMessageCreateWithoutConversationInput = {
    id?: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutMessagesInput
    channel: WhatsAppChannelCreateNestedOneWithoutMessagesInput
    contact?: WhatsAppContactCreateNestedOneWithoutMessagesInput
    events?: WhatsAppMessageEventCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageUncheckedCreateWithoutConversationInput = {
    id?: string
    workspaceId: string
    channelId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: WhatsAppMessageEventUncheckedCreateNestedManyWithoutMessageInput
  }

  export type WhatsAppMessageCreateOrConnectWithoutConversationInput = {
    where: WhatsAppMessageWhereUniqueInput
    create: XOR<WhatsAppMessageCreateWithoutConversationInput, WhatsAppMessageUncheckedCreateWithoutConversationInput>
  }

  export type WhatsAppMessageCreateManyConversationInputEnvelope = {
    data: WhatsAppMessageCreateManyConversationInput | WhatsAppMessageCreateManyConversationInput[]
  }

  export type WhatsAppWorkspaceUpsertWithoutConversationsInput = {
    update: XOR<WhatsAppWorkspaceUpdateWithoutConversationsInput, WhatsAppWorkspaceUncheckedUpdateWithoutConversationsInput>
    create: XOR<WhatsAppWorkspaceCreateWithoutConversationsInput, WhatsAppWorkspaceUncheckedCreateWithoutConversationsInput>
    where?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppWorkspaceUpdateToOneWithWhereWithoutConversationsInput = {
    where?: WhatsAppWorkspaceWhereInput
    data: XOR<WhatsAppWorkspaceUpdateWithoutConversationsInput, WhatsAppWorkspaceUncheckedUpdateWithoutConversationsInput>
  }

  export type WhatsAppWorkspaceUpdateWithoutConversationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateWithoutConversationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppChannelUpsertWithoutConversationsInput = {
    update: XOR<WhatsAppChannelUpdateWithoutConversationsInput, WhatsAppChannelUncheckedUpdateWithoutConversationsInput>
    create: XOR<WhatsAppChannelCreateWithoutConversationsInput, WhatsAppChannelUncheckedCreateWithoutConversationsInput>
    where?: WhatsAppChannelWhereInput
  }

  export type WhatsAppChannelUpdateToOneWithWhereWithoutConversationsInput = {
    where?: WhatsAppChannelWhereInput
    data: XOR<WhatsAppChannelUpdateWithoutConversationsInput, WhatsAppChannelUncheckedUpdateWithoutConversationsInput>
  }

  export type WhatsAppChannelUpdateWithoutConversationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutChannelsNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateWithoutConversationsInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppContactUpsertWithoutConversationsInput = {
    update: XOR<WhatsAppContactUpdateWithoutConversationsInput, WhatsAppContactUncheckedUpdateWithoutConversationsInput>
    create: XOR<WhatsAppContactCreateWithoutConversationsInput, WhatsAppContactUncheckedCreateWithoutConversationsInput>
    where?: WhatsAppContactWhereInput
  }

  export type WhatsAppContactUpdateToOneWithWhereWithoutConversationsInput = {
    where?: WhatsAppContactWhereInput
    data: XOR<WhatsAppContactUpdateWithoutConversationsInput, WhatsAppContactUncheckedUpdateWithoutConversationsInput>
  }

  export type WhatsAppContactUpdateWithoutConversationsInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutContactsNestedInput
    campaignRecipients?: WhatsAppCampaignRecipientUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactUncheckedUpdateWithoutConversationsInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppMessageUpsertWithWhereUniqueWithoutConversationInput = {
    where: WhatsAppMessageWhereUniqueInput
    update: XOR<WhatsAppMessageUpdateWithoutConversationInput, WhatsAppMessageUncheckedUpdateWithoutConversationInput>
    create: XOR<WhatsAppMessageCreateWithoutConversationInput, WhatsAppMessageUncheckedCreateWithoutConversationInput>
  }

  export type WhatsAppMessageUpdateWithWhereUniqueWithoutConversationInput = {
    where: WhatsAppMessageWhereUniqueInput
    data: XOR<WhatsAppMessageUpdateWithoutConversationInput, WhatsAppMessageUncheckedUpdateWithoutConversationInput>
  }

  export type WhatsAppMessageUpdateManyWithWhereWithoutConversationInput = {
    where: WhatsAppMessageScalarWhereInput
    data: XOR<WhatsAppMessageUpdateManyMutationInput, WhatsAppMessageUncheckedUpdateManyWithoutConversationInput>
  }

  export type WhatsAppWorkspaceCreateWithoutMessagesInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateWithoutMessagesInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceCreateOrConnectWithoutMessagesInput = {
    where: WhatsAppWorkspaceWhereUniqueInput
    create: XOR<WhatsAppWorkspaceCreateWithoutMessagesInput, WhatsAppWorkspaceUncheckedCreateWithoutMessagesInput>
  }

  export type WhatsAppChannelCreateWithoutMessagesInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutChannelsInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUncheckedCreateWithoutMessagesInput = {
    id?: string
    workspaceId: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelCreateOrConnectWithoutMessagesInput = {
    where: WhatsAppChannelWhereUniqueInput
    create: XOR<WhatsAppChannelCreateWithoutMessagesInput, WhatsAppChannelUncheckedCreateWithoutMessagesInput>
  }

  export type WhatsAppConversationCreateWithoutMessagesInput = {
    id?: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutConversationsInput
    channel: WhatsAppChannelCreateNestedOneWithoutConversationsInput
    contact?: WhatsAppContactCreateNestedOneWithoutConversationsInput
  }

  export type WhatsAppConversationUncheckedCreateWithoutMessagesInput = {
    id?: string
    workspaceId: string
    channelId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppConversationCreateOrConnectWithoutMessagesInput = {
    where: WhatsAppConversationWhereUniqueInput
    create: XOR<WhatsAppConversationCreateWithoutMessagesInput, WhatsAppConversationUncheckedCreateWithoutMessagesInput>
  }

  export type WhatsAppContactCreateWithoutMessagesInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutContactsInput
    campaignRecipients?: WhatsAppCampaignRecipientCreateNestedManyWithoutContactInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactUncheckedCreateWithoutMessagesInput = {
    id?: string
    workspaceId: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedCreateNestedManyWithoutContactInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactCreateOrConnectWithoutMessagesInput = {
    where: WhatsAppContactWhereUniqueInput
    create: XOR<WhatsAppContactCreateWithoutMessagesInput, WhatsAppContactUncheckedCreateWithoutMessagesInput>
  }

  export type WhatsAppMessageEventCreateWithoutMessageInput = {
    id?: string
    type: $Enums.MessageEventType
    providerStatus?: string | null
    payload?: InputJsonValue | null
    createdAt?: Date | string
  }

  export type WhatsAppMessageEventUncheckedCreateWithoutMessageInput = {
    id?: string
    type: $Enums.MessageEventType
    providerStatus?: string | null
    payload?: InputJsonValue | null
    createdAt?: Date | string
  }

  export type WhatsAppMessageEventCreateOrConnectWithoutMessageInput = {
    where: WhatsAppMessageEventWhereUniqueInput
    create: XOR<WhatsAppMessageEventCreateWithoutMessageInput, WhatsAppMessageEventUncheckedCreateWithoutMessageInput>
  }

  export type WhatsAppMessageEventCreateManyMessageInputEnvelope = {
    data: WhatsAppMessageEventCreateManyMessageInput | WhatsAppMessageEventCreateManyMessageInput[]
  }

  export type WhatsAppWorkspaceUpsertWithoutMessagesInput = {
    update: XOR<WhatsAppWorkspaceUpdateWithoutMessagesInput, WhatsAppWorkspaceUncheckedUpdateWithoutMessagesInput>
    create: XOR<WhatsAppWorkspaceCreateWithoutMessagesInput, WhatsAppWorkspaceUncheckedCreateWithoutMessagesInput>
    where?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppWorkspaceUpdateToOneWithWhereWithoutMessagesInput = {
    where?: WhatsAppWorkspaceWhereInput
    data: XOR<WhatsAppWorkspaceUpdateWithoutMessagesInput, WhatsAppWorkspaceUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppWorkspaceUpdateWithoutMessagesInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateWithoutMessagesInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppChannelUpsertWithoutMessagesInput = {
    update: XOR<WhatsAppChannelUpdateWithoutMessagesInput, WhatsAppChannelUncheckedUpdateWithoutMessagesInput>
    create: XOR<WhatsAppChannelCreateWithoutMessagesInput, WhatsAppChannelUncheckedCreateWithoutMessagesInput>
    where?: WhatsAppChannelWhereInput
  }

  export type WhatsAppChannelUpdateToOneWithWhereWithoutMessagesInput = {
    where?: WhatsAppChannelWhereInput
    data: XOR<WhatsAppChannelUpdateWithoutMessagesInput, WhatsAppChannelUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppChannelUpdateWithoutMessagesInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutChannelsNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateWithoutMessagesInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppConversationUpsertWithoutMessagesInput = {
    update: XOR<WhatsAppConversationUpdateWithoutMessagesInput, WhatsAppConversationUncheckedUpdateWithoutMessagesInput>
    create: XOR<WhatsAppConversationCreateWithoutMessagesInput, WhatsAppConversationUncheckedCreateWithoutMessagesInput>
    where?: WhatsAppConversationWhereInput
  }

  export type WhatsAppConversationUpdateToOneWithWhereWithoutMessagesInput = {
    where?: WhatsAppConversationWhereInput
    data: XOR<WhatsAppConversationUpdateWithoutMessagesInput, WhatsAppConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppConversationUpdateWithoutMessagesInput = {
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutConversationsNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutConversationsNestedInput
    contact?: WhatsAppContactUpdateOneWithoutConversationsNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateWithoutMessagesInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppContactUpsertWithoutMessagesInput = {
    update: XOR<WhatsAppContactUpdateWithoutMessagesInput, WhatsAppContactUncheckedUpdateWithoutMessagesInput>
    create: XOR<WhatsAppContactCreateWithoutMessagesInput, WhatsAppContactUncheckedCreateWithoutMessagesInput>
    where?: WhatsAppContactWhereInput
  }

  export type WhatsAppContactUpdateToOneWithWhereWithoutMessagesInput = {
    where?: WhatsAppContactWhereInput
    data: XOR<WhatsAppContactUpdateWithoutMessagesInput, WhatsAppContactUncheckedUpdateWithoutMessagesInput>
  }

  export type WhatsAppContactUpdateWithoutMessagesInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutContactsNestedInput
    campaignRecipients?: WhatsAppCampaignRecipientUpdateManyWithoutContactNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactUncheckedUpdateWithoutMessagesInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppMessageEventUpsertWithWhereUniqueWithoutMessageInput = {
    where: WhatsAppMessageEventWhereUniqueInput
    update: XOR<WhatsAppMessageEventUpdateWithoutMessageInput, WhatsAppMessageEventUncheckedUpdateWithoutMessageInput>
    create: XOR<WhatsAppMessageEventCreateWithoutMessageInput, WhatsAppMessageEventUncheckedCreateWithoutMessageInput>
  }

  export type WhatsAppMessageEventUpdateWithWhereUniqueWithoutMessageInput = {
    where: WhatsAppMessageEventWhereUniqueInput
    data: XOR<WhatsAppMessageEventUpdateWithoutMessageInput, WhatsAppMessageEventUncheckedUpdateWithoutMessageInput>
  }

  export type WhatsAppMessageEventUpdateManyWithWhereWithoutMessageInput = {
    where: WhatsAppMessageEventScalarWhereInput
    data: XOR<WhatsAppMessageEventUpdateManyMutationInput, WhatsAppMessageEventUncheckedUpdateManyWithoutMessageInput>
  }

  export type WhatsAppMessageEventScalarWhereInput = {
    AND?: WhatsAppMessageEventScalarWhereInput | WhatsAppMessageEventScalarWhereInput[]
    OR?: WhatsAppMessageEventScalarWhereInput[]
    NOT?: WhatsAppMessageEventScalarWhereInput | WhatsAppMessageEventScalarWhereInput[]
    id?: StringFilter<"WhatsAppMessageEvent"> | string
    messageId?: StringFilter<"WhatsAppMessageEvent"> | string
    type?: EnumMessageEventTypeFilter<"WhatsAppMessageEvent"> | $Enums.MessageEventType
    providerStatus?: StringNullableFilter<"WhatsAppMessageEvent"> | string | null
    payload?: JsonNullableFilter<"WhatsAppMessageEvent">
    createdAt?: DateTimeFilter<"WhatsAppMessageEvent"> | Date | string
  }

  export type WhatsAppMessageCreateWithoutEventsInput = {
    id?: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutMessagesInput
    channel: WhatsAppChannelCreateNestedOneWithoutMessagesInput
    conversation: WhatsAppConversationCreateNestedOneWithoutMessagesInput
    contact?: WhatsAppContactCreateNestedOneWithoutMessagesInput
  }

  export type WhatsAppMessageUncheckedCreateWithoutEventsInput = {
    id?: string
    workspaceId: string
    channelId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppMessageCreateOrConnectWithoutEventsInput = {
    where: WhatsAppMessageWhereUniqueInput
    create: XOR<WhatsAppMessageCreateWithoutEventsInput, WhatsAppMessageUncheckedCreateWithoutEventsInput>
  }

  export type WhatsAppMessageUpsertWithoutEventsInput = {
    update: XOR<WhatsAppMessageUpdateWithoutEventsInput, WhatsAppMessageUncheckedUpdateWithoutEventsInput>
    create: XOR<WhatsAppMessageCreateWithoutEventsInput, WhatsAppMessageUncheckedCreateWithoutEventsInput>
    where?: WhatsAppMessageWhereInput
  }

  export type WhatsAppMessageUpdateToOneWithWhereWithoutEventsInput = {
    where?: WhatsAppMessageWhereInput
    data: XOR<WhatsAppMessageUpdateWithoutEventsInput, WhatsAppMessageUncheckedUpdateWithoutEventsInput>
  }

  export type WhatsAppMessageUpdateWithoutEventsInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutMessagesNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutMessagesNestedInput
    conversation?: WhatsAppConversationUpdateOneRequiredWithoutMessagesNestedInput
    contact?: WhatsAppContactUpdateOneWithoutMessagesNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateWithoutEventsInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppWorkspaceCreateWithoutWebhooksInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateWithoutWebhooksInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceCreateOrConnectWithoutWebhooksInput = {
    where: WhatsAppWorkspaceWhereUniqueInput
    create: XOR<WhatsAppWorkspaceCreateWithoutWebhooksInput, WhatsAppWorkspaceUncheckedCreateWithoutWebhooksInput>
  }

  export type WhatsAppChannelCreateWithoutWebhooksInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutChannelsInput
    campaigns?: WhatsAppCampaignCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUncheckedCreateWithoutWebhooksInput = {
    id?: string
    workspaceId: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    campaigns?: WhatsAppCampaignUncheckedCreateNestedManyWithoutChannelInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelCreateOrConnectWithoutWebhooksInput = {
    where: WhatsAppChannelWhereUniqueInput
    create: XOR<WhatsAppChannelCreateWithoutWebhooksInput, WhatsAppChannelUncheckedCreateWithoutWebhooksInput>
  }

  export type WhatsAppWorkspaceUpsertWithoutWebhooksInput = {
    update: XOR<WhatsAppWorkspaceUpdateWithoutWebhooksInput, WhatsAppWorkspaceUncheckedUpdateWithoutWebhooksInput>
    create: XOR<WhatsAppWorkspaceCreateWithoutWebhooksInput, WhatsAppWorkspaceUncheckedCreateWithoutWebhooksInput>
    where?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppWorkspaceUpdateToOneWithWhereWithoutWebhooksInput = {
    where?: WhatsAppWorkspaceWhereInput
    data: XOR<WhatsAppWorkspaceUpdateWithoutWebhooksInput, WhatsAppWorkspaceUncheckedUpdateWithoutWebhooksInput>
  }

  export type WhatsAppWorkspaceUpdateWithoutWebhooksInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateWithoutWebhooksInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppChannelUpsertWithoutWebhooksInput = {
    update: XOR<WhatsAppChannelUpdateWithoutWebhooksInput, WhatsAppChannelUncheckedUpdateWithoutWebhooksInput>
    create: XOR<WhatsAppChannelCreateWithoutWebhooksInput, WhatsAppChannelUncheckedCreateWithoutWebhooksInput>
    where?: WhatsAppChannelWhereInput
  }

  export type WhatsAppChannelUpdateToOneWithWhereWithoutWebhooksInput = {
    where?: WhatsAppChannelWhereInput
    data: XOR<WhatsAppChannelUpdateWithoutWebhooksInput, WhatsAppChannelUncheckedUpdateWithoutWebhooksInput>
  }

  export type WhatsAppChannelUpdateWithoutWebhooksInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutChannelsNestedInput
    campaigns?: WhatsAppCampaignUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateWithoutWebhooksInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppWorkspaceCreateWithoutCampaignsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceUncheckedCreateWithoutCampaignsInput = {
    id?: string
    name: string
    slug?: string | null
    coreOwnerUserId?: string | null
    timezone?: string
    status?: $Enums.WorkspaceStatus
    settings?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channels?: WhatsAppChannelUncheckedCreateNestedManyWithoutWorkspaceInput
    contacts?: WhatsAppContactUncheckedCreateNestedManyWithoutWorkspaceInput
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutWorkspaceInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutWorkspaceInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutWorkspaceInput
  }

  export type WhatsAppWorkspaceCreateOrConnectWithoutCampaignsInput = {
    where: WhatsAppWorkspaceWhereUniqueInput
    create: XOR<WhatsAppWorkspaceCreateWithoutCampaignsInput, WhatsAppWorkspaceUncheckedCreateWithoutCampaignsInput>
  }

  export type WhatsAppChannelCreateWithoutCampaignsInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutChannelsInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelUncheckedCreateWithoutCampaignsInput = {
    id?: string
    workspaceId: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutChannelInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutChannelInput
    webhooks?: WhatsAppWebhookEventUncheckedCreateNestedManyWithoutChannelInput
  }

  export type WhatsAppChannelCreateOrConnectWithoutCampaignsInput = {
    where: WhatsAppChannelWhereUniqueInput
    create: XOR<WhatsAppChannelCreateWithoutCampaignsInput, WhatsAppChannelUncheckedCreateWithoutCampaignsInput>
  }

  export type WhatsAppCampaignRecipientCreateWithoutCampaignInput = {
    id?: string
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact?: WhatsAppContactCreateNestedOneWithoutCampaignRecipientsInput
  }

  export type WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput = {
    id?: string
    contactId?: string | null
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignRecipientCreateOrConnectWithoutCampaignInput = {
    where: WhatsAppCampaignRecipientWhereUniqueInput
    create: XOR<WhatsAppCampaignRecipientCreateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput>
  }

  export type WhatsAppCampaignRecipientCreateManyCampaignInputEnvelope = {
    data: WhatsAppCampaignRecipientCreateManyCampaignInput | WhatsAppCampaignRecipientCreateManyCampaignInput[]
  }

  export type WhatsAppWorkspaceUpsertWithoutCampaignsInput = {
    update: XOR<WhatsAppWorkspaceUpdateWithoutCampaignsInput, WhatsAppWorkspaceUncheckedUpdateWithoutCampaignsInput>
    create: XOR<WhatsAppWorkspaceCreateWithoutCampaignsInput, WhatsAppWorkspaceUncheckedCreateWithoutCampaignsInput>
    where?: WhatsAppWorkspaceWhereInput
  }

  export type WhatsAppWorkspaceUpdateToOneWithWhereWithoutCampaignsInput = {
    where?: WhatsAppWorkspaceWhereInput
    data: XOR<WhatsAppWorkspaceUpdateWithoutCampaignsInput, WhatsAppWorkspaceUncheckedUpdateWithoutCampaignsInput>
  }

  export type WhatsAppWorkspaceUpdateWithoutCampaignsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppWorkspaceUncheckedUpdateWithoutCampaignsInput = {
    name?: StringFieldUpdateOperationsInput | string
    slug?: NullableStringFieldUpdateOperationsInput | string | null
    coreOwnerUserId?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    status?: EnumWorkspaceStatusFieldUpdateOperationsInput | $Enums.WorkspaceStatus
    settings?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channels?: WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceNestedInput
    contacts?: WhatsAppContactUncheckedUpdateManyWithoutWorkspaceNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceNestedInput
  }

  export type WhatsAppChannelUpsertWithoutCampaignsInput = {
    update: XOR<WhatsAppChannelUpdateWithoutCampaignsInput, WhatsAppChannelUncheckedUpdateWithoutCampaignsInput>
    create: XOR<WhatsAppChannelCreateWithoutCampaignsInput, WhatsAppChannelUncheckedCreateWithoutCampaignsInput>
    where?: WhatsAppChannelWhereInput
  }

  export type WhatsAppChannelUpdateToOneWithWhereWithoutCampaignsInput = {
    where?: WhatsAppChannelWhereInput
    data: XOR<WhatsAppChannelUpdateWithoutCampaignsInput, WhatsAppChannelUncheckedUpdateWithoutCampaignsInput>
  }

  export type WhatsAppChannelUpdateWithoutCampaignsInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutChannelsNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateWithoutCampaignsInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppCampaignRecipientUpsertWithWhereUniqueWithoutCampaignInput = {
    where: WhatsAppCampaignRecipientWhereUniqueInput
    update: XOR<WhatsAppCampaignRecipientUpdateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedUpdateWithoutCampaignInput>
    create: XOR<WhatsAppCampaignRecipientCreateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedCreateWithoutCampaignInput>
  }

  export type WhatsAppCampaignRecipientUpdateWithWhereUniqueWithoutCampaignInput = {
    where: WhatsAppCampaignRecipientWhereUniqueInput
    data: XOR<WhatsAppCampaignRecipientUpdateWithoutCampaignInput, WhatsAppCampaignRecipientUncheckedUpdateWithoutCampaignInput>
  }

  export type WhatsAppCampaignRecipientUpdateManyWithWhereWithoutCampaignInput = {
    where: WhatsAppCampaignRecipientScalarWhereInput
    data: XOR<WhatsAppCampaignRecipientUpdateManyMutationInput, WhatsAppCampaignRecipientUncheckedUpdateManyWithoutCampaignInput>
  }

  export type WhatsAppCampaignCreateWithoutRecipientsInput = {
    id?: string
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutCampaignsInput
    channel?: WhatsAppChannelCreateNestedOneWithoutCampaignsInput
  }

  export type WhatsAppCampaignUncheckedCreateWithoutRecipientsInput = {
    id?: string
    workspaceId: string
    channelId?: string | null
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignCreateOrConnectWithoutRecipientsInput = {
    where: WhatsAppCampaignWhereUniqueInput
    create: XOR<WhatsAppCampaignCreateWithoutRecipientsInput, WhatsAppCampaignUncheckedCreateWithoutRecipientsInput>
  }

  export type WhatsAppContactCreateWithoutCampaignRecipientsInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    workspace: WhatsAppWorkspaceCreateNestedOneWithoutContactsInput
    conversations?: WhatsAppConversationCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactUncheckedCreateWithoutCampaignRecipientsInput = {
    id?: string
    workspaceId: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
    conversations?: WhatsAppConversationUncheckedCreateNestedManyWithoutContactInput
    messages?: WhatsAppMessageUncheckedCreateNestedManyWithoutContactInput
  }

  export type WhatsAppContactCreateOrConnectWithoutCampaignRecipientsInput = {
    where: WhatsAppContactWhereUniqueInput
    create: XOR<WhatsAppContactCreateWithoutCampaignRecipientsInput, WhatsAppContactUncheckedCreateWithoutCampaignRecipientsInput>
  }

  export type WhatsAppCampaignUpsertWithoutRecipientsInput = {
    update: XOR<WhatsAppCampaignUpdateWithoutRecipientsInput, WhatsAppCampaignUncheckedUpdateWithoutRecipientsInput>
    create: XOR<WhatsAppCampaignCreateWithoutRecipientsInput, WhatsAppCampaignUncheckedCreateWithoutRecipientsInput>
    where?: WhatsAppCampaignWhereInput
  }

  export type WhatsAppCampaignUpdateToOneWithWhereWithoutRecipientsInput = {
    where?: WhatsAppCampaignWhereInput
    data: XOR<WhatsAppCampaignUpdateWithoutRecipientsInput, WhatsAppCampaignUncheckedUpdateWithoutRecipientsInput>
  }

  export type WhatsAppCampaignUpdateWithoutRecipientsInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutCampaignsNestedInput
    channel?: WhatsAppChannelUpdateOneWithoutCampaignsNestedInput
  }

  export type WhatsAppCampaignUncheckedUpdateWithoutRecipientsInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppContactUpsertWithoutCampaignRecipientsInput = {
    update: XOR<WhatsAppContactUpdateWithoutCampaignRecipientsInput, WhatsAppContactUncheckedUpdateWithoutCampaignRecipientsInput>
    create: XOR<WhatsAppContactCreateWithoutCampaignRecipientsInput, WhatsAppContactUncheckedCreateWithoutCampaignRecipientsInput>
    where?: WhatsAppContactWhereInput
  }

  export type WhatsAppContactUpdateToOneWithWhereWithoutCampaignRecipientsInput = {
    where?: WhatsAppContactWhereInput
    data: XOR<WhatsAppContactUpdateWithoutCampaignRecipientsInput, WhatsAppContactUncheckedUpdateWithoutCampaignRecipientsInput>
  }

  export type WhatsAppContactUpdateWithoutCampaignRecipientsInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutContactsNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactUncheckedUpdateWithoutCampaignRecipientsInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppChannelCreateManyWorkspaceInput = {
    id?: string
    name: string
    provider?: $Enums.WhatsAppProvider
    status?: $Enums.ChannelStatus
    phoneNumber?: string | null
    phoneNumberLabel?: string | null
    instanceKey?: string | null
    externalInstanceId?: string | null
    qrCode?: string | null
    webhookUrl?: string | null
    lastConnectedAt?: Date | string | null
    lastDisconnectedAt?: Date | string | null
    lastHeartbeatAt?: Date | string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignCreateManyWorkspaceInput = {
    id?: string
    channelId?: string | null
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppContactCreateManyWorkspaceInput = {
    id?: string
    displayName?: string | null
    firstName?: string | null
    lastName?: string | null
    phoneE164: string
    email?: string | null
    avatarUrl?: string | null
    tags?: WhatsAppContactCreatetagsInput | string[]
    notes?: string | null
    coreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppConversationCreateManyWorkspaceInput = {
    id?: string
    channelId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppMessageCreateManyWorkspaceInput = {
    id?: string
    channelId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppWebhookEventCreateManyWorkspaceInput = {
    id?: string
    channelId?: string | null
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type WhatsAppChannelUpdateWithoutWorkspaceInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateWithoutWorkspaceInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaigns?: WhatsAppCampaignUncheckedUpdateManyWithoutChannelNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutChannelNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutChannelNestedInput
    webhooks?: WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type WhatsAppChannelUncheckedUpdateManyWithoutWorkspaceInput = {
    name?: StringFieldUpdateOperationsInput | string
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    status?: EnumChannelStatusFieldUpdateOperationsInput | $Enums.ChannelStatus
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumberLabel?: NullableStringFieldUpdateOperationsInput | string | null
    instanceKey?: NullableStringFieldUpdateOperationsInput | string | null
    externalInstanceId?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    webhookUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lastConnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastDisconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignUpdateWithoutWorkspaceInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channel?: WhatsAppChannelUpdateOneWithoutCampaignsNestedInput
    recipients?: WhatsAppCampaignRecipientUpdateManyWithoutCampaignNestedInput
  }

  export type WhatsAppCampaignUncheckedUpdateWithoutWorkspaceInput = {
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type WhatsAppCampaignUncheckedUpdateManyWithoutWorkspaceInput = {
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppContactUpdateWithoutWorkspaceInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUpdateManyWithoutContactNestedInput
    conversations?: WhatsAppConversationUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactUncheckedUpdateWithoutWorkspaceInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaignRecipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactNestedInput
    conversations?: WhatsAppConversationUncheckedUpdateManyWithoutContactNestedInput
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutContactNestedInput
  }

  export type WhatsAppContactUncheckedUpdateManyWithoutWorkspaceInput = {
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    tags?: WhatsAppContactUpdatetagsInput | string[]
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    coreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppConversationUpdateWithoutWorkspaceInput = {
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channel?: WhatsAppChannelUpdateOneRequiredWithoutConversationsNestedInput
    contact?: WhatsAppContactUpdateOneWithoutConversationsNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateWithoutWorkspaceInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateManyWithoutWorkspaceInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageUpdateWithoutWorkspaceInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channel?: WhatsAppChannelUpdateOneRequiredWithoutMessagesNestedInput
    conversation?: WhatsAppConversationUpdateOneRequiredWithoutMessagesNestedInput
    contact?: WhatsAppContactUpdateOneWithoutMessagesNestedInput
    events?: WhatsAppMessageEventUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateWithoutWorkspaceInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: WhatsAppMessageEventUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutWorkspaceInput = {
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppWebhookEventUpdateWithoutWorkspaceInput = {
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    channel?: WhatsAppChannelUpdateOneWithoutWebhooksNestedInput
  }

  export type WhatsAppWebhookEventUncheckedUpdateWithoutWorkspaceInput = {
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppWebhookEventUncheckedUpdateManyWithoutWorkspaceInput = {
    channelId?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppCampaignCreateManyChannelInput = {
    id?: string
    workspaceId: string
    name: string
    description?: string | null
    status?: $Enums.CampaignStatus
    audienceType?: $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | null
    template?: InputJsonValue | null
    totalRecipients?: number
    totalQueued?: number
    totalSent?: number
    totalDelivered?: number
    totalRead?: number
    totalFailed?: number
    scheduledAt?: Date | string | null
    startedAt?: Date | string | null
    finishedAt?: Date | string | null
    createdByCoreUserId?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppConversationCreateManyChannelInput = {
    id?: string
    workspaceId: string
    contactId?: string | null
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppMessageCreateManyChannelInput = {
    id?: string
    workspaceId: string
    conversationId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppWebhookEventCreateManyChannelInput = {
    id?: string
    workspaceId?: string | null
    provider?: $Enums.WhatsAppProvider
    eventType: string
    externalEventId?: string | null
    status?: $Enums.WebhookEventStatus
    payload: InputJsonValue
    errorMessage?: string | null
    receivedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type WhatsAppCampaignUpdateWithoutChannelInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutCampaignsNestedInput
    recipients?: WhatsAppCampaignRecipientUpdateManyWithoutCampaignNestedInput
  }

  export type WhatsAppCampaignUncheckedUpdateWithoutChannelInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recipients?: WhatsAppCampaignRecipientUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type WhatsAppCampaignUncheckedUpdateManyWithoutChannelInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignStatusFieldUpdateOperationsInput | $Enums.CampaignStatus
    audienceType?: EnumCampaignAudienceTypeFieldUpdateOperationsInput | $Enums.CampaignAudienceType
    audienceConfig?: InputJsonValue | InputJsonValue | null
    template?: InputJsonValue | InputJsonValue | null
    totalRecipients?: IntFieldUpdateOperationsInput | number
    totalQueued?: IntFieldUpdateOperationsInput | number
    totalSent?: IntFieldUpdateOperationsInput | number
    totalDelivered?: IntFieldUpdateOperationsInput | number
    totalRead?: IntFieldUpdateOperationsInput | number
    totalFailed?: IntFieldUpdateOperationsInput | number
    scheduledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppConversationUpdateWithoutChannelInput = {
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutConversationsNestedInput
    contact?: WhatsAppContactUpdateOneWithoutConversationsNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateWithoutChannelInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateManyWithoutChannelInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageUpdateWithoutChannelInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutMessagesNestedInput
    conversation?: WhatsAppConversationUpdateOneRequiredWithoutMessagesNestedInput
    contact?: WhatsAppContactUpdateOneWithoutMessagesNestedInput
    events?: WhatsAppMessageEventUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateWithoutChannelInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: WhatsAppMessageEventUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutChannelInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppWebhookEventUpdateWithoutChannelInput = {
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    workspace?: WhatsAppWorkspaceUpdateOneWithoutWebhooksNestedInput
  }

  export type WhatsAppWebhookEventUncheckedUpdateWithoutChannelInput = {
    workspaceId?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppWebhookEventUncheckedUpdateManyWithoutChannelInput = {
    workspaceId?: NullableStringFieldUpdateOperationsInput | string | null
    provider?: EnumWhatsAppProviderFieldUpdateOperationsInput | $Enums.WhatsAppProvider
    eventType?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    payload?: InputJsonValue | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WhatsAppCampaignRecipientCreateManyContactInput = {
    id?: string
    campaignId: string
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppConversationCreateManyContactInput = {
    id?: string
    workspaceId: string
    channelId: string
    externalThreadId?: string | null
    subject?: string | null
    status?: $Enums.ConversationStatus
    priority?: $Enums.ConversationPriority
    assigneeCoreUserId?: string | null
    ownerCoreUserId?: string | null
    coreCrmContactPipelineId?: string | null
    lastMessageAt?: Date | string | null
    lastInboundAt?: Date | string | null
    lastOutboundAt?: Date | string | null
    unreadCount?: number
    tags?: WhatsAppConversationCreatetagsInput | string[]
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppMessageCreateManyContactInput = {
    id?: string
    workspaceId: string
    channelId: string
    conversationId: string
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignRecipientUpdateWithoutContactInput = {
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    campaign?: WhatsAppCampaignUpdateOneRequiredWithoutRecipientsNestedInput
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateWithoutContactInput = {
    campaignId?: StringFieldUpdateOperationsInput | string
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateManyWithoutContactInput = {
    campaignId?: StringFieldUpdateOperationsInput | string
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppConversationUpdateWithoutContactInput = {
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutConversationsNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutConversationsNestedInput
    messages?: WhatsAppMessageUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateWithoutContactInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: WhatsAppMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type WhatsAppConversationUncheckedUpdateManyWithoutContactInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    externalThreadId?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumConversationStatusFieldUpdateOperationsInput | $Enums.ConversationStatus
    priority?: EnumConversationPriorityFieldUpdateOperationsInput | $Enums.ConversationPriority
    assigneeCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    ownerCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    coreCrmContactPipelineId?: NullableStringFieldUpdateOperationsInput | string | null
    lastMessageAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastInboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastOutboundAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    unreadCount?: IntFieldUpdateOperationsInput | number
    tags?: WhatsAppConversationUpdatetagsInput | string[]
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageUpdateWithoutContactInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutMessagesNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutMessagesNestedInput
    conversation?: WhatsAppConversationUpdateOneRequiredWithoutMessagesNestedInput
    events?: WhatsAppMessageEventUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateWithoutContactInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: WhatsAppMessageEventUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutContactInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageCreateManyConversationInput = {
    id?: string
    workspaceId: string
    channelId: string
    contactId?: string | null
    providerMessageId?: string | null
    providerCorrelationId?: string | null
    direction: $Enums.MessageDirection
    kind?: $Enums.MessageKind
    status?: $Enums.MessageStatus
    body?: string | null
    caption?: string | null
    mediaUrl?: string | null
    mimeType?: string | null
    fileName?: string | null
    mediaSizeBytes?: number | null
    quotedMessageId?: string | null
    sentByCoreUserId?: string | null
    sentByAgentId?: string | null
    automationRunId?: string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failedAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    rawPayload?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppMessageUpdateWithoutConversationInput = {
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    workspace?: WhatsAppWorkspaceUpdateOneRequiredWithoutMessagesNestedInput
    channel?: WhatsAppChannelUpdateOneRequiredWithoutMessagesNestedInput
    contact?: WhatsAppContactUpdateOneWithoutMessagesNestedInput
    events?: WhatsAppMessageEventUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateWithoutConversationInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: WhatsAppMessageEventUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type WhatsAppMessageUncheckedUpdateManyWithoutConversationInput = {
    workspaceId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    providerCorrelationId?: NullableStringFieldUpdateOperationsInput | string | null
    direction?: EnumMessageDirectionFieldUpdateOperationsInput | $Enums.MessageDirection
    kind?: EnumMessageKindFieldUpdateOperationsInput | $Enums.MessageKind
    status?: EnumMessageStatusFieldUpdateOperationsInput | $Enums.MessageStatus
    body?: NullableStringFieldUpdateOperationsInput | string | null
    caption?: NullableStringFieldUpdateOperationsInput | string | null
    mediaUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    mediaSizeBytes?: NullableIntFieldUpdateOperationsInput | number | null
    quotedMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByCoreUserId?: NullableStringFieldUpdateOperationsInput | string | null
    sentByAgentId?: NullableStringFieldUpdateOperationsInput | string | null
    automationRunId?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    rawPayload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageEventCreateManyMessageInput = {
    id?: string
    type: $Enums.MessageEventType
    providerStatus?: string | null
    payload?: InputJsonValue | null
    createdAt?: Date | string
  }

  export type WhatsAppMessageEventUpdateWithoutMessageInput = {
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageEventUncheckedUpdateWithoutMessageInput = {
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppMessageEventUncheckedUpdateManyWithoutMessageInput = {
    type?: EnumMessageEventTypeFieldUpdateOperationsInput | $Enums.MessageEventType
    providerStatus?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignRecipientCreateManyCampaignInput = {
    id?: string
    contactId?: string | null
    phoneE164: string
    displayName?: string | null
    status?: $Enums.CampaignRecipientStatus
    providerMessageId?: string | null
    lastAttemptAt?: Date | string | null
    deliveredAt?: Date | string | null
    readAt?: Date | string | null
    failureReason?: string | null
    metadata?: InputJsonValue | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WhatsAppCampaignRecipientUpdateWithoutCampaignInput = {
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: WhatsAppContactUpdateOneWithoutCampaignRecipientsNestedInput
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateWithoutCampaignInput = {
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WhatsAppCampaignRecipientUncheckedUpdateManyWithoutCampaignInput = {
    contactId?: NullableStringFieldUpdateOperationsInput | string | null
    phoneE164?: StringFieldUpdateOperationsInput | string
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCampaignRecipientStatusFieldUpdateOperationsInput | $Enums.CampaignRecipientStatus
    providerMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    failureReason?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: InputJsonValue | InputJsonValue | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}