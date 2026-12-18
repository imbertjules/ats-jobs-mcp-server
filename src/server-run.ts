import { META_ORIGINS } from '@apify/consts';
import { Configuration } from 'apify';

/** True when this run was started for the Actor server interface (Apify Server / standby). */
export function isServerRun(config: Configuration = Configuration.getGlobalConfig()): boolean {
    const metaOrigin = config.get('metaOrigin');
    if (metaOrigin === META_ORIGINS.STANDBY) return true;
    if (config.get('standbyUrl')) return true;
    return false;
}