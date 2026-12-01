/**
 * Components available in every MDX file (docs, blog, changelog) without an
 * import. Pass them to `<Content components={mdxComponents} />`.
 */
import Callout from './Callout.astro';
import Steps from './Steps.astro';
import Endpoint from './Endpoint.astro';
import Figure from './Figure.astro';
import Table from './Table.astro';
import ReplicationDiagram from '../art/ReplicationDiagram.astro';

export const mdxComponents = { Callout, Steps, Endpoint, Figure, ReplicationDiagram, table: Table };
