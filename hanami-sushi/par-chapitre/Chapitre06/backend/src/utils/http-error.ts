/**
 * @file http-error.ts
 * @description Erreur applicative portant un code HTTP.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

/** Erreur applicative portant un code HTTP. */
export class HttpError extends Error {
  // Propriétés déclarées explicitement (et non dans le constructeur) :
  // Node.js exécute le TypeScript en retirant les types, ce qui exclut
  // les « parameter properties », qui génèrent du code.
  readonly status: number;
  readonly details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
  static badRequest(msg: string, details?: unknown) { return new HttpError(400, msg, details); }
  static unauthorized(msg = 'Authentification requise') { return new HttpError(401, msg); }
  static forbidden(msg = 'Accès refusé') { return new HttpError(403, msg); }
  static notFound(msg = 'Ressource introuvable') { return new HttpError(404, msg); }
  static conflict(msg: string) { return new HttpError(409, msg); }
}
