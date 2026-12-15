<script setup lang="ts">
  import {
    Button,
    createHeaderActionModelRefs,
    GenericResourceCard,
    GenericResourceSection,
    HeaderActions,
    ResourceGrid,
    ResourcesPageContextMenu,
    ResourcesStatusBar,
    TextBlock,
  } from '$components';
  import { flatModeEnabled } from '$utils';
  import { useTranslation } from 'i18next-vue';
  import { computed } from 'vue';

  type Resource = NonNullable<
    Awaited<ReturnType<typeof import('$utils').getAppsAndDevices>>
  >['resources'][number];

  defineOptions({ inheritAttrs: false });

  const { t } = useTranslation();

  const props = defineProps<import('./types.d.ts').PageProps>();

  const folders = computed(() => {
    if (!props.data) return [];

    function _organize(resources: Resource[]) {
      return organize(
        resources.filter((resource) => resource.type === 'RemoteApp'),
        sortName.value,
        sortOrder.value,
        terminalServersFilter.value,
        query.value
      );
    }

    if (flatModeEnabled.value) {
      return [['/', _organize(props.data.resources)]] as const;
    }

    // sort the folders by name, but with some extra rules:
    // - the root folder ("/") should come first
    // - folders within other folders should come after their parent folder
    //   - e.g. "/folder1" should come before "/folder1/subfolder"
    //   - e.g. "/folder2" should come after "/folder1/subfolder"
    // - folders should be sorted alphabetically otherwise
    const sorted = Object.entries(props.data.folders).sort(([a], [b]) => {
      if (a === '/') return -1; // root folder comes first
      if (b === '/') return 1; // root folder comes first
      if (a.startsWith(b)) return 1; // parent folder comes before child folder
      if (b.startsWith(a)) return -1; // child folder comes after parent folder
      return a.localeCompare(b); // otherwise sort alphabetically
    });

    // provide a list of RemoteApps for folders that have at least one app
    const folders = sorted
      .map(([folderName, resources]) => {
        return [folderName, _organize(resources)] as const;
      })
      .filter(([_, resources]) => resources.length > 0);

    return folders;
  });

  const itemCount = computed(() => folders.value.reduce((total, [, resources]) => total + resources.length, 0));

  const { mode, sortName, sortOrder, terminalServersFilter, query, organize } = createHeaderActionModelRefs({
    defaults: { mode: 'card' },
    persist: 'remoteapps',
  });
</script>

<template>
  <div class="titlebar-row">
    <TextBlock variant="title" tag="h1">{{ t('apps.title') }}</TextBlock>
    <HeaderActions
      :data="props.data"
      :resourceTypes="['RemoteApp']"
      v-model:mode="mode"
      v-model:sortName="sortName"
      v-model:sortOrder="sortOrder"
      v-model:terminalServersFilter="terminalServersFilter"
      v-model:query="query"
      :searchPlaceholder="t('apps.search')"
    />
  </div>

  <div v-if="query && itemCount === 0" class="no-results">
    <TextBlock>{{ t('apps.noResults') }}</TextBlock>
    <Button variant="hyperlink" @click="query = ''">{{ t('apps.clearSearch') }}</Button>
  </div>

  <ResourceGrid
    v-else
    :mode="mode"
    v-model:sortName="sortName"
    v-model:sortOrder="sortOrder"
    persist="remoteapps"
    :defaultHiddenColumns="['type']"
    class="resource-grid"
  >
    <GenericResourceSection
      v-for="([folderName, resources], index) in folders"
      :key="index"
      :title="folderName === '/' ? undefined : folderName.slice(1).replaceAll('/', ' › ')"
      :count="resources.length"
    >
      <GenericResourceCard
        v-for="resource in resources"
        :key="resource.hosts[0].source.managementIdentifier ?? resource.id"
        :resource="resource"
        :mode="mode"
        @requestWorkspaceRefresh="(identifiers) => refreshWorkspace({}, identifiers)"
      />
    </GenericResourceSection>
  </ResourceGrid>

  <ResourcesStatusBar v-model:mode="mode" :itemCount="itemCount" :modes="['details', 'card']" />

  <Teleport to="#page-context-menu" defer>
    <ResourcesPageContextMenu
      :data="props.data"
      :resourceTypes="['RemoteApp']"
      :refreshWorkspace="props.refreshWorkspace"
      v-model:mode="mode"
      v-model:sortName="sortName"
      v-model:sortOrder="sortOrder"
      v-model:terminalServersFilter="terminalServersFilter"
    />
  </Teleport>
</template>

<style scoped>
  .titlebar-row {
    user-select: none;
  }

  .no-results {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 48px 16px;
  }

  .resource-grid:not(.details-wrapper) {
    padding-bottom: 36px;
  }
</style>
