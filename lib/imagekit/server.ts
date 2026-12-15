import crypto from 'node:crypto';

export interface ImageKitConfig {
    publicKey: string;
    privateKey: string;
    urlEndpoint: string;
}

export function getImageKitConfig(): ImageKitConfig {
    const publicKey = process.env.IMAGEKIT_PUBLIC_KEY?.trim() || '';
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim() || '';
    const urlEndpoint = (process.env.IMAGEKIT_URL_ENDPOINT?.trim() || '').replace(/\/+$/, '');

    if (!publicKey || !privateKey || !urlEndpoint) {
        throw new Error(
            'ImageKit environment variables (IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_ENDPOINT) are not configured.'
        );
    }

    return { publicKey, privateKey, urlEndpoint };
}

export function createClientUploadAuth() {
    const { publicKey, privateKey, urlEndpoint } = getImageKitConfig();
    const token = crypto.randomUUID();
    // ImageKit requires expire to be a Unix timestamp in seconds, less than 1 hour in the future
    const expire = Math.floor(Date.now() / 1000) + 1800; // 30 minutes
    const signature = crypto
        .createHmac('sha1', privateKey)
        .update(`${token}${expire}`)
        .digest('hex');

    return {
        token,
        expire,
        signature,
        publicKey,
        urlEndpoint,
    };
}

export function isImageKitUrl(url: string): boolean {
    if (!url || typeof url !== 'string') return false;
    const endpoint = (process.env.IMAGEKIT_URL_ENDPOINT || '').replace(/\/+$/, '');
    if (endpoint && url.startsWith(endpoint)) return true;
    return url.startsWith('https://ik.imagekit.io/');
}

function getBasicAuthHeader(privateKey: string): string {
    return `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`;
}

/**
 * Deletes one or more ImageKit files by their public CDN URLs.
 * Looks up the exact fileId by filename & matching path/URL before deleting.
 */
export async function deleteImageKitFilesByUrls(urls: string[]): Promise<{
    deleted: string[];
    failed: string[];
}> {
    const ikUrls = urls.filter((u) => isImageKitUrl(u));
    if (ikUrls.length === 0) {
        return { deleted: [], failed: [] };
    }

    const { privateKey } = getImageKitConfig();
    const authHeader = getBasicAuthHeader(privateKey);
    const deleted: string[] = [];
    const failed: string[] = [];

    for (const rawUrl of ikUrls) {
        try {
            const parsed = new URL(rawUrl);
            const cleanPathname = parsed.pathname; // e.g. /your_id/oasis-ville-verte/properties/OVVI-V101/abc.webp
            const fileName = cleanPathname.split('/').filter(Boolean).pop();
            if (!fileName) continue;

            const searchRes = await fetch(
                `https://api.imagekit.io/v1/files?name=${encodeURIComponent(fileName)}&limit=10`,
                {
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                        Authorization: authHeader,
                    },
                }
            );

            if (!searchRes.ok) {
                failed.push(rawUrl);
                continue;
            }

            const files = (await searchRes.json()) as Array<{
                fileId: string;
                name: string;
                url: string;
                filePath: string;
            }>;

            const match = files.find(
                (f) =>
                    f.url === rawUrl.split('?')[0] ||
                    cleanPathname.endsWith(f.filePath)
            );

            if (!match?.fileId) {
                // Already removed or external
                continue;
            }

            const delRes = await fetch(`https://api.imagekit.io/v1/files/${match.fileId}`, {
                method: 'DELETE',
                headers: {
                    Accept: 'application/json',
                    Authorization: authHeader,
                },
            });

            if (delRes.ok || delRes.status === 204 || delRes.status === 404) {
                deleted.push(rawUrl);
            } else {
                failed.push(rawUrl);
            }
        } catch (err) {
            console.error('Failed to delete ImageKit file:', rawUrl, err);
            failed.push(rawUrl);
        }
    }

    return { deleted, failed };
}