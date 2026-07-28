const ROOT_DOMAIN = (process.env.ROOT_DOMAIN || "example.com").toLowerCase();
const DNS_TARGET = process.env.SUBDOMAIN_CNAME_TARGET || process.env.ROOT_DOMAIN || "";

function sanitizeSubdomain(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 63);
}

function buildTenantUrl(subdomain) {
  if (!subdomain || !ROOT_DOMAIN) return null;
  return `https://${subdomain}.${ROOT_DOMAIN}`;
}

async function upsertCloudflareRecord(subdomain) {
  const zoneId = process.env.CLOUDFLARE_ZONE_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  const target = DNS_TARGET;

  if (!zoneId || !token || !target) {
    return {
      provider: "none",
      status: "skipped",
      message: "Cloudflare env belum lengkap. Set CLOUDFLARE_ZONE_ID, CLOUDFLARE_API_TOKEN, SUBDOMAIN_CNAME_TARGET.",
    };
  }

  const recordName = `${subdomain}.${ROOT_DOMAIN}`;
  const baseUrl = `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records`;
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  try {
    const lookup = await fetch(`${baseUrl}?type=CNAME&name=${encodeURIComponent(recordName)}`, {
      method: "GET",
      headers,
    });
    const lookupJson = await lookup.json();

    if (lookup.ok && lookupJson.success && lookupJson.result?.length) {
      const existing = lookupJson.result[0];
      const updateResp = await fetch(`${baseUrl}/${existing.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({
          type: "CNAME",
          name: recordName,
          content: target,
          ttl: 1,
          proxied: false,
        }),
      });

      const updateJson = await updateResp.json();
      if (!updateResp.ok || !updateJson.success) {
        return {
          provider: "cloudflare",
          status: "failed",
          message: updateJson.errors?.[0]?.message || "Gagal update DNS Cloudflare.",
        };
      }

      return {
        provider: "cloudflare",
        status: "updated",
        recordId: existing.id,
        recordName,
      };
    }

    const createResp = await fetch(baseUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        type: "CNAME",
        name: recordName,
        content: target,
        ttl: 1,
        proxied: false,
      }),
    });

    const createJson = await createResp.json();
    if (!createResp.ok || !createJson.success) {
      return {
        provider: "cloudflare",
        status: "failed",
        message: createJson.errors?.[0]?.message || "Gagal membuat DNS Cloudflare.",
      };
    }

    return {
      provider: "cloudflare",
      status: "created",
      recordId: createJson.result?.id,
      recordName,
    };
  } catch (error) {
    return {
      provider: "cloudflare",
      status: "failed",
      message: error.message || "Error saat provisioning DNS Cloudflare.",
    };
  }
}

async function provisionSubdomainForDesa(slug) {
  const subdomain = sanitizeSubdomain(slug);
  if (!subdomain) {
    return {
      subdomain: null,
      url: null,
      dns: {
        provider: "none",
        status: "skipped",
        message: "Slug tidak valid untuk dijadikan subdomain.",
      },
    };
  }

  const dns = await upsertCloudflareRecord(subdomain);

  return {
    subdomain,
    url: buildTenantUrl(subdomain),
    dns,
  };
}

module.exports = {
  sanitizeSubdomain,
  provisionSubdomainForDesa,
};