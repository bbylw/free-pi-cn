// `nimbus-docs check` injects this declaration virtually when it type-checks the
// site. On Windows, TypeScript resolves the virtual path with forward slashes,
// so the injection misses and the check reports every `.astro` import as a
// missing module. Keeping the same declaration as a real file makes the check
// work on Windows too; `astro check` and the build also read it harmlessly.
declare module "*.astro" {
  const component: any;
  export default component;
}
