// CLI 22.3 can leave workers from the Angular 21 application builder alive.
// Await the actual CLI result before exiting, so builds finish and failures retain
// their exit code. Serving and watch mode keep using the normal Angular CLI.
let cli = await import('@angular/cli');
for (let depth = 0; typeof cli === 'object' && cli !== null && 'default' in cli && depth < 3; depth++) cli = cli.default;
try {
  if (typeof cli !== 'function') throw new Error('No se encontró el punto de entrada del CLI de Angular.');
  const code = await cli({ cliArgs: ['build', ...process.argv.slice(2)] });
  process.exit(code ?? 0);
} catch (error) {
  console.error(error);
  process.exit(1);
}
