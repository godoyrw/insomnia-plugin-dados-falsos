/**
 * Tipos e Interfaces Compartilhadas
 * ==================================
 * Contrato para o plugin Insomnia
 * Define as interfaces usadas em todo o projeto
 *
 * @module types
 */

/** Argumento de template tag com suporte a tipos e valores padrão */
export interface TemplateTagArg {
  displayName: string;
  type: 'string' | 'enum';
  options?: Array<{ displayName: string; value: string }>;
  defaultValue?: string;
}

/** Valores aceitos nos argumentos de uma template tag. */
export type TemplateTagArgValue = string | number | boolean | null | undefined;

/**
 * Template tag do Insomnia - contrato que o plugin implementa.
 * O Insomnia passa o contexto como primeiro argumento de `run`; as tags não o utilizam.
 */
export interface TemplateTag {
  name: string;
  displayName: string;
  description: string;
  args: TemplateTagArg[];
  /** Ordem no editor do Insomnia; as tags nativas começam em 0. */
  priority?: number;
  run: (context?: unknown, ...args: TemplateTagArgValue[]) => Promise<string | number>;
}
