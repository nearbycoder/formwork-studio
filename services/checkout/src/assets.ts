/**
 * Where purchased zips are fetched from. The zips are never public: the service
 * fetches them server-side with a scoped credential and streams them to buyers
 * who present a valid, unexpired, signed download token.
 *
 *  - GitHubReleaseSource  release assets on a PRIVATE GitHub repo, read with a
 *                         fine-grained token limited to that repo (Contents: read).
 *  - R2Source             a private Cloudflare R2 bucket bound to the Worker.
 *  - DirectorySource      local folder (Node only; see node-server.ts) for development.
 */
import { boundFetch } from './crypto.ts';

export interface AssetFile {
  body: ReadableStream<Uint8Array>;
  size?: number;
  contentType?: string;
}

export interface AssetSource {
  readonly name: string;
  open(fileName: string): Promise<AssetFile | null>;
}

export interface GitHubReleaseOptions {
  /** "owner/repo" of the private repository holding the release. */
  repo: string;
  /** Release tag, or "latest" for the most recent published release. */
  tag: string;
  /** Fine-grained personal access token or GitHub App installation token. */
  token: string;
  apiBase?: string;
  fetch?: typeof fetch;
  /** Cache release metadata for this many milliseconds. */
  cacheMs?: number;
}

interface ReleaseAsset {
  id: number;
  name: string;
  size: number;
  content_type: string;
}

export class GitHubReleaseSource implements AssetSource {
  readonly name = 'github-release';
  #options: GitHubReleaseOptions;
  #fetch: typeof fetch;
  #cache: { at: number; assets: ReleaseAsset[] } | undefined;

  constructor(options: GitHubReleaseOptions) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(options.repo)) throw new Error('GITHUB_RELEASES_REPO must look like "owner/repo"');
    this.#options = options;
    this.#fetch = boundFetch(options.fetch);
  }

  #headers(accept: string): Record<string, string> {
    return {
      Accept: accept,
      Authorization: `Bearer ${this.#options.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'formwork-checkout',
    };
  }

  #api(path: string): string {
    return `${(this.#options.apiBase ?? 'https://api.github.com').replace(/\/+$/, '')}${path}`;
  }

  async #assets(): Promise<ReleaseAsset[]> {
    const ttl = this.#options.cacheMs ?? 5 * 60_000;
    if (this.#cache && Date.now() - this.#cache.at < ttl) return this.#cache.assets;
    const { repo, tag } = this.#options;
    const path = tag === 'latest' ? `/repos/${repo}/releases/latest` : `/repos/${repo}/releases/tags/${encodeURIComponent(tag)}`;
    const response = await this.#fetch(this.#api(path), { headers: this.#headers('application/vnd.github+json') });
    if (!response.ok) throw new Error(`GitHub release lookup failed (${response.status})`);
    const release = (await response.json()) as { assets: ReleaseAsset[] };
    this.#cache = { at: Date.now(), assets: release.assets ?? [] };
    return this.#cache.assets;
  }

  async open(fileName: string): Promise<AssetFile | null> {
    const asset = (await this.#assets()).find((a) => a.name === fileName);
    if (!asset) return null;
    // GitHub answers with a redirect to a short-lived signed storage URL. Follow it
    // manually so the Authorization header is never sent to the storage host.
    const first = await this.#fetch(this.#api(`/repos/${this.#options.repo}/releases/assets/${asset.id}`), {
      headers: this.#headers('application/octet-stream'),
      redirect: 'manual',
    });
    let response = first;
    if (first.status >= 300 && first.status < 400) {
      const location = first.headers.get('location');
      if (!location) throw new Error('GitHub asset redirect without Location');
      response = await this.#fetch(location, { headers: { 'User-Agent': 'formwork-checkout' } });
    }
    if (!response.ok || !response.body) throw new Error(`GitHub asset download failed (${response.status})`);
    return { body: response.body, size: asset.size, contentType: 'application/zip' };
  }
}

/** The subset of the Workers R2 binding API we use. */
export interface R2BucketLike {
  get(key: string): Promise<{ body: ReadableStream<Uint8Array>; size: number; httpMetadata?: { contentType?: string } } | null>;
}

export class R2Source implements AssetSource {
  readonly name = 'r2';
  #bucket: R2BucketLike;
  #prefix: string;
  constructor(bucket: R2BucketLike, prefix = '') {
    this.#bucket = bucket;
    this.#prefix = prefix;
  }
  async open(fileName: string): Promise<AssetFile | null> {
    const object = await this.#bucket.get(`${this.#prefix}${fileName}`);
    if (!object) return null;
    return { body: object.body, size: object.size, contentType: object.httpMetadata?.contentType ?? 'application/zip' };
  }
}
