import { prefixUserNS } from '$utils';
import { isBrowser } from '$utils/environment.ts';
import { parse, stringify } from 'devalue';
import { computed, ComputedRef, ref, WritableComputedRef } from 'vue';
import { getAppsAndDevices, getFolders } from './getAppsAndDevices.ts';
import { backfillFavoriteIdentifiers } from './useFavoriteResources.ts';

const storageKey = `getAppsAndDevices:data`;

const trigger = ref(0);

const data = computed<Awaited<ReturnType<typeof getAppsAndDevices>> | null>({
  get: () => {
    if (!isBrowser || !prefixUserNS('').userNamespace) {
      return null;
    }

    trigger.value;
    const storageValue = localStorage.getItem(prefixUserNS(storageKey));
    if (storageValue) {
      try {
        const deserialized = parse(storageValue, {
          URL: (href: string) => new URL(href),
        });
        return deserialized;
      } catch {}
    }
    return null;
  },
  set: (value) => {
    if (!isBrowser || !prefixUserNS('').userNamespace) {
      return;
    }

    if (value) {
      const serialized = stringify(value, {
        URL: (value: unknown) => value instanceof URL && value.href,
      });
      localStorage.setItem(prefixUserNS(storageKey), serialized);
    } else {
      localStorage.removeItem(prefixUserNS(storageKey));
    }
    trigger.value++;
  },
});

if (isBrowser) {
  window.addEventListener('storage', (event) => {
    if (event.key === prefixUserNS(storageKey)) {
      trigger.value++;
    }
  });
}

const loading = ref(false);
const error = ref<unknown>();

type WebfeedData = Awaited<ReturnType<typeof getAppsAndDevices>>;

/**
 * Overlays a partial result (limited to certain management identifiers) onto the cached data.
 * Cached hosts with those identifiers are replaced; everything else stays as cached.
 */
function mergePartialResult(cached: WebfeedData, partial: WebfeedData, managementIdentifiers: string[]) {
  const resources = new Map<string, WebfeedData['resources'][number]>();
  for (const resource of cached.resources) {
    const hosts = resource.hosts.filter(
      (host) => !managementIdentifiers.includes(host.source.managementIdentifier ?? '')
    );
    if (hosts.length > 0) {
      resources.set(resource.id, { ...resource, hosts });
    }
  }
  for (const resource of partial.resources) {
    const keptHosts = resources.get(resource.id)?.hosts ?? [];
    const hosts = [...keptHosts, ...resource.hosts].sort((a, b) => a.name.localeCompare(b.name));
    resources.set(resource.id, { ...resource, hosts });
  }

  const mergedResources = Array.from(resources.values());
  return {
    ...partial,
    terminalServers: new Map([...cached.terminalServers, ...partial.terminalServers]),
    resources: mergedResources,
    folders: getFolders(mergedResources),
  };
}

async function getData(
  base?: string,
  {
    mergeTerminalServers = true,
    hidePortsWhenPossible = false,
    supportsCentralizedPublishing = false,
    managementIdentifiers,
  }: {
    mergeTerminalServers?: boolean;
    hidePortsWhenPossible?: boolean;
    supportsCentralizedPublishing?: boolean;
    managementIdentifiers?: string[];
  } = {}
) {
  loading.value = true;

  return getAppsAndDevices(base, {
    mergeTerminalServers,
    redirect: !data.value,
    hidePortsWhenPossible,
    supportsCentralizedPublishing,
    managementIdentifiers,
  })
    .then((result) => {
      data.value =
        result && data.value && managementIdentifiers
          ? mergePartialResult(data.value, result, managementIdentifiers)
          : result;
      if (data.value) {
        backfillFavoriteIdentifiers(data.value.resources);
      }
      error.value = null;
    })
    .catch((err) => {
      console.error('Error fetching apps and devices:', err);
      error.value = err;
    })
    .finally(() => {
      loading.value = false;
    });
}

const hasRunAtLeastOnce = ref(false);

interface UseWebfeedDataOptions {
  mergeTerminalServers?: WritableComputedRef<boolean>;
  hidePortsWhenPossible?: WritableComputedRef<boolean>;
  supportsCentralizedPublishing?: ComputedRef<boolean>;
}

export function useWebfeedData(
  base?: string,
  { mergeTerminalServers, hidePortsWhenPossible, supportsCentralizedPublishing }: UseWebfeedDataOptions = {}
) {
  // whenever this function is first called,
  // update the data, even if it is cached
  // in localStorage
  if (!hasRunAtLeastOnce.value) {
    getData(base, {
      mergeTerminalServers: mergeTerminalServers?.value,
      hidePortsWhenPossible: hidePortsWhenPossible?.value,
      supportsCentralizedPublishing: supportsCentralizedPublishing?.value,
    });
    hasRunAtLeastOnce.value = true;
  }

  return {
    data,
    loading,
    error,
    /**
     * Refreshes the data by fetching it again from the server.
     *
     * If managementIdentifiers are provided, only those identifiers will
     * be refreshed and merged into the cached data.
     */
    refresh: async (
      { mergeTerminalServers, hidePortsWhenPossible }: UseWebfeedDataOptions = {},
      managementIdentifiers?: string[]
    ) => {
      await getData(base, {
        managementIdentifiers,
        mergeTerminalServers: mergeTerminalServers?.value,
        hidePortsWhenPossible: hidePortsWhenPossible?.value,
        supportsCentralizedPublishing: supportsCentralizedPublishing?.value,
      });
      return { data, loading, error };
    },
  };
}
