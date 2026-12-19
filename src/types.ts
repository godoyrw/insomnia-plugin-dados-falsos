/**
 * Tipos e Interfaces Compartilhadas
 * ==================================
 * Contrato para o plugin Insomnia
 * Define as interfaces usadas em todo o projeto
 *
 * @module types
 */

/**
 * Contexto do Insomnia com acesso a variáveis de ambiente.
 *
 * O Insomnia expõe as variáveis do Environment diretamente em `context`
 * (ex.: `context.context.CPF_LIST`). Os formatos `context.environment` e `env`
 * são mantidos por compatibilidade e para os runners de teste.
 */
export interface InsomniaContext {
  context?: {
    environment?: Record<string, string>;
    [key: string]: unknown;
  };
  env?: Record<string, string>;
}

/** Argumento de template tag com suporte a tipos e valores padrão */
export interface TemplateTagArg {
  displayName: string;
  type: 'string' | 'enum';
  options?: Array<{ displayName: string; value: string }>;
  defaultValue?: string;
}

/** Valores aceitos nos argumentos de uma template tag. */
export type TemplateTagArgValue = string | number | boolean | null | undefined;

/** Template tag do Insomnia - contrato que o plugin implementa */
export interface TemplateTag {
  name: string;
  displayName: string;
  description: string;
  args: TemplateTagArg[];
  run: (context?: InsomniaContext, ...args: TemplateTagArgValue[]) => Promise<string | number>;
}
