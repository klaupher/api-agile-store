/**
 * Regras de arquitetura verificadas noo CI (ADR 0002)
 * Contexto: identity, catalog, inventory, ordering. Shared Kernel: shared
 */

const contexts = '(identity|catalog|inventory|ordering)';

/** @type { import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'domain-is-pure',
      comment:
        'O dominio só depende do próprio dominio e do shared/domain. Nada de framework, ORM ou bibliotecas',
      severity: 'error',
      from: { path: '^src/([^/]+)/domain/' },
      to: {
        pathNot: ['^src/$1/domain/', '^src/shared/domain/'],
        dependencyTypesNot: ['core'],
      },
    },
    {
      name: 'application-depends-on-domain-only',
      comment:
        'Casos de uso dependem apenas de dominio e aplicação; a infraestrutura chega por injeção de dependencia',
      severity: 'error',
      from: { path: '^src/([^/]+)/application/' },
      to: {
        pathNot: [
          '^src/$1/(domain|application)/',
          '^src/shared/(domain|application)/',
        ],
        dependencyTypesNot: ['core'],
      },
    },
    {
      name: 'no-cross-context-imports',
      comment:
        'Um bounded não importa coódigo de outro; integração por portass e eventos',
      severity: 'error',
      from: { path: `^src/${contexts}/` },
      to: { path: `^src/${contexts}/`, pathNot: ['^src/$1/'] },
    },
    {
      name: 'shared-is-context-agnostic',
      comment: 'O Shared Kernel não pode conhecer nenhum bounded context',
      severity: 'error',
      from: { path: `^src/shared/` },
      to: { path: `^src/${contexts}/` },
    },
    {
      name: 'no-test-code-in-production',
      comment: 'Código de produção não importa arquivo de teste',
      severity: 'error',
      from: { pathNot: '\\.(spect|int-spec|e2e-spec)\\.ts$' },
      to: { path: '\\.(spect|int-spec|e2e-spec)\\.ts$' },
    },
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
  },
};
