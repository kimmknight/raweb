import { prefixUserNS } from '$utils';
import { isBrowser } from '$utils/environment.ts';
import { computed, ref } from 'vue';
import { createWritableBooleanSetting } from './createBooleanWritableSetting';

type Resource = NonNullable<
  Awaited<ReturnType<typeof import('./getAppsAndDevices.ts').getAppsAndDevices>>
>['resources'][number];

const storageKey = `favorite-resources`;

/** `managementIdentifier` is absent on older favorites and null for unmanaged resources. */
type Favorite = [
  id: Resource['id'],
  type: Resource['type'],
  terminalServerId: Resource['hosts'][number]['id'],
  managementIdentifier?: string | null,
];

function getManagementIdentifier(resource: Resource, terminalServerId: string) {
  return resource.hosts.find((host) => host.id === terminalServerId)?.source.managementIdentifier;
}

/**
 * The management identifier survives changes to a resource, but the resource ID does not.
 * The ID still matches unmanaged resources and favorites saved without an identifier.
 */
export function isFavoriteOf([id, type, terminalServerId, identifier]: Favorite, resource: Resource) {
  return (
    type === resource.type &&
    (id === resource.id || (!!identifier && identifier === getManagementIdentifier(resource, terminalServerId)))
  );
}

const trigger = ref(0);
function refresh() {
  trigger.value++;
}

export const favoriteResources = computed({
  get: () => {
    if (!isBrowser) {
      return [];
    }

    trigger.value;
    const data = JSON.parse(localStorage.getItem(prefixUserNS(storageKey)) || '[]') as Favorite[];

    return data;
  },
  set: (newValue) => {
    if (!isBrowser) {
      return;
    }

    localStorage.setItem(prefixUserNS(storageKey), JSON.stringify(newValue));
    refresh();
  },
});

export const favoritesEnabled = createWritableBooleanSetting(
  'favorite-resources:enabled',
  'favoritesEnabled',
  true
);

if (isBrowser) {
  window.addEventListener('storage', (event) => {
    if (event.key === prefixUserNS(storageKey)) {
      refresh();
    }
  });
}

/**
 * Adds the management identifier to favorites saved without one so that they
 * keep matching after the resource changes.
 *
 * This is necessary since older versions of RemoteApps and Devices saved favorites
 * by resource ID, which can change when the resource is updated. The management identifier
 * is a unique identifier for the resource that does not change when the resource is updated.
 */
export function backfillFavoriteIdentifiers(resources: Resource[]) {
  let changed = false;
  const upgraded = favoriteResources.value.map((favorite): Favorite => {
    const [id, type, terminalServerId, identifier] = favorite;
    if (identifier) {
      return favorite;
    }

    const resource = resources.find((candidate) => candidate.id === id && candidate.type === type);
    const found = resource && getManagementIdentifier(resource, terminalServerId);
    if (!found) {
      return favorite;
    }

    changed = true;
    return [id, type, terminalServerId, found];
  });

  if (changed) {
    favoriteResources.value = upgraded;
  }
}

export function useFavoriteResources() {
  return { favoriteResources, refresh };
}

export function useFavoriteResourceTerminalServers(resource: Resource) {
  const favoriteTerminalServers = computed(() =>
    favoriteResources.value
      .filter((favorite) => isFavoriteOf(favorite, resource))
      .map(([, , terminalServerId]) => terminalServerId)
  );

  function setFavorite(terminalServerId: string, isFavorite: boolean) {
    const otherFavorites = favoriteResources.value.filter(
      (favorite) => !(favorite[2] === terminalServerId && isFavoriteOf(favorite, resource))
    );
    favoriteResources.value = isFavorite
      ? [
          ...otherFavorites,
          [resource.id, resource.type, terminalServerId, getManagementIdentifier(resource, terminalServerId)],
        ]
      : otherFavorites;
  }

  return { favoriteTerminalServers, refresh, setFavorite };
}
