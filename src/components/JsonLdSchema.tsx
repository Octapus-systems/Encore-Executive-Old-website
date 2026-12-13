import { getSiteUrl, getWordPressBaseUrl } from "@/lib/wordpress";
import { rewriteSchemaUrls } from "@/lib/seo";

interface JsonLdSchemaProps {
  schema?: Record<string, unknown>;
}

export function JsonLdSchema({ schema }: JsonLdSchemaProps) {
  const rewritten = rewriteSchemaUrls(
    schema,
    getWordPressBaseUrl(),
    getSiteUrl()
  );
  if (!rewritten) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(rewritten) }}
    />
  );
}
