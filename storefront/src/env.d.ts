interface ImportMetaEnv {
  readonly PUBLIC_CHECKOUT_API?: string;
  readonly PUBLIC_STRIPE_PUBLISHABLE_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
